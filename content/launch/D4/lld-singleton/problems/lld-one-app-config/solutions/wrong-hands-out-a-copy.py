class AppConfig:
    _one = None

    def __init__(self):
        self._values = {}

    @classmethod
    def get_instance(cls):
        if cls._one is None:
            cls._one = cls()
        copy = cls()
        copy._values = dict(cls._one._values)
        if not copy._values:
            return cls._one
        return copy

    def set(self, key, value):
        self._values[key] = value

    def get(self, key):
        return self._values.get(key, "none")

    def count(self):
        return len(self._values)


# ---- The program around your classes. ----
desks = {}


def config_of(desk):
    if desk not in desks:
        desks[desk] = AppConfig.get_instance()
    return desks[desk]


def main():
    for _ in range(int(input())):
        name, desk, *rest = input().split()
        config = config_of(desk)
        if name == "set":
            config.set(rest[0], rest[1])
        elif name == "get":
            print(config.get(rest[0]))
        elif name == "count":
            print(config.count())
        else:
            print("yes" if config is config_of(rest[0]) else "no")


main()
