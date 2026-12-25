import sys


def fewest_packets(n, m, r, a):
    # Return the fewest packets (at least one) whose total leaves r when divided by m, or -1.
    far = n + 1
    best = [0] + [far] * (m - 1)
    for x in a:
        new = best[:]
        new[x % m] = 1
        for v in range(m):
            u = (v + x) % m
            if best[v] + 1 < new[u]:
                new[u] = best[v] + 1
        best = new  # viz: packet
    return best[r] if best[r] < far else -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_packets(data[0], data[1], data[2], data[3:]))


main()
