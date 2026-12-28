import sys


def fit_leftovers(x, y, rate, rounds, ask):
    n = len(x)
    guess = [sum(y) / n] * n
    out = [sum(y) / n] * len(ask)
    values = sorted(set(x))
    cuts = [(p + q) / 2 for p, q in zip(values, values[1:])]
    if not cuts:
        return out
    for _ in range(rounds):
        r = [b - g for b, g in zip(y, guess)]
        tried = []
        for c in cuts:
            low = [v for v, p in zip(r, x) if p <= c]
            high = [v for v, p in zip(r, x) if p > c]
            a, b = sum(low) / len(low), sum(high) / len(high)
            bad = sum((v - a) ** 2 for v in low) + sum((v - b) ** 2 for v in high)
            tried.append((bad / n, c, a, b))
        least = min(v[0] for v in tried)
        for bad, c, a, b in tried:
            if bad - least < 0.000000001:
                break
        guess = [g + rate * (a if p <= c else b) for g, p in zip(guess, x)]
        out = [g + rate * (a if p <= c else b) for g, p in zip(out, ask)]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, rounds, rate = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        x = [int(v) for v in data[at:at + n]]
        at += n
        y = [float(v) for v in data[at:at + n]]
        at += n
        ask = [int(v) for v in data[at:at + q]]
        at += q
        print(" ".join("%.9f" % v for v in fit_leftovers(x, y, rate, rounds, ask)))


main()
