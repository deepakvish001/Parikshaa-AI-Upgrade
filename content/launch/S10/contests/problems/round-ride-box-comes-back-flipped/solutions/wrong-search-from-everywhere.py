import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, r = data[2 + 3 * i: 5 + 3 * i]
        out[u].append((v, r))
    answer = []
    for start in range(1, n + 1):
        seen = {(start, 0)}
        todo = [(start, 0)]
        while todo and (start, 1) not in seen:
            at, side = todo.pop()
            for to, r in out[at]:
                state = (to, side ^ r)
                if state not in seen:
                    seen.add(state)
                    todo.append(state)
        answer.append("1" if (start, 1) in seen else "0")
    print("".join(answer))


main()
