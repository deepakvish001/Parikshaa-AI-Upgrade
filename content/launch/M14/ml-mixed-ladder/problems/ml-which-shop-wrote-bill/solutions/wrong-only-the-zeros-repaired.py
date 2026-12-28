import sys
import numpy as np

V = 27
START = 27


def codes(bill):
    """The start mark (27) and then the symbols of the bill as numbers: a is 0, z is 25, - is 26."""
    raw = np.frombuffer(bill.encode(), dtype=np.uint8).astype(np.int64)
    return np.concatenate(([START], np.where(raw == 45, 26, raw - 97)))


def whose_bills(old, new, alpha):
    tables = []
    for bills in old:
        count = np.zeros((V + 1, V))
        for bill in bills:
            c = codes(bill)
            np.add.at(count, (c[:-1], c[1:]), 1)
        total = count.sum(axis=1, keepdims=True)
        tables.append(np.log(count + alpha) - np.log(total + alpha * V))
    answer = []
    for bill in new:
        c = codes(bill)
        with np.errstate(divide="ignore"):
            logs = np.log(np.array([np.prod(np.exp(p[c[:-1], c[1:]])) for p in tables]))
        k = int(np.argmax(logs >= logs.max() - 1e-9))
        answer.append((k, float(logs[k])))
    return answer


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        s, alpha = int(rows[at].split()[0]), float(rows[at].split()[1])
        old = [r.split() for r in rows[at + 1:at + 1 + s]]
        new = rows[at + 1 + s].split()
        at += s + 2
        for shop, log_chance in whose_bills(old, new, alpha):
            print("%d %.6f" % (shop, log_chance))


main()
