import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w, k, ignore = [int(x) for x in data[at:at + 4]]
        at += 4
        truth = [int(x) for x in data[at:at + h * w]]
        at += h * w
        guess = [int(x) for x in data[at:at + h * w]]
        at += h * w
        pairs = [(a, b) for a, b in zip(truth, guess) if a != ignore]
        ious, dices = [], []
        for c in range(k):
            both = either = sizes = 0
            for a, b in pairs:
                if a == c and b == c:
                    both += 1
                if a == c or b == c:
                    either += 1
                if a == c:
                    sizes += 1
                if b == c:
                    sizes += 1
            ious.append(both / either if either else -1.0)
            dices.append(2 * both / sizes if sizes else -1.0)
        real = [x for x in ious if x >= 0]
        real2 = [x for x in dices if x >= 0]
        right = sum(1 for a, b in pairs if a == b)
        top = (right / len(pairs), sum(real) / len(real), sum(real2) / len(real2)) if pairs else (0.0, 0.0, 0.0)
        print("%.6f %.6f %.6f" % top)
        print(" ".join("%.6f" % x for x in ious))
        print(" ".join("%.6f" % x for x in dices))


main()
