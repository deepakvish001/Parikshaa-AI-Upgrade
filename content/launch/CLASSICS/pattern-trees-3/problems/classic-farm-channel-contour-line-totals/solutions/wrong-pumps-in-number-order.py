import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    crates = [0] + [int(x) for x in data[1::3]]
    left = [0] + [int(x) for x in data[2::3]]
    right = [0] + [int(x) for x in data[3::3]]
    line = [0] * (n + 1)
    total = {}
    for i in range(1, n + 1):
        total[line[i]] = total.get(line[i], 0) + crates[i]
        if left[i]:
            line[left[i]] = line[i] + 1
        if right[i]:
            line[right[i]] = line[i]
    print(len(total))
    print(*[total[d] for d in sorted(total)])


main()
