import sys
from collections import deque


def build_tokens(a, b, m):
    # a < b. A queue hands out the numbers in increasing order: shorter numbers first,
    # and among numbers of one length, the one with the smaller start first.
    q = deque([a, b])
    tokens = []
    while len(tokens) < m:
        x = q.popleft()
        tokens.append(x)  # viz: take
        q.append(x * 10 + a)
        q.append(x * 10 + b)  # viz: grow
    return tokens


def main():
    data = sys.stdin.buffer.read().split()
    d1, d2, t = int(data[0]), int(data[1]), int(data[2])
    a, b = min(d1, d2), max(d1, d2)
    ks = [int(x) for x in data[3:3 + t]]
    tokens = build_tokens(a, b, max(ks))
    sys.stdout.write("\n".join(str(tokens[k - 1]) for k in ks) + "\n")


main()
