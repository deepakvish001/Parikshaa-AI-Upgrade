import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    out = [[] for _ in range(n + 1)]
    for u, v in zip(data[2:2 + 2 * m:2], data[3:3 + 2 * m:2]):
        out[u].append(v)
    at, crews = 3 + 2 * m, []
    for _ in range(data[2 + 2 * m]):
        k, r = data[at:at + 2]
        crews.append((r, data[at + 2:at + 2 + k]))
        at += 2 + k
    answer = [0] * len(crews)
    for closed in range(2, n + 1):
        seen, todo = {1}, [1]
        while todo:
            for x in out[todo.pop()]:
                if x != closed and x not in seen:
                    seen.add(x)
                    todo.append(x)
        for i, (r, teams) in enumerate(crews):
            if sum(x not in seen for x in teams) >= r:
                answer[i] += 1
    print(*answer, sep="\n")


main()
