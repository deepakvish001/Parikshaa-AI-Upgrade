import sys
from itertools import product


def shopper_path(start, move, see, heard):
    best, answer = -1, []
    for path in product(range(len(start)), repeat=len(heard)):
        parts = [start[path[0]]]
        parts += [move[a][b] for a, b in zip(path, path[1:])]
        parts += [see[z][o] for z, o in zip(path, heard)]
        if min(parts) < 0:
            continue
        if best < 0 or sum(parts) < best:
            best, answer = sum(parts), list(path)
    return best, answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        S, M, n = data[at:at + 3]
        at += 3
        start = data[at:at + S]
        at += S
        move = [data[at + i * S:at + i * S + S] for i in range(S)]
        at += S * S
        see = [data[at + i * M:at + i * M + M] for i in range(S)]
        at += S * M
        heard = data[at:at + n]
        at += n
        cost, path = shopper_path(start, move, see, heard)
        print(*[cost] + path)


main()
