import sys


def main():
    line = sys.stdin.read().split()[0]
    n = len(line)
    if n == 1:
        print(0)
        return
    print(sum(line[i] == line[i - 1] for i in range(n)) // 2)


main()
