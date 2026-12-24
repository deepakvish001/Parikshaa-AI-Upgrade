import sys


def fits(p, s):
    row = [True] + [False] * len(s)
    for c in p:
        if c == "*":
            for j in range(1, len(s) + 1):
                row[j] = row[j] or row[j - 1]
        else:
            for j in range(len(s), 0, -1):
                row[j] = row[j - 1] and c in ("?", s[j - 1])
            row[0] = False
    return row[len(s)]


def main():
    p, q = sys.stdin.read().split()
    abc = sorted(set(c for c in p + q if c.isalpha()) | {"a"})
    limit = sum(c != "*" for c in p + q)
    words = [""]
    for length in range(limit + 1):
        for w in words:
            if fits(p, w) and fits(q, w):
                print(length)
                if w:
                    print(w)
                return
        words = [w + c for w in words for c in abc]
    print(-1)


main()
