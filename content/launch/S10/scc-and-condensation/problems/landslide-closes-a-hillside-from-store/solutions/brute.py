import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))

    def reach(start, closed):
        if start in closed:
            return set()
        seen = {start}
        todo = [start]
        while todo:
            u = todo.pop()
            for v in out[u]:
                if v not in seen and v not in closed:
                    seen.add(v)
                    todo.append(v)
        return seen

    before = reach(1, set())
    answer = [0] * (n + 1)
    done = set()
    for x in sorted(before):
        if x in done:
            continue
        hill = {y for y in reach(x, set()) if x in reach(y, set())}
        done |= hill
        after = reach(1, hill)
        for v in before - after:
            answer[v] += len(hill)
    print(*answer[1:])


main()
