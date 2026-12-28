import sys


def desk_report(real, sent, k):
    rows, used = [], []
    for c in range(k):
        hit = s = r = 0
        for a, b in zip(real, sent):
            if a == c:
                r += 1
            if b == c:
                s += 1
                if a == c:
                    hit += 1
        p = hit / s if s else 0.0
        q = hit / r if r else 0.0
        f = 2 * p * q / (p + q) if p + q > 0 else 0.0
        rows.append((p, q, f))
        if s or r:
            used.append(f)
    return rows, sum(used) / len(used)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        real = data[at:at + n]
        sent = data[at + n:at + 2 * n]
        at += 2 * n
        rows, macro = desk_report(real, sent, k)
        for row in rows:
            print("%.6f %.6f %.6f" % row)
        print("%.6f" % macro)


main()
