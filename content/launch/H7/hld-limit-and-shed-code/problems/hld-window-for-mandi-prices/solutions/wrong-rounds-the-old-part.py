class Limit:
    def __init__(self, limit, window):
        self.limit, self.window = limit, window
        self.counts = {}

    def look(self, shop, now):
        """The window's number and the 2 counts of the shop, as they are at `now`."""
        number = now // self.window
        seen, prev, cur = self.counts.get(shop, (number, 0, 0))
        if number == seen + 1:
            prev, cur = cur, 0
        elif number > seen + 1:
            prev, cur = 0, 0
        return number, prev, cur

    def left(self, shop, now):
        number, prev, cur = self.look(shop, now)
        weight = self.window - now % self.window
        room = (self.limit - cur - prev * weight // self.window) * self.window
        return max(0, room // self.window)

    def ask(self, shop, now):
        if self.left(shop, now) == 0:
            return False
        number, prev, cur = self.look(shop, now)
        self.counts[shop] = (number, prev, cur + 1)
        return True


# ---- The program around your class. ----
def main():
    q = int(input())
    limit = Limit(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, now, shop = input().split()
        if kind == "ask":
            print(shop, "served" if limit.ask(shop, int(now)) else "refused")
        else:
            print(shop, "left", limit.left(shop, int(now)))


main()
