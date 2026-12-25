import os
import sys
import threading


class MessAccount:
    def __init__(self, store):
        self.store = store
        self.lock = threading.RLock()
        self.batch_lock = threading.Lock()

    def charge(self, x):
        with self.lock:
            self.store.put(self.store.get() + x)

    def charge_all(self, amounts):
        with self.batch_lock:
            for a in amounts:
                self.charge(a)


def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class Store:
    def __init__(self):
        self.value = 0
        self.book = []

    def get(self):
        return self.value

    def put(self, v):
        self.value = v
        self.book.append(v)


class Batch:
    def __init__(self, items, store, visitor):
        self.items = items
        self.store = store
        self.visitor = visitor

    def __iter__(self):
        before = len(self.store.book)
        for i, a in enumerate(self.items):
            yield a
            if i == 0 and self.visitor is not None and len(self.store.book) > before:
                self.visitor.start()
                self.visitor.join(0.15)


def main():
    rows = sys.stdin.read().split("\n")
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    store = Store()
    account = MessAccount(store)
    races = 0
    for i in range(1, int(rows[0]) + 1):
        nums = [int(w) for w in rows[i].split()]
        if nums[0] == 1:
            account.charge(nums[1])
            continue
        visitor = threading.Thread(target=account.charge, args=(nums[1],), daemon=True)
        early = races < 4
        account.charge_all(Batch(nums[3:], store, visitor if early else None))
        if visitor.ident is None:
            visitor.start()
        else:
            races += 1
        visitor.join(1.5)
        if visitor.is_alive():
            stuck()
    for value in store.book:
        print(value)
    print(store.value)
    sys.stdout.flush()
    os._exit(0)


main()
