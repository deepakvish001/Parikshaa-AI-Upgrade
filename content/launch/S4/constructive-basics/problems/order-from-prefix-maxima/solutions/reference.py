import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for c in range(t):
        n = int(data[pos])
        q = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        bad = False
        for i in range(1, n):
            if q[i] < q[i - 1]:  # the biggest ticket so far can never go down
                out.append("-1")                                 # viz: drop
                bad = True
                break
        if bad:
            continue
        is_rec = [False] * (n + 2)   # is_rec[v]: v is a new biggest ticket somewhere
        is_rec[q[0]] = True
        for i in range(1, n):
            if q[i] > q[i - 1]:
                is_rec[q[i]] = True
        p = []
        v = 1   # the smallest ticket that is not a record and not used yet
        for i in range(n):
            if i == 0 or q[i] > q[i - 1]:
                p.append(q[i])   # a jump on the board: this ticket is forced  # viz: record
                continue
            while v <= n and is_rec[v]:
                v += 1
            if v >= q[i]:  # no free ticket is smaller than the board
                out.append("-1")                                 # viz: stuck
                p = None
                break
            p.append(v)                                          # viz: fill
            v += 1
        if p is not None:
            out.append(" ".join(map(str, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
