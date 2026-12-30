class Train:
    def __init__(self, seats, stops, keep, age):
        # TODO: the settings, the seats, the tickets, the numbers shown
        pass

    def hold(self, now, name, a, b):
        return None

    def pay(self, now, name):
        return False

    def cancel(self, now, name):
        return False

    def count(self, now, a, b):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    train = Train(*[int(v) for v in input().split()])
    for _ in range(q - 1):
        word, now, *rest = input().split()
        now = int(now)
        if word == "hold":
            seat = train.hold(now, rest[0], int(rest[1]), int(rest[2]))
            print(rest[0], "none" if seat is None else f"seat {seat}")
        elif word == "pay":
            print(rest[0], "paid" if train.pay(now, rest[0]) else "refund")
        elif word == "cancel":
            print(rest[0], "back" if train.cancel(now, rest[0]) else "nothing")
        else:
            a, b = int(rest[0]), int(rest[1])
            print(f"{a}-{b} free {train.count(now, a, b)}")


main()
