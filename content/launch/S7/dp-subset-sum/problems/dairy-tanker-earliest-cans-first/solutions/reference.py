import sys


def pick_cans(n, t, v):
    # Return the can numbers of the first set in dictionary order that totals t, or [].
    mask = (1 << (t + 1)) - 1
    can = [1] * (n + 1)
    for i in range(n - 1, -1, -1):
        can[i] = (can[i + 1] | (can[i + 1] << v[i])) & mask
    if not can[0] >> t & 1:
        return []
    chosen, left = [], t
    for i in range(n):
        if v[i] <= left and can[i + 1] >> (left - v[i]) & 1:  # viz: look
            chosen.append(i + 1)
            left -= v[i]  # viz: take
    return chosen


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    chosen = pick_cans(data[0], data[1], data[2:])
    if chosen:
        print(len(chosen))
        print(*chosen)
    else:
        print(-1)


main()
