import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    duty = data[1].split()
    for row in data[2:2 + q]:
        p = row.split()
        if p[0] == "F" or p[0] == "K":
            k = int(p[1]) % n
            if p[0] == "K":
                k = (n - k) % n
            duty = duty[k:] + duty[:k]
        elif p[0] == "V":
            duty = duty[::-1]
        elif p[0] == "X":
            i, j = int(p[1]) - 1, int(p[2]) - 1
            duty = [duty[j] if t == i else duty[i] if t == j else v for t, v in enumerate(duty)]
        else:
            print(duty[0])
    print(" ".join(duty))


main()
