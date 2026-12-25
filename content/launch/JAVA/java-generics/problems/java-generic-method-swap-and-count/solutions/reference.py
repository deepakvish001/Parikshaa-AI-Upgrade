import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    lists = {"1": data[2:2 + n], "2": data[2 + n:2 + 2 * n]}
    at = 2 + 2 * n
    for _ in range(q):
        if data[at] == "swap":
            row = lists[data[at + 1]]
            i, j = int(data[at + 2]) - 1, int(data[at + 3]) - 1
            row[i], row[j] = row[j], row[i]
            at += 4
        else:
            print(lists[data[at + 1]].count(data[at + 2]))
            at += 3
    print(*lists["1"])
    print(*lists["2"])


main()
