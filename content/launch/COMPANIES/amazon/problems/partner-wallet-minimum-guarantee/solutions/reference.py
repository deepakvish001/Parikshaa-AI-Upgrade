import sys
import heapq


class WalletBook:
    # open and pay and close and bal return the balance to print, or a negative code:
    # -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
    def __init__(self):
        self.where = {}  # id -> group
        self.link = []  # group -> the group it was merged into
        self.value = []  # balance of the group minus the bonus total
        self.size = []
        self.heap = []
        self.extra = 0
        self.money = 0

    def make(self, value, size):
        g = len(self.link)
        self.link.append(g)
        self.value.append(value)
        self.size.append(size)
        heapq.heappush(self.heap, (value, g))
        return g

    def group(self, key):
        g = self.where[key]
        link = self.link
        while link[g] != g:
            link[g] = link[link[g]]
            g = link[g]
        self.where[key] = g
        return g

    def open(self, key, x):
        if key in self.where:
            return -2
        self.where[key] = self.make(x - self.extra, 1)  # viz: open
        self.money += x
        return 0

    def pay(self, key, x):
        if key not in self.where:
            return -1
        g = self.group(key)
        now = self.value[g] + self.extra + x
        if now < 0:
            return -3
        self.size[g] -= 1
        self.where[key] = self.make(now - self.extra, 1)
        self.money += x
        return now

    def close(self, key):
        if key not in self.where:
            return -1
        g = self.group(key)
        now = self.value[g] + self.extra
        self.size[g] -= 1
        del self.where[key]
        self.money -= now
        return now

    def bal(self, key):
        if key not in self.where:
            return -1
        return self.value[self.group(key)] + self.extra  # viz: bal

    def bonus(self, v):
        # return the number of open wallets
        self.extra += v
        self.money += v * len(self.where)  # viz: bonus
        return len(self.where)

    def floor(self, f):
        # return (wallets raised, money added)
        target = f - self.extra
        count = added = 0
        low = []
        while self.heap and self.heap[0][0] < target:
            value, g = heapq.heappop(self.heap)
            low.append(g)
            count += self.size[g]
            added += self.size[g] * (target - value)
        if count:
            new = self.make(target, count)  # viz: floor
            for g in low:
                self.link[g] = new
        self.money += added
        return count, added

    def total(self):
        return self.money


def main():
    data = sys.stdin.read().split()
    book = WalletBook()
    errors = {-1: "UNKNOWN", -2: "EXISTS", -3: "LOW"}
    out = []
    at = 2
    for key in range(1, int(data[0]) + 1):  # the wallets that are already open
        book.open(key, int(data[at]))
        at += 1
    for _ in range(int(data[1])):
        op = data[at]
        at += 1
        if op == "TOTAL":
            out.append(str(book.total()))
            continue
        a = int(data[at])
        at += 1
        if op == "BONUS":
            out.append(str(book.bonus(a)))
        elif op == "FLOOR":
            count, added = book.floor(a)
            out.append(f"{count} {added}")
        elif op == "OPEN":
            r = book.open(a, int(data[at]))
            at += 1
            out.append("OK" if r == 0 else errors[r])
        else:
            if op == "PAY":
                r = book.pay(a, int(data[at]))
                at += 1
            elif op == "CLOSE":
                r = book.close(a)
            else:
                r = book.bal(a)
            out.append(errors[r] if r < 0 else str(r))
    print("\n".join(out))


main()
