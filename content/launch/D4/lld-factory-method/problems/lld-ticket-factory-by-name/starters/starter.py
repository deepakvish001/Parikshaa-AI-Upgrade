class Ticket:
    def ride(self, km):
        raise NotImplementedError

    def fare(self):
        raise NotImplementedError


class OrdinaryTicket(Ticket):
    def ride(self, km):
        pass  # TODO

    def fare(self):
        return 0


class ExpressTicket(Ticket):
    def ride(self, km):
        pass

    def fare(self):
        return 0


class DayTicket(Ticket):
    def ride(self, km):
        pass

    def fare(self):
        return 0


class TicketFactory:
    def create(self, kind):
        return None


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
