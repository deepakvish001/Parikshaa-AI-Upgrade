import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    # Greedy in input order: each unpaired crate takes the first later unpaired crate that fits.
    # Crates of remainder r fit every crate of remainder (k - r) % k, so this never blocks a better match.
    used = [False] * n
    pairs = 0
    for i in range(n):
        if used[i]:
            continue
        for j in range(i + 1, n):
            if not used[j] and (w[i] + w[j]) % k == 0:
                used[i] = used[j] = True
                pairs += 1
                break
    print(pairs)


main()
