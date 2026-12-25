import sys


P = 10**9 + 7


def bells(words, c, d):
    if d == 0:
        yield c
        return
    for x in words[c]:
        yield from bells(words, ord(x) - 65, d - 1)


def main():
    data = sys.stdin.read().split()
    m, s, q = int(data[0]), int(data[1]), int(data[2])
    words = data[3:3 + s]
    rows = data[3 + s:3 + s + s * m]
    gates = [rows[k * m:(k + 1) * m] for k in range(s)]
    rest = data[3 + s + s * m:]
    queries = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(q)]
    wanted = set(length for length, v in queries)
    last = max(wanted)
    now = [1] + [0] * (m - 1)
    seen = {}
    step = 0
    for k in bells(words, 0, 60):
        nxt = [0] * m
        for i in range(m):
            if now[i]:
                for j in range(m):
                    if gates[k][i][j] == "1":
                        nxt[j] = (nxt[j] + now[i]) % P
        now = nxt
        step += 1
        if step in wanted:
            seen[step] = now
        if step == last:
            break
    for length, v in queries:
        print(seen[length][v - 1])


main()
