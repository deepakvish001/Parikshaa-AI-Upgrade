import sys


def main():
    data = sys.stdin.read().split()
    log = data[2]
    n = len(log)
    spare = []
    for size in range(1, n + 1):
        first, last = {}, {}
        for start in range(n - size + 1):
            run = log[start:start + size]
            first.setdefault(run, start)
            last[run] = start
        for run in first:
            spare.append(last[run] - first[run] - size)
    seen = {}
    for word in data[3:]:
        g = int(word)
        if g not in seen:
            seen[g] = sum(1 for x in spare if x >= g)
        print(seen[g])


main()
