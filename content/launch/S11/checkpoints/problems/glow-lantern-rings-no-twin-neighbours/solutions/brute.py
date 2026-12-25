import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for case in range(data[0]):
        n, k = data[1 + 2 * case], data[2 + 2 * case]
        seen = set()
        ring = [0] * n

        def fill(i):
            if i == n:
                if ring[-1] != ring[0]:
                    both = ring + ring
                    back = both[::-1]
                    seen.add(min(min(tuple(both[s:s + n]), tuple(back[s:s + n])) for s in range(n)))
                return
            for c in range(k):
                if i == 0 or c != ring[i - 1]:
                    ring[i] = c
                    fill(i + 1)

        fill(0)
        print(len(seen) % 1000000007)


main()
