import sys


def main():
    data = sys.stdin.read().split()
    w = [int(x) for x in data[1:]]
    n = len(w)

    def rest(i):
        if i == n:
            return 1
        total = 0
        for j in range(i + 2, n + 1):
            if len(set(w[i:j])) < j - i:
                break
            total += rest(j)
        return total

    print(rest(0) % 1000000007)


main()
