import sys


def cut(text, k):
    if len(text) <= k:
        return [text]
    seen = []
    for i in range(len(text) - k + 1):
        if text[i:i + k] not in seen:
            seen.append(text[i:i + k])
    return seen


def number(piece, p):
    x = 0
    for ch in piece:
        x = (x * 131 + ord(ch)) % p
    return x


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, k, m, p, need = map(int, rows[at].split())
        a = list(map(int, rows[at + 1].split()))
        b = list(map(int, rows[at + 2].split()))
        bags = [cut(text, k) for text in rows[at + 3:at + 3 + n]]
        at += 3 + n
        sigs = []
        for bag in bags:
            xs = [number(s, p) for s in bag]
            sigs.append([min((a[i] * x + b[i]) % p for x in xs) for i in range(m)])
        out = []
        for i in range(n):
            for j in range(i + 1, n):
                same = sum(1 for u, v in zip(sigs[i], sigs[j]) if u == v)
                if same >= need:
                    both = sum(1 for s in bags[i] if s in bags[j])
                    out.append("%d %d %.6f %.6f" % (i, j, same / m, both / (len(bags[i]) + len(bags[j]) - both)))
        print(len(out))
        for row in out:
            print(row)


main()
