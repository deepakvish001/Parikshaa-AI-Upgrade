import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    total = 0
    for l in range(len(a)):
        for r in range(l, len(a)):
            table = a[l:r + 1]
            i = 0
            while i + 1 < len(table):
                if table[i] % 2 == table[i + 1] % 2:
                    del table[i:i + 2]
                    i = 0
                else:
                    i += 1
            total += len(table)
    print(total)


main()
