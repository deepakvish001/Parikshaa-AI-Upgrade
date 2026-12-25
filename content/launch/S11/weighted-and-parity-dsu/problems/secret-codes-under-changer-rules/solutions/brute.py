import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, p = data[0], data[1], data[2]
    ways = list(itertools.product(range(p), repeat=n))
    pos = 3
    for _ in range(q):
        if data[pos] == 1:
            a, b, r, s = data[pos + 1] - 1, data[pos + 2] - 1, data[pos + 3], data[pos + 4]
            pos += 5
            left = [w for w in ways if w[b] == (r * w[a] + s) % p]
            if left:
                ways = left
                print(1)
            else:
                print(0)
        else:
            a = data[pos + 1] - 1
            pos += 2
            values = {w[a] for w in ways}
            print(values.pop() if len(values) == 1 else -1)
    print(len(ways) % 1000000007)


import itertools
main()
