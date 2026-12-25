import sys


def find(up, v):
    while up[v] != v:
        up[v] = up[up[v]]
        v = up[v]
    return v


def greeting_counts(n, hostel, a, b):
    # hostel[i] is the hostel of student i + 1. Return the total after each introduction.
    up = list(range(n))
    size = [1] * n
    tally = [{h: 1} for h in hostel]
    pairs = 0
    result = []
    for j in range(len(a)):
        x, y = find(up, a[j] - 1), find(up, b[j] - 1)
        if x != y:
            if len(tally[x]) < len(tally[y]):
                x, y = y, x
            big = tally[x]
            same = 0
            for h, people in tally[y].items():
                have = big.get(h, 0)
                same += have * people
                big[h] = have + people
            pairs += size[x] * size[y] - same
            size[x] += size[y]
            up[y] = x
        result.append(2 * pairs)  # viz: meet
    return result


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    hostel = [int(x) for x in data[2:2 + n]]
    a = [int(x) for x in data[2 + n::2]]
    b = [int(x) for x in data[3 + n::2]]
    for total in greeting_counts(n, hostel, a, b):
        print(total)


main()
