import sys


def bucket_of(piece, B):
    h = 0
    for ch in piece:
        h = (h * 31 + ord(ch)) % 1000003
    return h % B


def vector(word, known, buckets, lo, hi, d):
    marked = "<" + word + ">"
    total = [0] * d
    parts = 0
    for size in range(lo, hi + 1):
        for start in range(len(marked)):
            piece = marked[start:start + size]
            if len(piece) < size:
                break
            parts += 1
            row = buckets[bucket_of(piece, len(buckets))]
            for j in range(d):
                total[j] += row[j]
    k = parts
    if word in known:
        parts += 1
        for j in range(d):
            total[j] += known[word][j]
    if parts == 0:
        return [0.0] * d, 0
    return [x / parts for x in total], k


def cosine(a, b):
    aa = sum(x * x for x in a)
    bb = sum(x * x for x in b)
    if aa == 0 or bb == 0:
        return 0.0
    return sum(x * y for x, y in zip(a, b)) / (aa ** 0.5 * bb ** 0.5)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, B, d, lo, hi = [int(x) for x in data[at:at + 5]]
        at += 5
        names, known = [], {}
        for _ in range(V):
            names.append(data[at])
            known[data[at]] = [int(x) for x in data[at + 1:at + 1 + d]]
            at += 1 + d
        buckets = []
        for _ in range(B):
            buckets.append([int(x) for x in data[at:at + d]])
            at += d
        Q = int(data[at])
        queries = data[at + 1:at + 1 + Q]
        at += 1 + Q
        table = [vector(w, known, buckets, lo, hi, d)[0] for w in names]
        for q in queries:
            v, k = vector(q, known, buckets, lo, hi, d)
            seen = [(cosine(v, table[i]), i) for i in range(V) if names[i] != q]
            top = max(c for c, i in seen)
            for c, i in seen:
                if c >= top - 1e-9:
                    break
            print(k, i, "%.6f" % c, " ".join("%.6f" % (x + 0.0) for x in v))


main()
