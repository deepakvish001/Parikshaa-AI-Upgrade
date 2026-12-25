import sys


def main():
    top = sys.stdin.read().split()[0]
    total = 0
    for x in range(int(top) + 1):
        total += int("".join(sorted(str(x).zfill(len(top)), reverse=True)))
    print(total % 1000000007)


main()
