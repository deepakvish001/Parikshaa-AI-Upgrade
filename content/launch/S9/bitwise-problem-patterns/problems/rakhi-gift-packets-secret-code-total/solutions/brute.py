import sys


def main():
    data = sys.stdin.read().split()
    n, total = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:]]

    def sums(bits):
        out = [0]
        for b in bits:
            zero = sum(v & (1 << b) for v in a)
            one = n * (1 << b) - zero
            out = [s + zero for s in out] + [s + one for s in out]
        return out

    low = {}
    for x, s in enumerate(sums(range(15))):
        ways, smallest = low.get(s, (0, x))
        low[s] = (ways + 1, smallest)
    count_of, answer = 0, -1
    for x, s in enumerate(sums(range(15, 30))):
        if total - s in low:
            ways, smallest = low[total - s]
            count_of += ways
            if answer < 0:
                answer = x << 15 | smallest
    print(count_of, answer)


main()
