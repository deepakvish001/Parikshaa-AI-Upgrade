import sys


def common_values(lists):
    # Each list is sorted and may repeat values. Return the values present in all of them.
    result = []
    if any(len(row) == 0 for row in lists):
        return result
    k = len(lists)
    pos = [0] * k
    target, agree, i = lists[0][0], 0, 0
    while True:
        row, p = lists[i], pos[i]
        while p < len(row) and row[p] < target:
            p += 1
        pos[i] = p
        if p == len(row):
            return result
        value = row[p]  # viz: look
        if value == target:
            agree += 1
        else:
            target, agree = value, 1
        if agree == k:
            result.append(target)  # viz: found
            pos = [q + 1 for q in pos]
            agree = 0
            if any(pos[j] == len(lists[j]) for j in range(k)):
                return result
            target = lists[0][pos[0]]
        i = (i + 1) % k


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    lists = []
    for _ in range(data[0]):
        m = data[at]
        lists.append(data[at + 1:at + 1 + m])
        at += 1 + m
    result = common_values(lists)
    print(len(result))
    if result:
        print(*result)


main()
