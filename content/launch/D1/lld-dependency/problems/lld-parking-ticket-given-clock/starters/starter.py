class Clock:
    def now(self):
        raise NotImplementedError


class ParkingTicket:
    def __init__(self, clock):
        pass  # TODO

    def fee(self):
        return 0

    def pay(self):
        return 0

    def leave(self):
        return False


# ---- The program around your classes. ----
class HandClock(Clock):
    def __init__(self):
        self.time = 0

    def now(self):
        return self.time


def main():
    clocks = {"gate": HandClock(), "tower": HandClock()}
    tickets = []
    for _ in range(int(input())):
        name, x, *rest = input().split()
        if name == "tick":
            clocks[x].time += int(rest[0])
        elif name == "enter":
            tickets.append(ParkingTicket(clocks[x]))
        else:
            t = tickets[int(x) - 1]
            if name == "leave":
                print("yes" if t.leave() else "no")
            else:
                print(t.fee() if name == "fee" else t.pay())


main()
