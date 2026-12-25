import sys


def main():
    data = sys.stdin.read().split()
    shed, out = [], []
    for sign, x in zip(data[2::2], map(int, data[3::2])):
        if sign == "+":
            shed.append(x)
        elif sign == "-":
            shed.remove(x)
        else:
            out.append(sum(1 for a in shed if a & x == a))
    print("\n".join(map(str, out)))


main()
