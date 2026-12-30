def spots(pin, size):
    """Given: the 3 bits that belong to a PIN code; some may be the same."""
    return [pin % size, pin // 7 % size, pin % 1000 * 13 % size]


class PinDesk:
    def __init__(self, pins, size, life, limit, find):
        self.size, self.life, self.limit, self.find = size, life, limit, find
        self.bits = bytearray(size)
        self.marks = {}  # pin: the second its mark ends, made first in front
        for pin in pins:
            self.turn_on(pin)

    def turn_on(self, pin):
        for spot in spots(pin, self.size):
            self.bits[spot] = 1

    def look(self, now, pin):
        if not all(self.bits[spot] for spot in spots(pin, self.size)):
            return None
        if pin in self.marks:
            if now < self.marks[pin]:
                return None
            del self.marks[pin]
        office = self.find(pin)
        if office is None:
            if len(self.marks) == self.limit:
                del self.marks[next(iter(self.marks))]
            self.marks[pin] = now + self.life
        return office

    def opened(self, pin):
        self.turn_on(pin)
        self.marks.pop(pin, None)


# ---- The program around your class. ----
def main():
    q = int(input())
    size, life, limit = [int(x) for x in input().split()]
    rows = [input().split() for _ in range(q - 1)]
    offices = {int(row[1]): row[2] for row in rows if row[0] == "have"}
    asked = []

    def find(pin):
        asked.append(pin)
        return offices.get(pin)

    desk = PinDesk(list(offices), size, life, limit, find)
    for row in rows:
        if row[0] == "have":
            continue
        now, pin = int(row[1]), int(row[2])
        if row[0] == "open":
            offices[pin] = row[3]
            desk.opened(pin)
        elif row[0] == "close":
            del offices[pin]
        else:
            asked.clear()
            office = desk.look(now, pin)
            print(pin, "unknown" if office is None else office, len(asked))


main()
