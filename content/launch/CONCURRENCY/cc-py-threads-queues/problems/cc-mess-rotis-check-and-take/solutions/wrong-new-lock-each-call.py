import os
import sys
import threading


class RotiCounter:
    def __init__(self, store):
        self.store = store
        self.lock = threading.Lock()

    def take(self, k):
        with threading.Lock():
            left = self.store.get()
            if left < k:
                return False
            self.store.put(left - k)
            return True


def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class Store:
    def __init__(self, value):
        self.value = value
        self.arrival = None

    def get(self):
        return self.value

    def put(self, v):
        if self.arrival is not None and threading.current_thread() is threading.main_thread():
            arrival, self.arrival = self.arrival, None
            arrival.start()
            arrival.join(0.15)
        self.value = v


def main():
    data = list(map(int, sys.stdin.read().split()))
    s, q = data[0], data[1]
    asks = data[2:2 + q]
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    store = Store(s)
    counter = RotiCounter(store)
    answers = [None] * q
    races = 0

    def serve(i):
        answers[i] = counter.take(asks[i])

    for i in range(0, q, 2):
        second = None
        if i + 1 < q:
            second = threading.Thread(target=serve, args=(i + 1,), daemon=True)
            if races < 4:
                store.arrival = second
        serve(i)
        if second is not None:
            if second.ident is None:
                store.arrival = None
                second.start()
            else:
                races += 1
            second.join(1.5)
            if second.is_alive():
                stuck()
    for a in answers:
        print("yes" if a else "no")
    print(store.value)
    sys.stdout.flush()
    os._exit(0)


main()
