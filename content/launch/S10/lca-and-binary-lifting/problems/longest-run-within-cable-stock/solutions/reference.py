import sys


def longest_run(n, parent, length, budget, request):
    # parent[i], length[i] describe the line above pole i (i = 2..n). Return (size, start).
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[parent[i]] += size[i]
    place = [0] * (n + 1)
    free = [1] * (n + 1)
    node_at = [1] * n
    above = [0] * n
    far = [0] * (n + 1)
    for i in range(2, n + 1):
        p = parent[i]
        far[i] = far[p] + length[i]
        place[i] = free[p]
        free[p] += size[i]
        free[i] = place[i] + 1
        node_at[place[i]] = i
        above[place[i]] = place[p]
    low = [above]
    for k in range(1, n.bit_length()):
        half = 1 << (k - 1)
        low.append(list(map(min, low[-1][:-half], low[-1][half:])))

    def distance(x, y):
        if x == y:
            return 0
        if x > y:
            x, y = y, x
        k = (y - x).bit_length() - 1
        top = node_at[min(low[k][x + 1], low[k][y - (1 << k) + 1])]
        return far[node_at[x]] + far[node_at[y]] - 2 * far[top]

    tree = [0] * (n + 1)

    def mark(x, delta):
        i = x + 1
        while i <= n:
            tree[i] += delta
            i += i & -i

    def before(x):
        total = 0
        while x:
            total += tree[x]
            x &= x - 1
        return total

    def nth(k):
        pos = 0
        bit = 1 << n.bit_length()
        while bit:
            if pos + bit <= n and tree[pos + bit] < k:
                pos += bit
                k -= tree[pos]
            bit >>= 1
        return pos

    def extra(x, others):
        if not others:
            return 0
        r = before(x)
        left = nth(r if r else others)
        right = nth(r + 1 if r < others else 1)
        return distance(left, x) + distance(x, right) - distance(left, right)

    copies = [0] * n
    present = 0
    circle = 0
    best, start, first = 0, 0, 0
    for last, pole in enumerate(request):
        x = place[pole]
        if copies[x] == 0:
            circle += extra(x, present)
            mark(x, 1)
            present += 1
        copies[x] += 1
        while circle > 2 * budget:
            y = place[request[first]]
            first += 1
            copies[y] -= 1
            if copies[y] == 0:
                mark(y, -1)
                present -= 1
                circle -= extra(y, present)
        if last - first + 1 > best:  # viz: window
            best, start = last - first + 1, first + 1
    return best, start


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget = data[0], data[1], data[2]
    parent = [0, 0] + data[3:n + 2]
    length = [0, 0] + data[n + 2:2 * n + 1]
    request = data[-m:]
    print(*longest_run(n, parent, length, budget, request))


main()
