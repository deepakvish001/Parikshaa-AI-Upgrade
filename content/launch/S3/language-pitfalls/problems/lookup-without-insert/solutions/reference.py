import sys

score = {}
out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q, k = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    for _ in range(n):
        score[data[pos].decode()] = int(data[pos + 1])
        pos += 2
    # A query only reads: dict.get never adds a key. (A defaultdict, like C++ map[], would.)
    for j in range(q):
        w = data[pos + j].decode()
        s = score.get(w)
        if s is None:
            out.append("unknown")                                              # viz: unknown
        else:
            out.append(str(s))                                                 # viz: ask
    # More points first; equal points in alphabetical order.
    ranked = sorted(score, key=lambda x: (-score[x], x))                       # viz: rank
    out.append(" ".join([str(len(score))] + ranked[:k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
