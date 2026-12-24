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
    here = [0]
    seen = bytearray(len(f))
    seen[0] = 1
    for left in range(f[0], 0, -1):
        letter, ahead = "{", []
        for k in here:
            i, j = divmod(k, w)
            a = p[i] if i < n else ""
            b = q[j] if j < m else ""
            for star, nxt in ((a, k + w), (b, k + 1)):
                if star == "*" and f[nxt] == left and not seen[nxt]:
                    seen[nxt] = 1
                    here.append(nxt)
            if not a or not b or (a == "*" and b == "*"):
                continue
            x = a if a.isalpha() else b if b.isalpha() else "a"
            if (a.isalpha() and b.isalpha() and a != b) or f[k + (a != "*") * w + (b != "*")] != left - 1:
                continue
            nxt = k + (a != "*") * w + (b != "*")
            if x < letter:
                letter, ahead = x, []
            if x == letter and not ahead:
                ahead.append(nxt)
        word.append(letter)
        here = []
        for k in ahead:
            if not seen[k]:
                seen[k] = 1
                here.append(k)
        size = len(word)  # viz: letter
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
