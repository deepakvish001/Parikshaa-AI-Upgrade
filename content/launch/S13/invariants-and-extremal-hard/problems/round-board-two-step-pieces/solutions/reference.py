import sys


def fewest_slides(s, t):
    # s and t have the letters 0 and 1. Return the fewest slides, or -1.
    if s == t:
        return 0
    n = len(s)
    p = [i for i in range(n) if s[i] == "1"]
    q = [i for i in range(n) if t[i] == "1"]
    m = len(p)
    if m != len(q):
        return -1
    if "100" not in s + s:
        return -1
    # piece k goes to goal k + r, where goal j + m is goal j one round later
    text = [(q[j % m] + j // m * n) % 2 for j in range(3 * m - 1)]
    want = [x % 2 for x in p]
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k and want[i] != want[k]:
            k = fail[k - 1]
        if want[i] == want[k]:
            k += 1
        fail[i] = k
    fits = [False] * (2 * m)
    k = 0
    for i, v in enumerate(text):
        while k and (k == m or v != want[k]):
            k = fail[k - 1]
        if v == want[k]:
            k += 1
        if k == m:
            fits[i - m + 1] = True
            if m == 1:
                k = 0
    if True not in fits:
        return -1
    diff = 0
    border = []
    for i in range(n):
        diff += (s[i] == "1") - (t[i] == "1")
        border.append(diff)  # viz: border
    middle = -sorted(border)[n // 2]
    best = None
    for step in (1, -1):
        r = middle
        while not fits[r % (2 * m)]:
            r += step
        cost = sum(abs(p[k] - q[(k + r) % m] - (k + r) // m * n) for k in range(m)) // 2
        if best is None or cost < best:
            best = cost
    return best


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        out.append(fewest_slides(data[1 + 2 * i], data[2 + 2 * i]))
    print("\n".join(map(str, out)))


main()
