import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    out = []
    for _ in range(data[0]):
        s = data[at]
        pairs = [(data[at + 1 + 2 * i], data[at + 2 + 2 * i]) for i in range(s)]
        k = data[at + 1 + 2 * s]
        at += 2 + 2 * s
        nxt = [first for first, _g in pairs]
        reads = [1 if k else 0] * s
        given = []
        for step in range(k):
            low = min(nxt)
            given.append(low)
            for i in range(s):
                if nxt[i] == low:
                    nxt[i] += pairs[i][1]
                    if step + 1 < k:
                        reads[i] += 1
        out.append(" ".join(map(str, given)) or "none")
        out.append(" ".join(map(str, reads)))
    print("\n".join(out))


main()
