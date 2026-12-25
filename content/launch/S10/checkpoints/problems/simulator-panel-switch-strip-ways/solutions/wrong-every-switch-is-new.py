import sys


def count_choices(target, switches):
    # switches: list of (l, r). Return the number of sets modulo 10^9 + 7.
    n = len(target)
    bits = [0] + [int(c) for c in target] + [0]
    odd = [bits[i] ^ bits[i + 1] for i in range(n + 1)]
    parent = list(range(n + 1))

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups = n + 1
    for l, r in switches:
        a = root(l - 1)
        b = root(r)
        if a != b:  # viz: switch
            parent[a] = b
            odd[b] ^= odd[a]
            groups -= 1
    for x in range(n + 1):
        if parent[x] == x and odd[x]:
            return 0
    return pow(2, len(switches) - len(set(switches)), 1000000007)


def main():
    data = sys.stdin.read().split()
    m = int(data[1])
    switches = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(count_choices(data[2], switches))


main()
