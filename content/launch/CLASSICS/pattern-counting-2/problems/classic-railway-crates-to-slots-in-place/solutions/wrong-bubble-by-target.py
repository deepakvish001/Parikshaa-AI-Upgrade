import sys


def rearrange(n, v, idx):
    # The crate in slot i has label v[i] and must go to slot idx[i]. Change v in place.
    for done in range(n):
        for i in range(n - 1 - done):
            if idx[i] > idx[i + 1]:
                idx[i], idx[i + 1] = idx[i + 1], idx[i]
                v[i], v[i + 1] = v[i + 1], v[i]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:n + 1]]
    idx = [int(x) for x in data[n + 1:]]
    rearrange(n, v, idx)
    print(*v)


main()
