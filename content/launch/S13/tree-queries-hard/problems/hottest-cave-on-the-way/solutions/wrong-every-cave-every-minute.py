import sys


def solve(n, p, ops):
    heat = [0] * (n + 1)
    speed = [0] * (n + 1)
    answers = []
    for kind, x, y in ops:
        for i in range(1, n + 1):
            heat[i] += speed[i]
        if kind == 1:
            speed[x] = y
        else:
            route = [x]
            while x != y:
                if x > y:
                    x = p[x]
                    route.append(x)
                else:
                    route.append(y)
                    y = p[y]
            answers.append(max(heat[i] for i in route))
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    ops = [rest[3 * i:3 * i + 3] for i in range(q)]
    print("\n".join(map(str, solve(n, p, ops))))


main()
