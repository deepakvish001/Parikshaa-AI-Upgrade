import sys


def meeting_minutes(n, nxt, queries):
    # nxt[i] is the tower after i (nxt[0] is unused). queries holds (a, b, w).
    up = [nxt]
    for _ in range(16):
        prev = up[-1]
        up.append([prev[x] for x in prev])
    state = [0] * (n + 1)
    tail = [0] * (n + 1)
    loop = [0] * (n + 1)
    pos = [0] * (n + 1)
    entry = [0] * (n + 1)
    size = [0]
    for start in range(1, n + 1):
        path = []
        x = start
        while not state[x]:
            state[x] = 1
            path.append(x)
            x = nxt[x]
        if state[x] == 1:
            ring = path[path.index(x):]
            del path[len(path) - len(ring):]
            for i, v in enumerate(ring):
                loop[v] = len(size)
                pos[v] = i
                entry[v] = v
                state[v] = 2
            size.append(len(ring))
        for v in reversed(path):
            y = nxt[v]
            tail[v] = tail[y] + 1
            loop[v] = loop[y]
            entry[v] = entry[y]
            state[v] = 2

    def jump(x, k):
        if k > tail[x]:
            k = tail[x] + (k - tail[x]) % size[loop[x]]
        level = 0
        while k:
            if k & 1:
                x = up[level][x]
            k >>= 1
            level += 1
        return x

    far = 1 << 17
    answers = []
    for a, b, w in queries:
        first = -1
        if loop[a] == loop[b]:
            if tail[b]:
                if tail[a] >= tail[b] and jump(a, tail[a] - tail[b]) == b:
                    first = tail[a] - tail[b]
            else:
                first = tail[a] + (pos[b] - pos[entry[a]]) % size[loop[a]]
        if first < 0 or first > w:
            first = -1
            x = jump(a, w)
            y = b
            if loop[x] == loop[y] and jump(x, n) == jump(y, n):
                t = w
                if x != y:
                    for level in range(15, -1, -1):
                        row = up[level]
                        if row[x] != row[y]:
                            x = row[x]
                            y = row[y]
                            t += 1 << level
                    t += 1
                first = t
        answers.append(first)  # viz: ask
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    nxt = [0] + d[2:2 + n]
    at = 2 + n
    queries = [(d[i], d[i + 1], d[i + 2]) for i in range(at, at + 3 * q, 3)]
    print("\n".join(map(str, meeting_minutes(n, nxt, queries))))


main()
