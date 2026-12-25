import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    entries = [int(x) for x in data[2:]]
    out = []
    number = 1
    while len(out) < k:
        if number not in entries:
            out.append(number)
        number += 1
    print(*out)


main()
