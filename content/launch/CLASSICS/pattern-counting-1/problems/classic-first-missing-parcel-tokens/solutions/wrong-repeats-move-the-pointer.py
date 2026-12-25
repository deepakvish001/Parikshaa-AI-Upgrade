import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    out = []
    number = 1
    for v in sorted(int(x) for x in data[2:]):
        if v <= 0:
            continue
        while number < v and len(out) < k:
            out.append(number)
            number += 1
        number += 1
    while len(out) < k:
        out.append(number)
        number += 1
    print(*out)


main()
