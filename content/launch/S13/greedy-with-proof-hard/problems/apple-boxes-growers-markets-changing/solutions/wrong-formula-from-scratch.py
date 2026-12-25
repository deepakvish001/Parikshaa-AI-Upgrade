import sys


def answer(w, r, c):
    n = len(r)
    full = [0] * (n + 2)
    step = [0] * (n + 2)
    for x in c:
        k = min(x // w, n)
        full[k] += 1
        if k < n:
            step[k + 1] += x % w
    for i in range(n - 1, 0, -1):
        full[i] += full[i + 1]
    bound = best = sum(r)
    for i, x in enumerate(sorted(r, reverse=True)):
        bound += full[i + 1] * w + step[i + 1] - x
        best = min(best, bound)
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q, w = data[:4]
    r, c = data[4:4 + n], data[4 + n:4 + n + m]
    out = [answer(w, r, c)]
    for i in range(q):
        t, x = data[4 + n + m + 2 * i], data[5 + n + m + 2 * i]
        side = r if t < 3 else c
        side[x - 1] += 1 if t % 2 == 1 else -1
        out.append(answer(w, r, c))
    print("\n".join(map(str, out)))


main()
