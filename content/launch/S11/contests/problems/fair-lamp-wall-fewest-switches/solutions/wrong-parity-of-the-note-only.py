import sys


def fewest_switches(r, c, row, col, want):
    # Return the smallest number of switches to press, or -1.
    parent = list(range(r + c))
    flip = [0] * (r + c)
    size = [1] * (r + c)
    ones = [0] * (r + c)

    def find(x):
        path = []
        while parent[x] != x:
            path.append(x)
            x = parent[x]
        total = 0
        for node in reversed(path):
            total ^= flip[node]
            flip[node] = total
            parent[node] = x
        return x

    for i in range(len(row)):
        a, b = row[i] - 1, r + col[i] - 1
        x, y = find(a), find(b)
        diff = flip[a] ^ flip[b] ^ want[i]  # viz: note
        if x == y:
            if diff:
                return -1
            continue
        if size[x] < size[y]:
            x, y = y, x
        parent[y] = x
        flip[y] = want[i]
        ones[x] += size[y] - ones[y] if want[i] else ones[y]
        size[x] += size[y]
    return sum(min(ones[v], size[v] - ones[v]) for v in range(r + c) if parent[v] == v)


def main():
    data = sys.stdin.read().split()
    r, c, k = int(data[0]), int(data[1]), int(data[2])
    row = [int(v) for v in data[3 : 3 + 3 * k : 3]]
    col = [int(v) for v in data[4 : 3 + 3 * k : 3]]
    want = [int(v) for v in data[5 : 3 + 3 * k : 3]]
    print(fewest_switches(r, c, row, col, want))


main()
