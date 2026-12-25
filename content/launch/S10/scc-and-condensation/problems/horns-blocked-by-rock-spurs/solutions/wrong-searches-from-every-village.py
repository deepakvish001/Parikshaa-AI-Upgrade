import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    bad = set()
    for i in range(m):
        bad.add((int(data[2 + 2 * i]), int(data[3 + 2 * i])))
    reach = {}
    for s in range(1, n + 1):
        seen = {s}
        todo = [s]
        while todo:
            u = todo.pop()
            for v in range(1, n + 1):
                if v not in seen and (u, v) not in bad:
                    seen.add(v)
                    todo.append(v)
        reach[s] = seen
    done = set()
    sizes = []
    for s in range(1, n + 1):
        if s not in done:
            party = [t for t in reach[s] if s in reach[t]]
            done.update(party)
            sizes.append(len(party))
    heralds = sum(1 for s in reach if len(reach[s]) == n)
    print(len(sizes), heralds, max(sizes))


main()
