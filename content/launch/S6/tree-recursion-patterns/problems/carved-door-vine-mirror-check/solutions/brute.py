import sys


def read_tree(data, pos):
    # returns the values and child numbers of one tree; -1 means no child
    m = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + m]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m:
                if a[at] != -1:
                    side[i] = len(val)
                    val.append(a[at])
                    left.append(-1)
                    right.append(-1)
                at += 1
        i += 1
    return val, left, right, pos + 1 + m


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    name = [""] * len(val)
    for i in range(len(val)):
        if left[i] != -1:
            name[left[i]] = name[i] + "L"
        if right[i] != -1:
            name[right[i]] = name[i] + "R"
    seen = {(name[i], val[i]) for i in range(len(val))}
    flipped = {(p.translate(str.maketrans("LR", "RL")), v) for p, v in seen}
    print(1 if seen == flipped else 0)


sys.setrecursionlimit(30000)
main()
