import sys


def fever_shares(patients, rates):
    people = 0
    fevers = []
    for w, r in zip(patients, rates):
        people += w
        fevers.append(w * int(round(r * 10000)))
    total = 0
    for f in fevers:
        total += f
    if total == 0:
        return 0.0, [0.0] * len(fevers)
    return total / (people * 10000), [f / total for f in fevers]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        patients = [int(x) for x in data[at + 1:at + 1 + n]]
        rates = [float(x) for x in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        rate, shares = fever_shares(patients, rates)
        print("%.6f" % rate)
        print(" ".join("%.6f" % s for s in shares))


main()
