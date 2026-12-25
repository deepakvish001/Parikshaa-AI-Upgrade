import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    h, out = data[1:], []
    for t in range(1, len(h) + 1):
        k = (t + 2) // 3
        out.append(sorted(h[:t], reverse=True)[k - 1])
    print(*out)


main()
