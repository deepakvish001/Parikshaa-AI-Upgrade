import sys


def scatter(rows):
    if not rows:
        return 0.0
    total = 0.0
    for col in zip(*rows):
        middle = sum(col) / len(col)
        total += sum((v - middle) ** 2 for v in col)
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d = (int(v) for v in data[at:at + 3])
        at += 3
        stalls = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        owner = [int(v) for v in data[at:at + n]]
        at += n
        bills = [scatter([p for p, o in zip(stalls, owner) if o == j]) for j in range(k)]
        same = all(p == stalls[0] for p in stalls)
        share = 1.0 if same else 1 - sum(bills) / scatter(stalls)
        print(" ".join("%.6f" % b for b in bills))
        print("%.6f %.6f" % (sum(bills), share))


main()
