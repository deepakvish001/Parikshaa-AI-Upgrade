import sys
import math


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        s, alpha = int(rows[at].split()[0]), float(rows[at].split()[1])
        shops = []
        for text in rows[at + 1:at + 1 + s]:
            pairs, begins = {}, {}
            for bill in text.split():
                before = "^"
                for ch in bill:
                    pairs[before + ch] = pairs.get(before + ch, 0) + 1
                    begins[before] = begins.get(before, 0) + 1
                    before = ch
            shops.append((pairs, begins))
        for bill in rows[at + 1 + s].split():
            logs = []
            for pairs, begins in shops:
                parts = []
                before = "^"
                for ch in bill:
                    parts.append(math.log(pairs.get(before + ch, 0) + alpha) - math.log(begins.get(before, 0) + alpha * 27))
                    before = ch
                logs.append(math.fsum(parts))
            top = max(logs)
            k = [v >= top - 1e-9 for v in logs].index(True)
            print("%d %.6f" % (k, logs[k]))
        at += s + 2


main()
