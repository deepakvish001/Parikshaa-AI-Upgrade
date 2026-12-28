import sys
import math


def sort_crates(train, label, fresh):
    n, d = len(train), len(train[0])
    logs = [[math.log(v) for v in row] for row in train]
    ones = sum(label)
    best = None
    for a in range(d):
        for b in range(a + 1, d):
            for sign in (-1, 1):
                made = sorted((row[a] + sign * row[b], y) for row, y in zip(logs, label))
                cuts = sorted(set(n * q // 16 for q in range(17)))
                upto = [0]
                for _, y in made:
                    upto.append(upto[-1] + y)
                for i in range(len(cuts)):
                    for j in range(i + 1, len(cuts)):
                        lo, hi = cuts[i], cuts[j]
                        inside = upto[hi] - upto[lo]
                        right = inside + (n - ones) - (hi - lo - inside)
                        for word, score in ((1, right), (0, n - right)):
                            if best is None or score > best[0]:
                                low = -math.inf if lo == 0 else (made[lo - 1][0] + made[lo][0]) / 2
                                high = math.inf if hi == n else (made[hi - 1][0] + made[hi][0]) / 2
                                best = (score, word, a, b, sign, low, high)
    _, word, a, b, sign, low, high = best
    out = []
    for row in fresh:
        v = math.log(row[a]) + sign * math.log(row[b])
        out.append(word if low < v < high else 1 - word)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        train, label, fresh = [], [], []
        for _ in range(n):
            train.append([float(v) for v in data[at:at + d]])
            label.append(int(data[at + d]))
            at += d + 1
        for _ in range(m):
            fresh.append([float(v) for v in data[at:at + d]])
            at += d
        print(" ".join(str(v) for v in sort_crates(train, label, fresh)))


main()
