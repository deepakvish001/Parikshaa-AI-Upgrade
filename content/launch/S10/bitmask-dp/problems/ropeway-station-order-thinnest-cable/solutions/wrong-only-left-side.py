import sys


def thinnest_cable(n, groups):
    # groups is a list of (s, c); s[i] is "1" when village i is on the list. Return the value.
    size = 1 << n
    inside = [0] * size
    people = 0
    for s, c in groups:
        inside[int(s[::-1], 2)] += c
        people += c
    for bit in range(n):
        half = 1 << bit
        for low in range(0, size, 2 * half):
            inside[low + half : low + 2 * half] = map(
                add, inside[low + half : low + 2 * half], inside[low : low + half])
    best = [0] * size
    for mask in range(1, size):
        rest = mask
        low = people
        while rest:
            bit = rest & -rest
            rest ^= bit
            if best[mask ^ bit] < low:
                low = best[mask ^ bit]
        load = people - inside[size - 1 - mask] - inside[mask & -mask]
        best[mask] = load if load > low else low  # viz: set
    return best[-1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    groups = list(zip(data[2::2], map(int, data[3::2])))
    print(thinnest_cable(n, groups))


from operator import add

main()
