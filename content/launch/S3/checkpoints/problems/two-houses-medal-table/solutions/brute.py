import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        g1, s1, b1, g2, s2, b2 = [int(x) for x in data[1 + 6 * i:7 + 6 * i]]
        if g1 > g2:
            print("RED")
        elif g2 > g1:
            print("BLUE")
        elif s1 + b1 > s2 + b2:
            print("RED")
        elif s2 + b2 > s1 + b1:
            print("BLUE")
        elif s1 > s2:
            print("RED")
        elif s2 > s1:
            print("BLUE")
        else:
            print("TIE")


main()
