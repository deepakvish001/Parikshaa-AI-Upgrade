import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pairs = list(zip(map(int, data[2::2]), map(int, data[3::2])))
    traps = [r for r in range(1, n + 1) if any(v == r for u, v in pairs) and not any(u == r for u, v in pairs)]
    print(len(traps))
    if traps:
        print(*traps)


main()
