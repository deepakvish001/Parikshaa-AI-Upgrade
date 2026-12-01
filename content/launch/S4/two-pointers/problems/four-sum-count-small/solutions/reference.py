import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:2 + n]]
    # pairs[s] = how many pairs i < j < k have w[i] + w[j] = s, for the current third index k
    pairs = {}
    total = 0
    for k in range(2, n - 1):
        j = k - 1   # the pairs that end at j = k - 1 become usable now
        for i in range(j):
            s = w[i] + w[j]
            pairs[s] = pairs.get(s, 0) + 1   # viz: add
        for l in range(k + 1, n):
            ways = pairs.get(t - w[k] - w[l], 0)
            if ways:
                total += ways   # viz: match
    sys.stdout.write(str(total) + "\n")


main()
