import sys
from bisect import bisect_left


def total_hearings(T, l, r):
    # Return the sum of the loads of all windows, modulo 1000000007.
    mod = 1000000007
    items = sorted(zip(l, r), reverse=True)
    keys, chain = [], []
    end, total, n, i = T + 1, 0, len(items), 0
    while i < n:
        start = items[i][0]
        if chain:
            total = (total + chain[-1] * (-keys[-1] - start)) % mod
        while i < n and items[i][0] == start:
            end = min(end, items[i][1])
            i += 1
        after = bisect_left(keys, -end + 1) - 1
        after = min(after, len(chain) - 1)
        value = T - end + 1 + (chain[after] if after >= 0 else 0)
        keys.append(-start)
        chain.append(value)  # viz: link
    return (total + chain[-1] * -keys[-1]) % mod


def main():
    data = sys.stdin.buffer.read().split()
    T = int(data[1])
    l = [int(x) for x in data[2::2]]
    r = [int(x) for x in data[3::2]]
    print(total_hearings(T, l, r))


main()
