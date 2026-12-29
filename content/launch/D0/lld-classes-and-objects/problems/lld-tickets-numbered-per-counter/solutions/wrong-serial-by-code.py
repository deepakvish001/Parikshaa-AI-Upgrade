class Ticket:
    _made = 0

    def __init__(self, passenger, label):
        Ticket._made += 1
        self._number = Ticket._made
        self._passenger = passenger
        self._label = label

    @staticmethod
    def made_so_far():
        return Ticket._made

    def passenger(self):
        return self._passenger

    def label(self):
        return self._label

    def number(self):
        return self._number


class BookingCounter:
    serials = {}

    def __init__(self, code):
        self._code = code
        self._issued = 0
        self._active = set()

    def issue(self, passenger):
        self._issued += 1
        serial = self.serials[self._code] = self.serials.get(self._code, 0) + 1
        ticket = Ticket(passenger, f"{self._code}-{serial}")
        self._active.add(ticket)
        return ticket

    def cancel(self, ticket):
        if ticket not in self._active:
            return False
        self._active.remove(ticket)
        return True

    def issued(self):
        return self._issued

    def active(self):
        return len(self._active)


# ---- The program around your classes. ----
def main():
    counters, tickets = {}, []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            counters[a[0]] = BookingCounter(a[1])
        elif name == "issue":
            tickets.append(counters[a[0]].issue(a[1]))
            print(tickets[-1].label(), tickets[-1].number())
        elif name == "cancel":
            print("ok" if counters[a[0]].cancel(tickets[int(a[1]) - 1]) else "refused")
        elif name == "show":
            t = tickets[int(a[0]) - 1]
            print(t.passenger(), t.label(), t.number())
        elif name == "counts":
            print(counters[a[0]].issued(), counters[a[0]].active())
        else:
            print(Ticket.made_so_far())


main()
