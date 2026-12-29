class AppConfig:
    @classmethod
    def get_instance(cls):
        return cls()  # TODO

    def set(self, key, value):
        pass

    def get(self, key):
        return ""

    def count(self):
        return 0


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
