class Store:
    def name(self):
        raise NotImplementedError

    def keep(self, size):
        raise NotImplementedError

    def used(self):
        raise NotImplementedError


class Queue:
    def name(self):
        raise NotImplementedError

    def push(self, text):
        raise NotImplementedError

    def pop(self):
        raise NotImplementedError


class Mail:
    def name(self):
        raise NotImplementedError

    def send(self, to):
        raise NotImplementedError


class Cloud:
    def make_store(self, purpose):
        raise NotImplementedError

    def make_queue(self, purpose):
        raise NotImplementedError

    def make_mail(self, purpose):
        raise NotImplementedError


class Names:
    def __init__(self, separator, longest):
        self._separator, self._longest = separator, longest
        self._given = set()

    def give(self, base):
        name, number = base[:self._longest], 2
        while name in self._given:
            ending = f"{self._separator}{number}"
            name = base[:self._longest - len(ending)] + ending
            number += 1
        self._given.add(name)
        return name


class BaseStore(Store):
    def __init__(self, name):
        self._name, self._used = name, 0

    def name(self):
        return self._name

    def used(self):
        return self._used

    def fits(self, size):
        raise NotImplementedError

    def keep(self, size):
        if not self.fits(size):
            return False
        self._used += size
        return True


class LimitPerFile(BaseStore):
    def fits(self, size):
        return size <= 100


class LimitInAll(BaseStore):
    def fits(self, size):
        return self._used + size <= 300


class OldestFirst(Queue):
    def __init__(self, name):
        self._name, self._texts = name, []

    def name(self):
        return self._name

    def push(self, text):
        self._texts.append(text)

    def pop(self):
        return self._texts.pop(0) if self._texts else ""


class NewestFirst(OldestFirst):
    def pop(self):
        return self._texts.pop() if self._texts else ""


class NimbusMail(Mail):
    def __init__(self, name):
        self._name = name

    def name(self):
        return self._name

    def send(self, to):
        return f"{self._name}>{to}"


class StratusMail(NimbusMail):
    def send(self, to):
        return f"{to}@{self._name}"


class NimbusCloud(Cloud):
    def __init__(self, app):
        self._app, self._names = app, Names("-", 16)
        self._queue_names = Names("-", 16)

    def _name(self, purpose):
        return self._names.give(f"{self._app}-{purpose}".replace("_", "-"))

    def make_store(self, purpose):
        return LimitPerFile(self._name(purpose))

    def make_queue(self, purpose):
        return OldestFirst(self._queue_names.give(f"{self._app}-{purpose}".replace("_", "-")))

    def make_mail(self, purpose):
        return NimbusMail(self._name(purpose))


class StratusCloud(Cloud):
    def __init__(self, app):
        self._app, self._names = app, Names("_", 14)

    def _name(self, purpose):
        return self._names.give(f"{purpose}_{self._app}".replace("-", "_"))

    def make_store(self, purpose):
        return LimitInAll(self._name(purpose))

    def make_queue(self, purpose):
        return NewestFirst(self._name(purpose))

    def make_mail(self, purpose):
        return StratusMail(self._name(purpose))


class OrderApp:
    def __init__(self, cloud, area):
        self._store = cloud.make_store(f"{area}-files")
        self._queue = cloud.make_queue(f"{area}-jobs")
        self._mail = cloud.make_mail(f"{area}-mail")

    def place(self, buyer, size):
        if not self._store.keep(size):
            return "refused"
        self._queue.push(buyer)
        return "ok"

    def work(self):
        buyer = self._queue.pop()
        return self._mail.send(buyer) if buyer else "idle"

    def names(self):
        return [self._store.name(), self._queue.name(), self._mail.name()]

    def used(self):
        return self._store.used()


# ---- The program around your classes. ----
class OwnThing(Store, Queue, Mail):
    def __init__(self, name):
        self.called, self.sum, self.texts = name, 0, []

    def name(self):
        return self.called

    def keep(self, size):
        self.sum += size
        return True

    def used(self):
        return self.sum

    def push(self, text):
        self.texts.append(text)

    def pop(self):
        return self.texts.pop(0) if self.texts else ""

    def send(self, to):
        return f"mail:{to}"


class OwnCloud(Cloud):
    def __init__(self, app):
        self.made = 0

    def make_store(self, purpose):
        self.made += 1
        return OwnThing(f"{self.made}:{purpose}")

    make_queue = make_mail = make_store


def main():
    vendors = {"nimbus": NimbusCloud, "stratus": StratusCloud, "own": OwnCloud}
    cloud, app, apps = None, None, []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "cloud":
            cloud = vendors[a[0]](a[1])
        elif name == "app":
            app = OrderApp(cloud, a[0])
            apps.append(app)
        elif name == "use":
            app = apps[int(a[0]) - 1]
        elif name == "place":
            print(app.place(a[0], int(a[1])))
        elif name == "work":
            print(app.work())
        elif name == "names":
            print(" ".join(app.names()))
        else:
            print(app.used())


main()
