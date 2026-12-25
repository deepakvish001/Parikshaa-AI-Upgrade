import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    crop = data[2:]
    cuts = [0, n]

    def price(a, b):
        last = {}
        total = 0
        for i in range(a, b):
            if crop[i] in last:
                total += i - last[crop[i]]
            last[crop[i]] = i
        return total

    for _ in range(k - 1):
        best = None
        for a, b in zip(cuts, cuts[1:]):
            if b - a < 2:
                continue
            whole = price(a, b)
            right = {}
            tail = [0] * (b - a + 1)
            total = 0
            for i in range(b - 1, a - 1, -1):
                if crop[i] in right:
                    total += right[crop[i]] - i
                right[crop[i]] = i
                tail[i - a] = total
            left = {}
            head = 0
            for m in range(a + 1, b):
                i = m - 1
                if crop[i] in left:
                    head += i - left[crop[i]]
                left[crop[i]] = i
                gain = whole - head - tail[m - a]
                if best is None or gain > best[0]:
                    best = (gain, m)
        cuts = sorted(cuts + [best[1]])
    print(sum(price(a, b) for a, b in zip(cuts, cuts[1:])))


main()
