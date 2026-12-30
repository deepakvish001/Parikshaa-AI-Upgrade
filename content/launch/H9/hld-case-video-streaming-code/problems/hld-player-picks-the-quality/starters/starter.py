class Player:
    def __init__(self, rates, length, low, high, calm):
        # TODO: the settings, and what the player remembers
        pass

    def pick(self, now, top):
        return 0

    def got(self, now, kbits):
        pass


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
