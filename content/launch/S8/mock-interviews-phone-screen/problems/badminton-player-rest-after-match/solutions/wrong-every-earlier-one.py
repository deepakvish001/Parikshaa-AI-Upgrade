import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    fee = [int(x) for x in data[1:n + 1]]
    rest = [int(x) for x in data[n + 1:]]
    last = []
    for i in range(n):
        before = 0
        for j in range(i):
            if j + rest[j] < i and last[j] > before:
                before = last[j]
        last.append(before + fee[i])
    print(max(last))


main()
