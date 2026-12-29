class TokenCounter:
    @classmethod
    def get_instance(cls):
        return cls()  # TODO

    def next_token(self):
        return 0

    def given(self):
        return 0


class Desk:
    def __init__(self, name):
        pass

    def call_next(self):
        return ""

    def last_token(self):
        return 0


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
