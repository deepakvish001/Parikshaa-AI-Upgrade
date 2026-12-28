import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, q, m = data[at:at + 3]
        at += 3
        lane = data[at:at + n]
        at += n
        spent = data[at:at + n]
        at += n
        asked = data[at:at + q]
        at += q
        town = sum(spent) / n
        out = []
        for c in asked:
            count = total = 0
            for a, r in zip(lane, spent):
                if a == c:
                    count += 1
                    total += r
            out.append(town if count == 0 else (total + m * town) / (count + m))
        print(" ".join("%.6f" % v for v in out))


main()
