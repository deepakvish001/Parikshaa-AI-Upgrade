import sys


def count_ways(n, s, t, u, v):
    # pair i joins accounts u[i] and v[i]. Return the number of ways to direct all pairs.
    near = [0] * n
    for a, b in zip(u, v):
        near[a - 1] |= 1 << (b - 1)
        near[b - 1] |= 1 << (a - 1)
    size = 1 << n
    reach = [0] * size
    sign = [0] * size
    sign[0] = -1
    for mask in range(1, size):
        low = mask & -mask
        x = low.bit_length() - 1
        rest = mask ^ low
        reach[mask] = reach[rest] | near[x]
        if sign[rest] and not near[x] & rest:
            sign[mask] = -sign[rest]
    start = 1 << (s - 1)
    end = 1 << (t - 1)
    full = size - 1
    ways = [0] * size
    ways[start] = 1
    for group in range(1, size):
        if not group & start or group == start:
            continue
        free = group ^ start
        total = 0
        sinks = free
        while sinks:
            if sign[sinks] and not sinks & ~reach[group ^ sinks]:
                total += sign[sinks] * ways[group ^ sinks]
            sinks = (sinks - 1) & free
        ways[group] = total  # viz: group
    answer = 0
    others = full ^ start ^ end
    extra = others
    while True:
        sinks = extra | end
        rest = full ^ sinks
        if sign[sinks] and not sinks & ~reach[rest]:
            answer += sign[sinks] * ways[rest]
        if extra == 0:
            break
        extra = (extra - 1) & others
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    print(count_ways(n, s, t, data[4::2], data[5::2]))


main()
