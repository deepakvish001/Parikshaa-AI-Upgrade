import sys


def margin_bill(score, side, margin, squared):
    n = len(score)
    total, paying, slopes = 0.0, 0, []
    for s, y in zip(score, side):
        pay, slope = 0.0, 0.0
        if y > 0 and s < margin:
            short = margin - s
            pay, slope = (short * short, -2 * short) if squared else (short, -1.0)
            paying += 1
        elif y < 0 and s > -margin:
            short = s + margin
            pay, slope = (short * short, 2 * short) if squared else (short, 1.0)
            paying += 1
        total += pay
        slopes.append(slope / n)
    return total / n, paying, slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, margin, form = int(data[at]), float(data[at + 1]), data[at + 2]
        at += 3
        score = [float(x) for x in data[at:at + n]]
        at += n
        side = [int(x) for x in data[at:at + n]]
        at += n
        mean, paying, slopes = margin_bill(score, side, margin, form == "squared")
        print("%.8f %d" % (mean, paying))
        print(" ".join("%.8f" % (v + 0.0) for v in slopes))


main()
