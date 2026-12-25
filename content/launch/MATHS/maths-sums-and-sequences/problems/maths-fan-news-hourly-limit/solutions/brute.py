import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, known, k = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        hours = 0
        while known < n:
            known += min(known, k)
            hours += 1
        print(hours)


main()
