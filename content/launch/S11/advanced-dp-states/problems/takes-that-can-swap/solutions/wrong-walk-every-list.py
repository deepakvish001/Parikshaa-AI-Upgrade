import sys


MOD = 1000000007


def count_films(m, length, shared):
    free = [((1 << m) - 1) ^ (1 << c) for c in range(m)]
    for u, v in shared:
        free[u - 1] &= ~(1 << (v - 1))
        free[v - 1] &= ~(1 << (u - 1))
    moves = []
    for banned in range(1 << m):
        moves.append([(banned | (1 << c) - 1) & free[c] for c in range(m) if not banned >> c & 1])
    films = 0
    todo = [(0, 0)]
    while todo:
        banned, used = todo.pop()
        if used == length:
            films += 1
        else:
            for after in moves[banned]:
                todo.append((after, used + 1))
    return films % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    shared = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(data[2])]
    print(count_films(data[0], data[1], shared))


main()
