import sys


def seen_stamps(s, words):
    # Return a list: for each word, the number of its circles that are left.
    nxt = [{}]
    own = [-1]
    for k, word in enumerate(words):
        v = 0
        for c in word:
            u = nxt[v].get(c)
            if u is None:
                u = len(nxt)
                nxt[v][c] = u
                nxt.append({})
                own.append(-1)
            v = u
        own[v] = k
    fail = [0] * len(nxt)
    queue = list(nxt[0].values())
    for v in queue:
        for c, u in nxt[v].items():
            f = fail[v]
            while f and c not in nxt[f]:
                f = fail[f]
            fail[u] = nxt[f].get(c, 0)
            queue.append(u)
        if own[v] < 0:
            own[v] = own[fail[v]]
    found = []
    state = 0
    for c in s:
        while state and c not in nxt[state]:
            state = fail[state]
        state = nxt[state].get(c, 0)
        found.append(own[state])
        v = state
        drawn = 0
        while v:
            drawn += 1
            v = fail[v]
    size = [len(word) for word in words]
    result = [0] * len(words)
    left = len(s)
    for i in range(len(s) - 1, -1, -1):
        k = found[i]  # viz: look
        if k >= 0 and i - size[k] + 1 < left:
            left = i - size[k] + 1
            result[k] += 1
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[1])
    print(*seen_stamps(data[0], data[2:2 + n]))


main()
