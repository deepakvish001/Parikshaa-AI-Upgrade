import sys


MOD = 1000000007


def times(x, y):
    size = len(x)
    out = [[0] * size for _ in range(size)]
    for i in range(size):
        row = out[i]
        for k, v in enumerate(x[i]):
            if v:
                yk = y[k]
                for j in range(size):
                    row[j] = (row[j] + v * yk[j]) % MOD
    return out


def main():
    data = sys.stdin.read().split()
    n, m, s, t, steps = [int(x) for x in data[:5]]
    ends = []
    for i in range(m):
        a, b = int(data[5 + 2 * i]), int(data[6 + 2 * i])
        ends.append((a, b))
        ends.append((b, a))
    if steps == 0:
        print(int(s == t))
        return
    size = len(ends)
    move = [[1 if p[1] == q[0] and q[1] != p[0] else 0 for q in ends] for p in ends]
    vec = [1 if e[1] == t else 0 for e in ends]
    power = steps - 1
    while power:
        if power & 1:
            vec = [sum(a * b for a, b in zip(row, vec)) % MOD for row in move]
        power >>= 1
        if power:
            move = times(move, move)
    print(sum(vec[i] for i in range(size) if ends[i][0] == s) % MOD)


main()
