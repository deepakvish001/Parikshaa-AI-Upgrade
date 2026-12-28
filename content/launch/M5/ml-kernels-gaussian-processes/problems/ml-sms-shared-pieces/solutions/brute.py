import sys


def raw(s, v, k):
    same = 0
    for i in range(len(s) - k + 1):
        for j in range(len(v) - k + 1):
            if s[i:i + k] == v[j:j + k]:
                same += 1
    return same


def message_likeness(texts, k):
    own = [raw(s, s, k) for s in texts]
    table = []
    for i, s in enumerate(texts):
        row = []
        for j, v in enumerate(texts):
            if own[i] == 0 or own[j] == 0:
                row.append(0.0)
            else:
                row.append(raw(s, v, k) / (own[i] * own[j]) ** 0.5)
        table.append(row)
    return table


def main():
    lines = [x.rstrip("\r") for x in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0])):
        n, k = map(int, lines[at].split())
        for row in message_likeness(lines[at + 1:at + 1 + n], k):
            print(" ".join("%.6f" % x for x in row))
        at += 1 + n


main()
