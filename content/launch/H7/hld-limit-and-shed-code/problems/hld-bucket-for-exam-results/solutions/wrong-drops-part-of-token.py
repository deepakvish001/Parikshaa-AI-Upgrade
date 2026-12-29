class Buckets:
    def __init__(self, size, tokens, seconds):
        self.gain = tokens
        self.unit = seconds
        self.full = size * seconds
        self.state = {}

    def ask(self, user, now, cost):
        """Levels are counted in parts: `unit` parts make one token, and a second adds `gain` parts."""
        level, last = self.state.get(user, (self.full, now))
        level = min(self.full, level + (now - last) * self.gain // self.unit * self.unit)
        price = cost * self.unit
        if level >= price:
            self.state[user] = (level - price, now)
            return 0
        self.state[user] = (level, now)
        return (price - level + self.gain - 1) // self.gain


# ---- The program around your class. ----
def main():
    q = int(input())
    buckets = Buckets(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        _, now, user, cost = input().split()
        wait = buckets.ask(user, int(now), int(cost))
        print(user, "served" if wait == 0 else f"wait {wait}")


main()
