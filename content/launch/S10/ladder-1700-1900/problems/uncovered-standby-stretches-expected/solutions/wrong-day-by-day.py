import sys


M = 998244353


def expected_stretches(days, pilots):
    inv100 = pow(100, M - 2, M)
    chance = [p * inv100 % M for p in range(101)]
    back = [0] + [100 * pow(p, M - 2, M) % M for p in range(1, 101)]
    events = [(1, 0, 0)]
    for l, r, p in pilots:
        events.append((l, 1, p))
        if r < days:
            events.append((r + 1, -1, p))
    events.sort()
    for day in range(days):
        pass
    total, previous, product, zeros = 0, 0, 1, 0
    i = 0
    while i < len(events):
        day = events[i][0]
        started, sure = 1, 0
        while i < len(events) and events[i][0] == day:
            _, kind, p = events[i]
            if kind == 1:
                if p == 0:
                    zeros += 1
                    sure += 1
                else:
                    product = product * chance[p] % M
                    started = started * chance[p] % M
            elif kind == -1:
                if p == 0:
                    zeros -= 1
                else:
                    product = product * back[p] % M
            i += 1
        now = 0 if zeros else product
        both = 0 if sure else previous * started % M
        total = (total + now - both) % M  # viz: day
        previous = now
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    pilots = list(zip(data[2::3], data[3::3], data[4::3]))
    print(expected_stretches(data[0], pilots))


main()
