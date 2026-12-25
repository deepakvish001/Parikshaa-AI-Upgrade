import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    stretch = [(int(data[1 + 2 * i]) - 1, int(data[2 + 2 * i]) - 1) for i in range(n)]
    reach = []
    for s in range(n):
        seen = {s}
        todo = [s]
        while todo:
            u = todo.pop()
            for v in range(stretch[u][0], stretch[u][1] + 1):
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        reach.append(seen)
    parties = set()
    for s in range(n):
        parties.add(frozenset(t for t in reach[s] if s in reach[t]))
    print(len(parties), max(len(p) for p in parties))


main()
