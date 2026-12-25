import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    lists = []
    at = 2
    for _ in range(n):
        t = data[at]
        lists.append(set(data[at + 1:at + 1 + t]))
        at += t + 1
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            total += len(lists[i] & lists[j])
    print(total)


main()
