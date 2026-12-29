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


class NimbusCloud(Cloud):
    def __init__(self, app):
        pass  # TODO: also write the classes that the clouds make

    def make_store(self, purpose):
        return None

    def make_queue(self, purpose):
        return None

    def make_mail(self, purpose):
        return None


class StratusCloud(Cloud):
    def __init__(self, app):
        pass

    def make_store(self, purpose):
        return None

    def make_queue(self, purpose):
        return None

    def make_mail(self, purpose):
        return None


class OrderApp:
    def __init__(self, cloud, area):
        pass

    def place(self, buyer, size):
        return ""

    def work(self):
        return ""

    def names(self):
        return []

    def used(self):
        return 0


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
