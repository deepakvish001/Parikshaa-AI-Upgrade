import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # T[i] = a[1] + ... + a[i]; best[i] = max(T[1], ..., T[i]). T[0] = 0 is not a day, so it never
    # enters the max: best[1] is T[1] itself.
    T = [0] * (n + 1)
    best = [0] * (n + 1)
    out = []
    for i in range(1, n + 1):
        T[i] = T[i - 1] + a[i - 1]
        best[i] = T[i] if i == 1 else max(best[i - 1], T[i])   # viz: grow
    for j in range(q):
        r = int(data[2 + n + j])
        out.append(best[r])   # viz: ask
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
