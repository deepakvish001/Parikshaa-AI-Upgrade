import sys


class Lines:
    # The suffix automaton of all lines, built from the shortest lines to the longest.
    def __init__(self):
        self.nxt = [{}]
        self.link = [-1]
        self.length = [0]

    def copy(self, p, q, x):
        nxt, link = self.nxt, self.link
        clone = len(nxt)
        nxt.append(dict(nxt[q]))
        link.append(link[q])
        self.length.append(self.length[p] + 1)
        link[q] = clone
        while p != -1 and nxt[p].get(x) == q:
            nxt[p][x] = clone
            p = link[p]
        return clone

    def extend(self, last, x):
        # The state whose longest string is the line of state last plus the letter x.
        nxt, link, length = self.nxt, self.link, self.length
        if x in nxt[last]:
            q = nxt[last][x]
            return q if length[q] == length[last] + 1 else self.copy(last, q, x)
        cur = len(nxt)
        nxt.append({})
        link.append(0)
        length.append(length[last] + 1)
        p = last
        while p != -1 and x not in nxt[p]:
            nxt[p][x] = cur
            p = link[p]
        if p != -1:
            q = nxt[p][x]
            link[cur] = q if length[q] == length[p] + 1 else self.copy(p, q, x)
        return cur


class Places:
    # A sorted set of numbers below size: blocks of 512 bits and one number that marks the used blocks.
    def __init__(self, size):
        self.block = [0] * ((size >> 9) + 1)
        self.used = 0

    def add(self, x):
        self.block[x >> 9] |= 1 << (x & 511)
        self.used |= 1 << (x >> 9)

    def drop(self, x):
        self.block[x >> 9] ^= 1 << (x & 511)
        if not self.block[x >> 9]:
            self.used ^= 1 << (x >> 9)

    def before(self, x):
        b = x >> 9
        bits = self.block[b] & ((1 << (x & 511)) - 1)
        if not bits:
            blocks = self.used & ((1 << b) - 1)
            if not blocks:
                return -1
            b = blocks.bit_length() - 1
            bits = self.block[b]
        return (b << 9) + bits.bit_length() - 1

    def after(self, x):
        b = x >> 9
        bits = self.block[b] >> (x & 511) >> 1
        if bits:
            return x + (bits & -bits).bit_length()
        blocks = self.used >> b >> 1
        if not blocks:
            return -1
        b += (blocks & -blocks).bit_length()
        bits = self.block[b]
        return (b << 9) + (bits & -bits).bit_length() - 1


def line_varieties(n, parent, types):
    # parent[v] for v = 2..n, types[v] for v = 1..n. Return the counts of the atoms 1..n.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    lines = Lines()
    state = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for v in order:  # layer by layer
        state[v] = lines.extend(state[parent[v]], types[v])
        depth[v] = depth[parent[v]] + 1
        order.extend(kids[v])
    link, length = lines.link, lines.length
    size = len(link)
    by_length = sorted(range(size), key=length.__getitem__)[1:]
    weight = [1] * size
    for x in reversed(by_length):
        weight[link[x]] += weight[x]
    place = [0] * size  # preorder of the link tree
    free = [1] * size
    low = [0] * size
    for x in by_length:
        p = link[x]
        place[x] = free[p]
        free[p] += weight[x]
        free[x] = place[x] + 1
        low[place[x]] = length[p]
    table = [low]  # range minimum over low
    width = 1
    while 2 * width <= size:
        table.append(list(map(min, table[-1], table[-1][width:])))
        width *= 2

    def common(a, b):
        # The longest common ending of the lines at the places a < b.
        k = (b - a).bit_length() - 1
        row = table[k]
        return min(row[a + 1], row[b + 1 - (1 << k)])

    places = Places(size)
    total = [0] * (n + 1)
    stack = [1]
    while stack:
        v = stack.pop()
        if v < 0:
            places.drop(place[state[-v]])
            continue
        x = place[state[v]]
        a, b = places.before(x), places.after(x)
        old = max(common(a, x) if a >= 0 else 0, common(x, b) if b >= 0 else 0)
        total[v] = total[parent[v]] + depth[v] - old  # viz: atom
        places.add(x)
        stack.append(-v)
        stack.extend(kids[v])
    return total[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    print(*line_varieties(n, parent, " " + data[n]))


main()
