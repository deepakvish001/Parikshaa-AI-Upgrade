import sys


def turn_only(A, gain, x):
    m, n = len(A), len(A[0])
    vectors = [list(r) for r in A] if m < n else [[A[i][j] for i in range(m)] for j in range(n)]
    done = []
    for v in vectors:
        v = v[:]
        for _ in range(2):
            for q in done:
                share = sum(a * b for a, b in zip(v, q))
                v = [a - share * b for a, b in zip(v, q)]
        size = sum(a * a for a in v) ** 0.5
        done.append([a / size for a in v])
    if m < n:
        W = [[gain * a for a in q] for q in done]
    else:
        W = [[gain * done[j][i] for j in range(n)] for i in range(m)]
    top = sum(sum(w * b for w, b in zip(row, x)) ** 2 for row in W) ** 0.5
    low = sum(b * b for b in x) ** 0.5
    return W, (top / low if low > 0 else 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, gain = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        A = []
        for _ in range(m):
            A.append([float(v) for v in data[at:at + n]])
            at += n
        x = [float(v) for v in data[at:at + n]]
        at += n
        W, stretch = turn_only(A, gain, x)
        for row in W:
            out.append(" ".join("%.8f" % v for v in row))
        out.append("%.8f" % stretch)
    print("\n".join(out))


main()
