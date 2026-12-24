import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    a, b, lead, sign = 0, len(v) - 1, 0, 1
    while a <= b:
        if v[a] >= v[b]:
            lead += sign * v[a]
            a += 1
        else:
            lead += sign * v[b]
            b -= 1
        sign = -sign
    print(lead)


main()
