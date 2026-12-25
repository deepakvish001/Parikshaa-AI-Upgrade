import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    m, w = data[0], data[1]
    at = 2
    options = []
    for _ in range(m):
        fee, s = data[at], data[at + 1]
        at += 2
        units = []
        for _ in range(s):
            units += [data[at + 1]] * data[at]
            at += 2
        options.append((fee, units))
    left = w
    total = 0
    used = [False] * m
    while left > 0:
        pick = None
        for i in range(m):
            if used[i]:
                continue
            fee, units = options[i]
            value = -fee
            for d in range(1, min(left, len(units)) + 1):
                value += units[d - 1]
                if value > 0 and (pick is None or value * pick[1] > pick[0] * d):
                    pick = (value, d, i)
        if pick is None:
            break
        total += pick[0]
        left -= pick[1]
        used[pick[2]] = True
    print(total)


main()
