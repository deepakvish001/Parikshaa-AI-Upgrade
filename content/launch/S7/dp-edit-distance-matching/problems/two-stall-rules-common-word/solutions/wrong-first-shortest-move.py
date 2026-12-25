import sys


def common_word(p, q):
    n, m = len(p), len(q)
    w = m + 1
    big = 10**9
    f = [big] * ((n + 1) * w)
    for i in range(n, -1, -1):
        a = p[i] if i < n else ""
        for j in range(m, -1, -1):
            b = q[j] if j < m else ""
            k = i * w + j
            best = 0 if i == n and j == m else big
            if a == "*":
                best = min(best, f[k + w])
                if b and b != "*":
                    best = min(best, f[k + 1] + 1)
            if b == "*":
                best = min(best, f[k + 1])
                if a and a != "*":
                    best = min(best, f[k + w] + 1)
            if a and b and a != "*" and b != "*" and (a == b or a == "?" or b == "?"):
                best = min(best, f[k + w + 1] + 1)
            f[k] = best
    if f[0] >= big:
        return None
    word = []
    i = j = 0
    while i < n or j < m:
        k = i * w + j
        a = p[i] if i < n else ""
        b = q[j] if j < m else ""
        if a == "*" and f[k + w] == f[k]:
            i += 1
        elif b == "*" and f[k + 1] == f[k]:
            j += 1
        else:
            word.append(a if a.isalpha() else b if b.isalpha() else "a")
            i += a != "*"
            j += b != "*"
    return "".join(word)


def main():
    p, q = sys.stdin.read().split()
    word = common_word(p, q)
    if word is None:
        print(-1)
    else:
        print(len(word))
        if word:
            print(word)


main()
