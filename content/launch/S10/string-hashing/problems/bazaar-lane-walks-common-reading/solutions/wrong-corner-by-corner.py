import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    letters = data[2]
    parent = [0, 0] + [int(x) for x in data[3:n + 2]]
    at = n + 2

    def walk(a, b):
        up = [a]
        while parent[up[-1]]:
            up.append(parent[up[-1]])
        on_up = {v: i for i, v in enumerate(up)}
        down = [b]
        while down[-1] not in on_up:
            down.append(parent[down[-1]])
        top = down.pop()
        path = up[:on_up[top] + 1] + down[::-1]
        return [letters[v - 1] for v in path]

    for _ in range(q):
        a, b, c, d = (int(x) for x in data[at:at + 4])
        at += 4
        first, second = walk(a, b), walk(c, d)
        m = 0
        while m < len(first) and m < len(second) and first[m] == second[m]:
            m += 1
        print(m)


main()
