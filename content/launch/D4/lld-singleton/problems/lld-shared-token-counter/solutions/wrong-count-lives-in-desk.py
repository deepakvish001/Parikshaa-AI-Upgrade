class TokenCounter:
    _one = None

    def __init__(self):
        self._count = 0

    @classmethod
    def get_instance(cls):
        if cls._one is None:
            cls._one = cls()
        return cls._one

    def next_token(self):
        self._count += 1
        return self._count

    def given(self):
        return self._count


class Desk:
    def __init__(self, name):
        self._name = name
        self._last = 0

    def call_next(self):
        Desk._shared = getattr(Desk, "_shared", 0) + 1
        self._last = Desk._shared
        return f"{self._name}-{self._last}"

    def last_token(self):
        return self._last


# ---- The program around your classes. ----
def main():
    desks = {}
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "kiosk":
            print(TokenCounter.get_instance().next_token())
        elif name == "given":
            print(TokenCounter.get_instance().given())
        else:
            if name == "open" or rest[0] not in desks:
                desks[rest[0]] = Desk(rest[0])
            if name == "call":
                print(desks[rest[0]].call_next())
            elif name == "last":
                print(desks[rest[0]].last_token())


main()
