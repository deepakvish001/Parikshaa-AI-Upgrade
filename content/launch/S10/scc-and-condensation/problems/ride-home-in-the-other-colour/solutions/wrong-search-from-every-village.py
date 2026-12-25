import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))
    lucky = 0
    for s in range(1, n + 1):
        seen = {(s, 0)}
        todo = [(s, 0)]
        while todo:
            u, colour = todo.pop()
            for v in out[u]:
                state = (v, 1 - colour)
                if state not in seen:
                    seen.add(state)
                    todo.append(state)
        if (s, 1) in seen:
            lucky += 1
    print(lucky)


main()
