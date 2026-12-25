import sys


def count_in_song(a, b, words):
    # parts are 1..len(a)-1; a[0] and b[0] are unused.
    mod = 10**9 + 7
    kids, own = [{}], [0]
    for word in words:
        u = 0
        for ch in word:
            c = ord(ch) - 97
            if c not in kids[u]:
                kids[u][c] = len(kids)
                kids.append({})
                own.append(0)
            u = kids[u][c]
        own[u] += 1
    size = len(kids)
    go = [[0] * 26 for _ in range(size)]
    fail = [0] * size
    order = [0]
    for u in order:
        if u:
            go[u] = go[fail[u]][:]
            own[u] += own[fail[u]]
        for c, v in kids[u].items():
            fail[v] = go[fail[u]][c] if u else 0
            go[u][c] = v
            order.append(v)
    ends, counts = [None], [None]
    for i in range(1, len(a)):
        if a[i] == 0:
            end = [go[x][b[i]] for x in range(size)]  # viz: letter
            found = [min(own[y], 1) for y in end]
        else:
            first, second = ends[a[i]], ends[b[i]]
            end = [second[y] for y in first]  # viz: join
            later = counts[b[i]]
            found = [(n + later[y]) % mod for n, y in zip(counts[a[i]], first)]
        ends.append(end)
        counts.append(found)
    return counts[-1][0] % mod


def main():
    data = sys.stdin.read().split()
    s, m = int(data[0]), int(data[1])
    a, b = [0], [0]
    for i in range(s):
        x, y = data[2 + 2 * i], data[3 + 2 * i]
        a.append(int(x))
        b.append(ord(y) - 97 if x == "0" else int(y))
    print(count_in_song(a, b, data[2 + 2 * s:]))


main()
