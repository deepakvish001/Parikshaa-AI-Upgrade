def spots(pin, size):
    """Given: the 3 bits that belong to a PIN code; some may be the same."""
    return [pin % size, pin // 7 % size, pin % 1000 * 13 % size]


class PinDesk:
    def __init__(self, pins, size, life, limit, find):
        # TODO: the bits, the marks and the settings; find(pin) asks the database
        pass

    def look(self, now, pin):
        return None

    def opened(self, pin):
        pass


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
