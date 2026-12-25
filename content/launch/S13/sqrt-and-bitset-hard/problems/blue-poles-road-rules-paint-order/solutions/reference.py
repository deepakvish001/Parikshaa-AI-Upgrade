import sys


def blue_poles(n, roads, h):
    # roads is a list of (u, v, rule). Return (how many k, closest k), or (0, 0) if impossible.
    near = [[] for _ in range(n + 1)]
    for u, v, c in roads:
        near[u].append(2 * v + c)
        near[v].append(2 * u + c)
    colour = [-1] * (n + 1)
    many = [0] * (n + 1)
    base = 0
    for start in range(1, n + 1):
        if colour[start] >= 0:
            continue
        colour[start] = 0
        group = [start]
        ones = 0
        for u in group:
            mine = colour[u]
            ones += mine
            for code in near[u]:
                v = code >> 1
                want = mine ^ (code & 1)
                if colour[v] < 0:
                    colour[v] = want
                    group.append(v)
                elif colour[v] != want:
                    return 0, 0
        zeros = len(group) - ones
        base += min(ones, zeros)
        many[abs(ones - zeros)] += 1
    reach = 1
    for d in range(1, n + 1):
        left = many[d]  # viz: size
        if left > 2:
            pairs = (left - 1) // 2
            many[2 * d] += pairs
            left -= 2 * pairs
        for _ in range(left):
            reach |= reach << d
    reach <<= base
    kinds = bin(reach).count("1")
    low = (reach & ((1 << (h + 1)) - 1)).bit_length() - 1
    above = reach >> h
    high = h + (above & -above).bit_length() - 1 if above else -1
    if low < 0 or (high >= 0 and high - h < h - low):
        return kinds, high
    return kinds, low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, h = data[:3]
    roads = list(zip(data[3::3], data[4::3], data[5::3]))
    kinds, best = blue_poles(n, roads, h)
    if kinds == 0:
        print(-1)
    else:
        print(kinds, best)


main()
