class Ticket:
    def ride(self, km):
        raise NotImplementedError

    def fare(self):
        raise NotImplementedError


class OrdinaryTicket(Ticket):
    def __init__(self):
        self._km = 0

    def ride(self, km):
        self._km += km

    def fare(self):
        return 2 * self._km


class ExpressTicket(Ticket):
    def __init__(self):
        self._fare = 0

    def ride(self, km):
        self._fare += 3 * km + 20

    def fare(self):
        return self._fare


class DayTicket(Ticket):
    def ride(self, km):
        pass

    def fare(self):
        return 100


class TicketFactory:
    def __init__(self):
        self._ready = {"ordinary": OrdinaryTicket(), "express": ExpressTicket(), "day": DayTicket()}

    def create(self, kind):
        if kind in self._ready:
            return self._ready[kind]
        raise ValueError("unknown ticket: " + kind)


# ---- The program around your classes. ----
def main():
    factory = TicketFactory()
    tickets = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name == "buy":
            try:
                tickets[who] = factory.create(rest[0])
                print("sold")
            except ValueError:
                print("refused")
            continue
        ticket = tickets.get(who)
        if name == "ride":
            if ticket is not None:
                ticket.ride(int(rest[0]))
        else:
            print("none" if ticket is None else ticket.fare())


main()
