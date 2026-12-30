class Player:
    def __init__(self, rates, length, low, high, calm):
        self.rates, self.length = rates, length
        self.low, self.high, self.calm = low, high, calm
        self.reserve = 0
        self.seen = 0
        self.asked = 0
        self.pieces = []
        self.last = 0
        self.count = 0

    def play_until(self, now):
        """Brings the reserve up to date: the video has played since the last call."""
        self.reserve = max(0, self.reserve - (now - self.seen))
        self.seen = now

    def goal(self, top):
        kbits = sum(size for size, took in self.pieces)
        ms = sum(took for size, took in self.pieces)
        speed = kbits * 1000 // ms
        best = 0
        for q in range(top + 1):
            if self.rates[q] * 5 <= speed * 4:
                best = q
        return best

    def pick(self, now, top):
        self.play_until(now)
        self.asked = now
        self.last = self.decide(top)
        return self.last

    def decide(self, top):
        count = self.count
        if not self.pieces or self.reserve < self.low:
            return 0
        goal = self.goal(top)
        if goal > self.last:
            if count + 1 == self.calm:
                self.count = 0
                return self.last + 1
            self.count = count + 1
            return self.last
        if goal < self.last and self.reserve >= self.high and self.last <= top:
            return self.last
        return goal

    def got(self, now, kbits):
        self.play_until(now)
        self.reserve += self.length
        self.pieces.append((kbits, now - self.asked))
        if len(self.pieces) > 3:
            self.pieces.pop(0)


# ---- The program around your class: the clock and the network. ----
def arrival(net, now, kbits):
    """The ms at which a piece asked for at `now` has arrived whole."""
    bits = kbits * 1000
    while len(net) > 1 and net[1][0] <= now:
        net.pop(0)
    while len(net) > 1 and bits > (net[1][0] - now) * net[0][1]:
        bits -= (net[1][0] - now) * net[0][1]
        now = net[1][0]
        net.pop(0)
    return now + (bits + net[0][1] - 1) // net[0][1]


def main():
    q = int(input())
    secs, low, high, calm = [int(x) for x in input().split()]
    rates = [int(x) for x in input().split()]
    player = Player(list(rates), secs * 1000, low, high, calm)
    net, now = [], 0
    for _ in range(q - 2):
        kind, a, b = input().split()
        if kind == "net":
            net.append((int(a), int(b)))
            continue
        now += int(a)
        quality = player.pick(now, int(b))
        print(now, quality)
        kbits = rates[quality] * secs
        now = arrival(net, now, kbits)
        player.got(now, kbits)


main()
