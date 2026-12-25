import sys


def main():
    data = sys.stdin.read().split()
    n, k, K, q = map(int, data[:4])
    words = data[4:4 + k]
    at = 4 + k
    m = int(data[at])
    at += 1
    one = {chr(97 + i): [[0] * n for _ in range(n)] for i in range(k)}
    for _ in range(m):
        one[data[at]][int(data[at + 1]) - 1][int(data[at + 2]) - 1] += 1
        at += 3
    lengths = [int(x) for x in data[at:at + q]]
    longest = max(lengths)

    def step(ways, table):
        return [sum(ways[u] * table[u][v] for u in range(n)) % 999983 for v in range(n)]

    if longest <= 100000:
        song = [chr(97 + i) for i in range(k)]
        for _ in range(K):
            song = ["".join(song[ord(c) - 97] for c in words[i])[:longest] for i in range(k)]
        for length in lengths:
            ways = [1] + [0] * (n - 1)
            for c in song[0][:length]:
                ways = step(ways, one[c])
            print(ways[n - 1])
        return

    seen = {}

    def whole(c, t):
        # (length, route table) of the whole level t song of letter c
        if t == 0:
            return 1, one[c]
        if (c, t) not in seen:
            size = 0
            table = [[int(i == j) for j in range(n)] for i in range(n)]
            for d in words[ord(c) - 97]:
                more, other = whole(d, t - 1)
                size += more
                table = [step(line, other) for line in table]
            seen[c, t] = size, table
        return seen[c, t]

    def prefix(c, t, length, ways):
        size, table = whole(c, t)
        if size <= length:
            return step(ways, table), length - size
        for d in words[ord(c) - 97]:
            if length:
                ways, length = prefix(d, t - 1, length, ways)
        return ways, length

    for length in lengths:
        print(prefix("a", K, length, [1] + [0] * (n - 1))[0][n - 1])


main()
