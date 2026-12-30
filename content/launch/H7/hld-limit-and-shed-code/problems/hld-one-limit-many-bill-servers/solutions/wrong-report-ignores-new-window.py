class Server:
    def __init__(self, number, n, limit, window):
        self.number, self.window = number, window
        self.first = limit // n + (1 if number < limit % n else 0)
        self.begun = -1

    def turn(self, now):
        """Every method comes here first: a new window starts with new passes and no payments."""
        if now // self.window != self.begun:
            self.begun = now // self.window
            self.passes = self.first
            self.came = 0

    def allow(self, now):
        self.turn(now)
        self.came += 1
        if self.passes == 0:
            return False
        self.passes -= 1
        return True

    def report(self, now):
        if self.begun < 0:
            self.turn(now)
        self.begun = now // self.window
        return self.passes, 1 + self.came

    def learn(self, now, reports):
        pool = sum(passes for _, (passes, _) in reports)
        total = sum(need for _, (_, need) in reports)
        shares = {number: pool * need // total for number, (_, need) in reports}
        over = pool - sum(shares.values())
        for number, _ in reports[:over]:
            shares[number] += 1
        self.passes = shares[self.number]
        self.came = 0


# ---- The program around your class. ----
def main():
    q = int(input())
    n, limit, window = [int(x) for x in input().split()]
    servers = [Server(i, n, limit, window) for i in range(n)]
    for _ in range(q - 1):
        words = input().split()
        now = int(words[1])
        if words[0] == "pay":
            number = int(words[2])
            print(number, "sent" if servers[number].allow(now) else "refused")
        else:
            present = [int(x) for x in words[2:]]
            reports = [(i, servers[i].report(now)) for i in present]
            for i in present:
                servers[i].learn(now, list(reports))


main()
