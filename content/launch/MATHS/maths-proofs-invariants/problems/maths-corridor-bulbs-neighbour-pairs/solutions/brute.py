import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = int(data[1], 2)
    seen = {start: 0}
    queue = [start]
    for state in queue:
        for i in range(n - 1):
            other = state ^ (3 << i)
            if other not in seen:
                seen[other] = seen[state] + 1
                queue.append(other)
    print(seen.get(0, -1))


main()
