import sys


def main():
    data = sys.stdin.read().split()
    h, w, P, Q = map(int, data[:4])
    value = list(map(int, data[4:4 + h * w]))
    states = [(0, 0)]
    for i in range(h * w):
        r, c = divmod(i, w)
        grown = {}
        for score, mask in states:
            # bit k of mask: was cell i - 1 - k switched on
            for on in (0, 1):
                total = score
                if on:
                    total += value[i]
                    if c and mask & 1:
                        total -= P
                    if r and mask >> (w - 1) & 1:
                        total -= P
                    if r and c and mask >> w & 1:
                        total += Q
                    if r and c + 1 < w and mask >> (w - 2) & 1:
                        total += Q
                key = (mask << 1 | on) & ((1 << (w + 1)) - 1)
                if total > grown.get(key, -10**18):
                    grown[key] = total
        states = sorted(((s, m) for m, s in grown.items()), reverse=True)[:8]
    print(max(0, states[0][0]))


main()
