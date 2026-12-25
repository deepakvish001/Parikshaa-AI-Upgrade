import sys


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    rule = data[2:2 + m]
    s = data[2 + m]
    count, first = 0, 0
    for start in range(len(s) - m + 1):
        slips = 0
        for i in range(m):
            if s[start + i] not in rule[i]:
                slips += 1
                if slips > k:
                    break
        if slips <= k:
            count += 1
            if first == 0:
                first = start + 1
    print(count, first)


main()
