import sys


def wheel_totals(n, reading, ops):
    # reading[0..n-1] are the meters of houses 1..n. ops: list of (type, a, b). Return the sums of type 3.
    value = [0] * (n + 1)
    tree = [0] * (n + 1)
    live = bytearray(n + 1)

    def put(i, x):
        delta = x - value[i]
        value[i] = x
        live[i] = 1 if x else 0
        while i <= n:
            tree[i] += delta
            i += i & -i

    def prefix(i):
        total = 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    for i in range(1, n + 1):
        put(i, reading[i - 1])
    out = []
    for t, a, b in ops:
        if t == 1:
            i = live.find(1, a, b + 1)
            while i != -1:
                x = value[i]
                put(i, x % 10 ** (len(str(x)) - 1))  # viz: drop
                i = live.find(1, i + 1, b + 1)
        elif t == 2:
            keep = live[a]
            put(a, b)
            live[a] = keep
        else:
            out.append(prefix(b) - prefix(a - 1))  # viz: ask
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    it = iter(data[2 + n:])
    print(*wheel_totals(n, data[2:2 + n], list(zip(it, it, it))))


main()
