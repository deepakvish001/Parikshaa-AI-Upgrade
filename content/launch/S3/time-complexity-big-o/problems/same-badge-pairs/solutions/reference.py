import sys

MAXB = 10**6
out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    f = [0] * (MAXB + 1)           # f[v] = how many visitors wear badge v
    top = 0
    for i in range(n):
        x = int(data[1 + i])
        f[x] += 1
        c = f[x]                   # viz: count
        if x > top:
            top = x
    pairs = 0
    for v in range(1, top + 1):
        c = f[v]
        if c >= 2:
            pairs += c * (c - 1) // 2   # viz: add
    out.append(pairs)              # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
