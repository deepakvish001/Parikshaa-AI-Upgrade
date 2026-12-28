import sys


def middle(values):
    xs = sorted(values)
    half = len(xs) // 2
    if len(xs) % 2 == 1:
        return xs[half]
    return (xs[half - 1] + xs[half]) / 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), float(data[at + 1])
        at += 2
        xs = [int(v) for v in data[at:at + n]]
        at += n
        mean = sum(xs) / n
        spread = (sum((x - mean) ** 2 for x in xs) / n) ** 0.5
        m = middle(xs)
        d = middle([abs(x - m) for x in xs])
        a, b = [], []
        for x in xs:
            a.append("1" if spread > 0 and abs(x - mean) / spread > limit else "0")
            if d == 0:
                b.append("1" if x != m else "0")
            else:
                b.append("1" if 0.6745 * abs(x - m) / d > limit else "0")
        print(" ".join(a))
        print(" ".join(b))


main()
