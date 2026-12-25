import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    pairs = list(zip(data[3::2], data[4::2]))
    tracks, asks = pairs[:m], pairs[m:]
    near = [set() for _ in range(n + 1)]

    def joined(a, b, closed):
        seen, todo = {a, closed}, [a]
        while todo:
            v = todo.pop()
            for x in near[v]:
                if closed == 0 and {v, x} == {a, b}:
                    continue
                if x == b:
                    return True
                if x not in seen:
                    seen.add(x)
                    todo.append(x)
        return False

    answer = [-1] * q
    for day, (u, v) in enumerate(tracks, 1):
        near[u].add(v)
        near[v].add(u)
        for i, (a, b) in enumerate(asks):
            if answer[i] == -1 and all(joined(a, b, c) for c in range(n + 1) if c not in (a, b)):
                answer[i] = day
    print(*answer, sep="\n")


main()
