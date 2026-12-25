import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        total = {}
        for _ in range(n):
            key = (int(data[at]), data[at + 1], data[at + 2])
            total[key] = total.get(key, 0) + int(data[at + 3])
            at += 4
        print(len(total))
        for key in sorted(total):
            print(key[0], key[1], key[2], total[key])


main()
