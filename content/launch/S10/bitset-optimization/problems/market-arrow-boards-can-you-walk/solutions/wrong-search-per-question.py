import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[data[3 + 2 * i]].append(data[4 + 2 * i])
    answer = []
    for j in range(q):
        a, b = data[3 + 2 * m + 2 * j], data[4 + 2 * m + 2 * j]
        seen = {a}
        todo = [a]
        while todo:
            u = todo.pop()
            for v in out[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        answer.append("1" if b in seen else "0")
    print("".join(answer))


main()
