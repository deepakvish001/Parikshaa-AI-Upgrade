import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    code = [int(x) for x in data[1:]]
    for i in range(n):
        best, ways = -1, 0
        for j in range(i):
            glow = code[i] ^ code[j]
            if glow > best:
                best, ways = glow, 1
            elif glow == best:
                ways += 1
        print(best, ways)


main()
