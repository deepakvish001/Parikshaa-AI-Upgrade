import sys


def label_fee(t, v):
    if t == "b":
        return ("EXPRESS", 25) if v == "1" else ("ORDINARY", 5)
    if t == "s":
        return ("NAME %s %d" % (v.upper(), len(v)), 2 * len(v))
    digits = len(str(abs(int(v))))
    return ("NUMBER %d %d" % (int(v), digits), digits)


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    for line in data[1:q + 1]:
        p = line.split()
        if p[0] == "ONE":
            label, fee = label_fee(p[1], p[2])
            print(label, fee)
        else:
            print("BAG", sum(label_fee(p[1], v)[1] for v in p[3:]))


main()
