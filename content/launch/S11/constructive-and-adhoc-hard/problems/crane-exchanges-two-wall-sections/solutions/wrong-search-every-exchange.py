import sys


def solve(p):
    n = len(p)
    goal = tuple(range(1, n + 1))
    paths = {tuple(p): []}
    layer = [tuple(p)]
    while goal not in paths:
        later = []
        for state in layer:
            for a in range(n):
                for b in range(a + 1, n + 1):
                    for c in range(b, n):
                        for d in range(c + 1, n + 1):
                            new = state[:a] + state[c:d] + state[b:c] + state[a:b] + state[d:]
                            if new not in paths:
                                paths[new] = paths[state] + [(a + 1, b, c + 1, d)]
                                later.append(new)
        layer = later
    return paths[goal]


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        moves = solve(data[at + 1:at + 1 + n])
        at += n + 1
        print(len(moves))
        for move in moves:
            print(*move)


main()
