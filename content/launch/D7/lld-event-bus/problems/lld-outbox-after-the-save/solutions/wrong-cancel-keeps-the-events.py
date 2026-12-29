class Sender:
    def send(self, id, text):
        raise NotImplementedError


class Listener:
    def on(self, text):
        raise NotImplementedError


class Change:
    def __init__(self):
        self.values, self.texts = {}, []


class Store:
    def __init__(self, sender):
        self._sender = sender
        self._values = {}
        self._outbox = []
        self._last_id = 0
        self._change = None

    def begin(self):
        if self._change:
            return False
        self._change = Change()
        return True

    def set(self, key, value):
        if not self._change:
            return False
        self._change.values[key] = value
        return True

    def note(self, text):
        if not self._change:
            return False
        self._change.texts.append(text)
        return True

    def save(self):
        if not self._change:
            return False
        self._values.update(self._change.values)
        for text in self._change.texts:
            self._last_id += 1
            self._outbox.append((self._last_id, text))
        self._change = None
        return True

    def cancel(self):
        if not self._change:
            return False
        self._change.values = {}
        return self.save()

    def get(self, key):
        return self._values.get(key, 0)

    def deliver(self):
        left = 0
        while self._outbox and self._sender.send(*self._outbox[0]):
            self._outbox.pop(0)
            left += 1
        return left

    def waiting(self):
        return [id for id, _ in self._outbox]


class Inbox:
    def __init__(self, listener):
        self._listener = listener
        self._seen = set()

    def receive(self, id, text):
        if id in self._seen:
            return False
        self._seen.add(id)
        self._listener.on(text)
        return True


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
