import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every case the checker decides by itself whether an order exists: the readings never go
# down, and q[i] >= i for every place i (1-based), because i different tickets have a biggest
# one of at least i. These 2 conditions are also enough. If they fail, the output must be -1.
# Otherwise any order is accepted: exactly n integers that use every ticket 1..n once and whose
# running maximum is exactly q. Tokens may be split over lines in any way.


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:
        reject(f"cannot read the files: {e}")
    t = int(data[0])
    pos = 1
    g = 0
    for c in range(1, t + 1):
        n = int(data[pos])
        q = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        exists = all(q[i] >= q[i - 1] for i in range(1, n)) and all(q[i] >= i + 1 for i in range(n))
        if g >= len(got):
            reject(f"case {c}: the output ended early")
        if got[g] == "-1":
            if exists:
                reject(f"case {c}: printed -1, but an order of draws exists")
            g += 1
            continue
        if not exists:
            reject(f"case {c}: no order gives these readings, the answer is -1")
        if g + n > len(got):
            reject(f"case {c}: expected {n} ticket numbers, the output ended early")
        used = [False] * (n + 1)
        best = 0
        for i, tok in enumerate(got[g:g + n]):
            try:
                v = int(tok)
            except ValueError:
                reject(f"case {c}: {tok[:20]!r} is not an integer")
            if not 1 <= v <= n:
                reject(f"case {c}: the ticket {v} is outside 1..{n}")
            if used[v]:
                reject(f"case {c}: the ticket {v} is drawn twice")
            used[v] = True
            best = max(best, v)
            if best != q[i]:
                reject(f"case {c}: after draw {i + 1} the board would show {best}, not {q[i]}")
        g += n
    if g != len(got):
        reject("extra output after the last case")
    sys.exit(0)


main()
