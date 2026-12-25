import sys


def farthest_houses(n, x, y, p):
    # house i is (x[i], y[i]) of postman p[i]. Return the distance or -1.
    low = -10**18
    first = [low] * 4
    owner = [0] * 4
    second = [low] * 4
    for i in range(n):
        u, v = x[i] + y[i], x[i] - y[i]  # viz: house
        for d, value in enumerate((u, -u, v, -v)):
            if value > first[d]:
                if owner[d] != p[i]:
                    second[d] = first[d]
                first[d], owner[d] = value, p[i]
            elif owner[d] != p[i] and value > second[d]:
                second[d] = value
    best = -1
    for d in (0, 2):
        e = d + 1
        if owner[d] != owner[e]:
            best = max(best, first[d] + first[e])
        else:
            best = max(best, first[d] + second[e], second[d] + first[e])
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1::3]]
    y = [int(v) for v in data[2::3]]
    p = [int(v) for v in data[3::3]]
    print(farthest_houses(n, x, y, p))


main()
