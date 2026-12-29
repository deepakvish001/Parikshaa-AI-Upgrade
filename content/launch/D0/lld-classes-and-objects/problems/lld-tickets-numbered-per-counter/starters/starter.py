class Ticket:
    # TODO: the constructor is yours

    @staticmethod
    def made_so_far():
        return 0

    def passenger(self):
        return ""

    def label(self):
        return ""

    def number(self):
        return 0


class BookingCounter:
    def __init__(self, code):
        pass

    def issue(self, passenger):
        return Ticket()

    def cancel(self, ticket):
        return False

    def issued(self):
        return 0

    def active(self):
        return 0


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
