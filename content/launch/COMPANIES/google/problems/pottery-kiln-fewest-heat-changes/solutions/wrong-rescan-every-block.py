import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    heat = [0] + [int(x) for x in data[2:2 + n]]
    before = [[] for _ in range(n + 1)]
    for k in range(m):
        before[int(data[3 + n + 2 * k])].append(int(data[2 + n + 2 * k]))

    def run(first):
        done = [False] * (n + 1)
        left, now, blocks = n, first, 0
        idle = 0
        while left:
            moved = True
            took = 0
            while moved:
                moved = False
                for j in range(1, n + 1):
                    if not done[j] and heat[j] == now and all(done[p] for p in before[j]):
                        done[j] = True
                        moved = True
                        took += 1
            left -= took
            if took:
                blocks += 1
                idle = 0
            else:
                idle += 1
                if idle > 1:
                    return None
            now = 3 - now
        return blocks - 1

    results = [r for r in (run(1), run(2)) if r is not None]
    print(min(results) if results else -1)


main()
