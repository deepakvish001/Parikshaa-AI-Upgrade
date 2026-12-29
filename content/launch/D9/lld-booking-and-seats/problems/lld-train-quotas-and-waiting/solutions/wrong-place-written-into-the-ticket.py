class QuotaRule:
    def allows(self, age, woman):
        raise NotImplementedError


class Notice:
    def moved_up(self, ticket, seat):
        raise NotImplementedError


class Ticket:
    def __init__(self, number, pool):
        self.number, self.pool = number, pool
        self.seat = 0
        self.cancelled = False


class Pool:
    def __init__(self, free, waiting):
        self.free, self.waiting = sorted(free), sorted(waiting, key=lambda t: t.number)

    def add(self, ticket):
        if self.free:
            ticket.seat = self.free.pop(0)
        else:
            self.waiting.append(ticket)
            ticket.place = len(self.waiting)

    def remove(self, ticket):
        if ticket.seat:
            self.free = sorted(self.free + [ticket.seat])
            ticket.seat = 0
        else:
            self.waiting.remove(ticket)

    def fill(self, notice):
        while self.free and self.waiting:
            ticket = self.waiting.pop(0)
            ticket.seat = self.free.pop(0)
            notice.moved_up(ticket.number, ticket.seat)


class Quota:
    def __init__(self, seats, longest, rule):
        self.pool = Pool(seats, [])
        self.longest, self.rule = longest, rule

    def takes(self, age, woman):
        has_room = self.pool.free or len(self.pool.waiting) < self.longest
        return bool(has_room) and self.rule.allows(age, woman)


class Train:
    def __init__(self, notice):
        self._notice = notice
        self._quotas = {}
        self._tickets = []
        self._size = 0
        self._charted = False

    def add_quota(self, name, seats, longest, rule):
        if self._charted or name in self._quotas:
            return False
        self._quotas[name] = Quota(range(self._size + 1, self._size + seats + 1), longest, rule)
        self._size += seats
        return True

    def book(self, quota, age, woman):
        found = self._quotas.get(quota)
        if self._charted or found is None or not found.takes(age, woman):
            return 0
        ticket = Ticket(len(self._tickets) + 1, found.pool)
        self._tickets.append(ticket)
        ticket.pool.add(ticket)
        return ticket.number

    def cancel(self, ticket):
        if ticket > len(self._tickets) or self._tickets[ticket - 1].cancelled:
            return False
        found = self._tickets[ticket - 1]
        found.cancelled = True
        found.pool.remove(found)
        found.pool.fill(self._notice)
        return True

    def make_chart(self):
        if self._charted:
            return False
        self._charted = True
        pools = [quota.pool for quota in self._quotas.values()]
        whole = Pool([s for p in pools for s in p.free], [t for p in pools for t in p.waiting])
        for ticket in self._tickets:
            ticket.pool = whole
        whole.fill(self._notice)
        return True

    def status(self, ticket):
        if ticket > len(self._tickets):
            return "unknown"
        found = self._tickets[ticket - 1]
        if found.cancelled:
            return "cancelled"
        return f"seat {found.seat}" if found.seat else f"waiting {found.place}"

    def seats(self):
        row = [0] * self._size
        for ticket in self._tickets:
            if ticket.seat:
                row[ticket.seat - 1] = ticket.number
        return row


# ---- The program around your classes. ----
class All(QuotaRule):
    def allows(self, age, woman):
        return True


class Women(QuotaRule):
    def allows(self, age, woman):
        return woman


class FromAge(QuotaRule):
    def __init__(self, least):
        self.least = least

    def allows(self, age, woman):
        return age >= self.least


class Printer(Notice):
    def moved_up(self, ticket, seat):
        print("up", ticket, seat)


def main():
    train = Train(Printer())
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "quota":
            kind = rest[3]
            rule = All() if kind == "all" else Women() if kind == "women" else FromAge(int(rest[4]))
            print("yes" if train.add_quota(rest[0], int(rest[1]), int(rest[2]), rule) else "no")
        elif name == "book":
            print(train.book(rest[0], int(rest[1]), rest[2] == "w"))
        elif name == "cancel":
            print("yes" if train.cancel(int(rest[0])) else "no")
        elif name == "chart":
            print("yes" if train.make_chart() else "no")
        elif name == "status":
            print(train.status(int(rest[0])))
        else:
            row = train.seats()
            print(" ".join(map(str, row)) or "-")
            row.clear()


main()
