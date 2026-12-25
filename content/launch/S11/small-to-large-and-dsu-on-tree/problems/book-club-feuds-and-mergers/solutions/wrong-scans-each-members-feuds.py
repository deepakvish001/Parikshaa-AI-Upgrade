import sys


def answer_events(n, t, a, b):
    # event i is (t[i], a[i], b[i]). Return one character, Y or N, for each event.
    parent = list(range(n + 1))
    enemies = [set() for _ in range(n + 1)]
    mine = [[] for _ in range(n + 1)]
    weight = [0] * (n + 1)
    out = []

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for kind, first, second in zip(t, a, b):
        x, y = root(first), root(second)
        if kind == 1:
            if x == y:
                out.append("N")
                continue
            mine[x].append(second)
            mine[y].append(first)
            weight[x] += 1
            weight[y] += 1
            out.append("Y")
        elif x == y:
            out.append("Y")
        else:
            if len(mine[x]) < len(mine[y]):
                low, high = x, y
            else:
                low, high = y, x
            if any(root(v) == high for v in mine[low]):
                out.append("N")
                continue
            if weight[x] < weight[y]:
                x, y = y, x
            parent[y] = x  # viz: merge
            weight[x] += weight[y]
            mine[x].extend(mine[y])
            mine[y] = []
            out.append("Y")
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(x) for x in data[2:]]
    print(answer_events(n, nums[0::3], nums[1::3], nums[2::3]))


main()
