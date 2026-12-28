import sys
import math


def smallest(S):
    n = len(S)
    S = [row[:] for row in S]
    for _ in range(100):
        off = sum(S[i][j] ** 2 for i in range(n) for j in range(n) if i != j)
        if off < 1e-24:
            break
        for p in range(n):
            for q in range(p + 1, n):
                if abs(S[p][q]) < 1e-300:
                    continue
                angle = 0.5 * math.atan2(2 * S[p][q], S[q][q] - S[p][p])
                c, s = math.cos(angle), math.sin(angle)
                for r in range(n):
                    a, b = S[r][p], S[r][q]
                    S[r][p], S[r][q] = c * a - s * b, s * a + c * b
                for r in range(n):
                    a, b = S[p][r], S[q][r]
                    S[p][r], S[q][r] = c * a - s * b, s * a + c * b
    return min(S[i][i] for i in range(n))


def check_table(K, tol):
    n = len(K)
    gap = max(abs(K[i][j] - K[j][i]) for i in range(n) for j in range(n))
    if gap > tol:
        return "uneven", gap
    low = smallest([[(K[i][j] + K[j][i]) / 2 for j in range(n)] for i in range(n)])
    return ("negative" if low < -tol else "valid"), low


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, tol = int(data[at]), float(data[at + 1])
        at += 2
        K = []
        for _ in range(n):
            K.append([float(v) for v in data[at:at + n]])
            at += n
        print("%s %.6f" % check_table(K, tol))


main()
