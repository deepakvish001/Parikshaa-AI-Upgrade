import sys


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
    child, fail, depth, total = build(words, values)
    back, bfail, bdepth, btotal = build([w[::-1] for w in words], values)
    n = len(tape)
    ahead = [0] * n
    node = 0
    for i in range(n - 1, -1, -1):
        node = step(back, bfail, node, tape[i])
        ahead[i] = node
    up = [bfail]
    for _ in range(16):
        last = up[-1]
        up.append([last[x] for x in last])
    up.reverse()
    best = None
    worth = 0
    left = 0
    state = 0
    for right in range(n):
        state = step(child, fail, state, tape[right])
        worth += total[state]  # viz: add
        while True:
            node = ahead[left]
            size = right - left + 1
            if bdepth[node] > size:
                for jump in up:
                    if bdepth[jump[node]] > size:
                        node = jump[node]
                node = bfail[node]
            if worth - btotal[node] < need:
                break
            worth -= btotal[node]  # viz: cut
            left += 1
            if depth[state] > size - 1:
                state = fail[state]
        if worth >= need and (best is None or size < best[0]):
            best = (size, left + 1)
    return best


def main():
    data = sys.stdin.read().split()
    m, need = int(data[0]), int(data[1])
    words = data[2:2 + 2 * m:2]
    values = [int(x) for x in data[3:3 + 2 * m:2]]
    best = shortest_cut(words, values, need, data[2 + 2 * m])
    if best is None:
        print(-1)
    else:
        print(*best)


main()
