import sys


def cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def times(a, b):
    c = cross(a[1:], b[1:])
    return [a[0] * b[0] - sum(a[i] * b[i] for i in (1, 2, 3))] + [a[0] * b[i + 1] + b[0] * a[i + 1] + c[i] for i in range(3)]


def of_matrix(m):
    squares = [1 + m[0][0] + m[1][1] + m[2][2], 1 + m[0][0] - m[1][1] - m[2][2], 1 - m[0][0] + m[1][1] - m[2][2], 1 - m[0][0] - m[1][1] + m[2][2]]
    if squares[0] >= 1:
        q = [squares[0], m[2][1] - m[1][2], m[0][2] - m[2][0], m[1][0] - m[0][1]]
    elif squares[1] == max(squares):
        q = [m[2][1] - m[1][2], squares[1], m[1][0] + m[0][1], m[0][2] + m[2][0]]
    elif squares[2] == max(squares):
        q = [m[0][2] - m[2][0], m[1][0] + m[0][1], squares[2], m[2][1] + m[1][2]]
    elif squares[3] == max(squares):
        q = [m[1][0] - m[0][1], m[0][2] + m[2][0], m[2][1] + m[1][2], squares[3]]
    else:
        q = [squares[0], m[2][1] - m[1][2], m[0][2] - m[2][0], m[1][0] - m[0][1]]
    return unit(q)


def unit(q):
    size = sum(a * a for a in q) ** 0.5
    return [a / size for a in q]


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        turns = [unit(data[at + 4 * i:at + 4 * i + 4]) for i in range(k)]
        at += 4 * k
        m = [data[at + 3 * i:at + 3 * i + 3] for i in range(3)]
        at += 9
        for _ in range(n):
            q = data[at:at + 3]
            at += 3
            p = [sum(m[i][j] * q[j] for j in range(3)) for i in range(3)]
            for w, x, y, z in turns:
                a = cross([x, y, z], p)
                b = cross([x, y, z], a)
                p = [p[i] + 2 * w * a[i] + 2 * b[i] for i in range(3)]
            print("%.8f %.8f %.8f" % tuple(p))
        whole = of_matrix(m)
        for q in turns:
            whole = unit(times(q, whole))
        first = next(a for a in whole if abs(a) > 1e-6)
        if first < 0:
            whole = [-a for a in whole]
        print("%.8f %.8f %.8f %.8f" % tuple(whole))


main()
