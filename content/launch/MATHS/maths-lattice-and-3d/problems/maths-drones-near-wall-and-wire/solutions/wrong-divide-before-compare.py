import sys
from bisect import bisect_left, bisect_right
from math import isqrt


def count_near(drones, normal, wire, queries):
    # Return a list with the count for every query [kind, d, r] (d is 0 for kind 2).
    a, b, c = normal
    px, py, pz, ux, uy, uz = wire
    walls, ropes = [], []
    for x, y, z in drones:
        walls.append(a * x + b * y + c * z)
        i, j, k = x - px, y - py, z - pz
        ropes.append((j * uz - k * uy) ** 2 + (k * ux - i * uz) ** 2 + (i * uy - j * ux) ** 2)
    walls.sort()
    ropes.sort()
    size_wall = a * a + b * b + c * c
    size_wire = ux * ux + uy * uy + uz * uz
    floors = [s // size_wire for s in ropes]
    answer = []
    for kind, d, r in queries:
        if kind == 1:
            reach = isqrt(r * r * size_wall)
            found = bisect_right(walls, d + reach) - bisect_left(walls, d - reach)
        else:
            found = bisect_right(floors, r * r)
        answer.append(found)  # viz: ask
    return answer


def main():
    data = iter(sys.stdin.read().split())
    num = lambda: int(next(data))
    n, q = num(), num()
    normal = [num() for _ in range(3)]
    wire = [num() for _ in range(6)]
    drones = [(num(), num(), num()) for _ in range(n)]
    queries = []
    for _ in range(q):
        kind = num()
        d = num() if kind == 1 else 0
        queries.append((kind, d, num()))
    print(*count_near(drones, normal, wire, queries), sep="\n")


main()
