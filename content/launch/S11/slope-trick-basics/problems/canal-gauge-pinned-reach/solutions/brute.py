import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2:n + 2]
    plans = data[n + 2:]
    for j in range(q):
        k, x = plans[2 * j], plans[2 * j + 1]
        levels = sorted(set(h + [x]))  # some best plan uses only these levels
        best = [0] * len(levels)
        for i in range(n):
            running = 10**18
            nxt = []
            for at, level in enumerate(levels):
                running = min(running, best[at])
                if i == k - 1 and level != x:
                    nxt.append(10**18)
                else:
                    nxt.append(running + abs(level - h[i]))
            best = nxt
        print(min(best))


main()
