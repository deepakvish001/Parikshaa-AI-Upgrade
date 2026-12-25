import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = []
    label = []
    for i in range(n):
        p, c = data[1 + 2 * i], data[2 + 2 * i]
        found = set()
        for j in range(i):
            if rows[j][0] == p or rows[j][1] == c:
                found.add(label[j])
        if found:
            for j in range(i):
                if label[j] in found:
                    label[j] = i
        rows.append((p, c))
        label.append(i)
    total = {}
    for x in label:
        total[x] = total.get(x, 0) + 1
    print(len(total), max(total.values()))


main()
