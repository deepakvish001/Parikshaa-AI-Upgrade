import sys


def most_stops(money, gains):
    # Wrong: forgets that the stalls come in a fixed order. It takes every gain first,
    # then the smallest losses while the money stays at least 0, as if Tara could
    # visit the stalls in any order. A loss before the gains can then be counted wrongly.
    stops = 0
    for g in sorted(gains, reverse=True):
        if money + g >= 0:
            money += g
            stops += 1
    return stops


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    gains = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(most_stops(m, gains)))
sys.stdout.write("\n".join(out) + "\n")
