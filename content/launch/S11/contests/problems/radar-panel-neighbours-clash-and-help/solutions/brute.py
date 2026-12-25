import sys


def main():
    data = sys.stdin.read().split()
    h, w, P, Q = map(int, data[:4])
    value = list(map(int, data[4:4 + h * w]))
    pairs = []
    for a in range(h * w):
        for b in range(a + 1, h * w):
            down = abs(a // w - b // w)
            side = abs(a % w - b % w)
            if down + side == 1:
                pairs.append((1 << a | 1 << b, -P))
            elif down == 1 and side == 1:
                pairs.append((1 << a | 1 << b, Q))
    best = 0
    for mask in range(1 << (h * w)):
        score = sum(value[i] for i in range(h * w) if mask >> i & 1)
        for both, gain in pairs:
            if mask & both == both:
                score += gain
        best = max(best, score)
    print(best)


main()
