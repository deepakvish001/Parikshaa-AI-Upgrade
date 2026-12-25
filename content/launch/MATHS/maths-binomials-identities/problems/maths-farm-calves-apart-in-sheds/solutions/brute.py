import sys


def main():
    n, k, d = map(int, sys.stdin.read().split())
    sheds = []

    def place(i):
        if len(sheds) > k:
            return 0
        if i > n:
            return 1 if len(sheds) == k else 0
        total = 0
        for shed in sheds:
            if all(i - other >= d for other in shed):
                shed.append(i)
                total += place(i + 1)
                shed.pop()
        sheds.append([i])
        total += place(i + 1)
        sheds.pop()
        return total

    print(place(1) % 1000000007 if k <= n else 0)


main()
