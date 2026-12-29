class Sender:
    def send(self, id, text):
        raise NotImplementedError


class Listener:
    def on(self, text):
        raise NotImplementedError


class Store:
    def __init__(self, sender):
        pass  # TODO

    def begin(self):
        return False

    def set(self, key, value):
        return False

    def note(self, text):
        return False

    def save(self):
        return False

    def cancel(self):
        return False

    def get(self, key):
        return 0

    def deliver(self):
        return 0

    def waiting(self):
        return []


class Inbox:
    def __init__(self, listener):
        pass

    def receive(self, id, text):
        return False


# ---- The program around your classes. ----
class Printer(Listener):
    def on(self, text):
        print("got", text)


class Line(Sender):
    def __init__(self, inbox):
        self.inbox, self.kind, self.left = inbox, "up", 0

    def send(self, id, text):
        print("try", id, text)
        good = self.kind == "up" or self.left > 0
        self.left -= 1
        if good or self.kind == "lost":
            self.inbox.receive(id, text)
        return good


def main():
    inboxes = [Inbox(Printer()), Inbox(Printer())]
    lines = [Line(inbox) for inbox in inboxes]
    stores = [Store(line) for line in lines]
    s = 0
    for _ in range(int(input())):
        name, *a = input().split()
        store = stores[s]
        if name == "use":
            s = int(a[0]) - 1
        elif name == "line":
            lines[s].kind, lines[s].left = a[0], int(a[1])
        elif name == "get":
            print(store.get(a[0]))
        elif name == "deliver":
            print(store.deliver())
        elif name == "waiting":
            print(*store.waiting() or "-")
        elif name == "direct":
            print("new" if inboxes[s].receive(int(a[0]), a[1]) else "seen")
        else:
            if name == "set":
                done = store.set(a[0], int(a[1]))
            elif name == "note":
                done = store.note(a[0])
            else:
                done = {"begin": store.begin, "save": store.save, "cancel": store.cancel}[name]()
            print("ok" if done else "no")


main()
