import sys


def solve(rows, right):
    size = len(right)
    rows = [row[:] + [v] for row, v in zip(rows, right)]
    for c in range(size):
        best = max(range(c, size), key=lambda i: abs(rows[i][c]))
        rows[c], rows[best] = rows[best], rows[c]
        for i in range(size):
            if i != c:
                f = rows[i][c] / rows[c][c]
                for j in range(c, size + 1):
                    rows[i][j] -= f * rows[c][j]
    return [rows[i][size] / rows[i][i] for i in range(size)]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        first = lines[at].split()
        d, lam, e = int(first[0]), float(first[1]), int(first[2])
        at += 1
        trips, number = {}, 0
        for _ in range(e):
            word, *rest = lines[at].split()
            rest = [float(v) for v in rest]
            at += 1
            if word == "add":
                number += 1
                trips[number] = [rest[1:], rest[0]]
            elif word == "remove":
                del trips[int(rest[0])]
            elif word == "fix":
                trips[int(rest[0])][1] = rest[1]
            else:
                big = [[lam if i == j else 0.0 for j in range(d)] for i in range(d)]
                right = [0.0] * d
                for x, y in trips.values():
                    for i in range(d):
                        right[i] += y * x[i]
                        for j in range(d):
                            big[i][j] += x[i] * x[j]
                w = solve(big, right)
                u = solve(big, rest)
                print("%.6f %.6f" % (sum(a * b for a, b in zip(w, rest)), sum(a * b for a, b in zip(u, rest))))


main()
