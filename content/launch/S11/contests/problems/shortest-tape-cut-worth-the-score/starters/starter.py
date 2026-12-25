def build(words, values):
    child = [{}]
    own = [0]
    depth = [0]
    for word, value in zip(words, values):
        node = 0
        for ch in word:
            nxt = child[node].get(ch)
            if nxt is None:
                nxt = len(child)
                child[node][ch] = nxt
                child.append({})
                own.append(0)
                depth.append(depth[node] + 1)
            node = nxt
        own[node] += value
    fail = [0] * len(child)
    total = own[:]
    order = [0]
    for node in order:
        for ch, nxt in child[node].items():
            order.append(nxt)
            if node:
                f = fail[node]
                while f and ch not in child[f]:
                    f = fail[f]
                fail[nxt] = child[f].get(ch, 0)
            total[nxt] += total[fail[nxt]]
    return child, fail, depth, total


def step(child, fail, node, ch):
    while node and ch not in child[node]:
        node = fail[node]
    return child[node].get(ch, 0)


def shortest_cut(words, values, need, tape):
    # Return (length, start) with a 1-based start, or None.
    # TODO: your code here
    return None


def main():
    # read the input, solve, print
    pass


main()
