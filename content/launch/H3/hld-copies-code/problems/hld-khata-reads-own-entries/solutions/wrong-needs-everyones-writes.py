class Router:
    def __init__(self, n, quiet):
        self.n, self.quiet = n, quiet
        self.last = {}                  # shop -> number of its last entry
        self.holds = [0] * (n + 1)      # replica -> largest number reported
        self.heard = [None] * (n + 1)   # replica -> time of its last message
        self.given = [0] * (n + 1)      # replica -> reads sent to it

    def wrote(self, shop, number):
        self.last[shop] = number

    def report(self, now, replica, number):
        self.holds[replica] = max(self.holds[replica], number)
        self.heard[replica] = now

    def read(self, now, shop):
        need = max(self.last.values(), default=0)
        best = 0
        for r in range(1, self.n + 1):
            if self.heard[r] is None or now - self.heard[r] > self.quiet:
                continue
            if self.holds[r] < need:
                continue
            if best == 0 or self.given[r] < self.given[best]:
                best = r
        self.given[best] += 1
        return best


# ---- The program around your class. ----
def main():
    q = int(input())
    n, quiet = [int(x) for x in input().split()]
    router = Router(n, quiet)
    writes = 0
    for _ in range(q - 1):
        w = input().split()
        if w[0] == "write":
            writes += 1
            router.wrote(w[2], writes)
        elif w[0] == "report":
            router.report(int(w[1]), int(w[2]), int(w[3]))
        else:
            server = router.read(int(w[1]), w[2])
            print(w[2], f"replica {server}" if server else "primary")


main()
