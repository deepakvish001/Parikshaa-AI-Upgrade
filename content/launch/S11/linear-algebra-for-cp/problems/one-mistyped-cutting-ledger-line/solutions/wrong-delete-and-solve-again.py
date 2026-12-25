import sys


def suspect_lines(n, p, ledger):
    m = len(ledger)

    def works(lines):
        kept = [list(line_) for line_ in lines]
        done = 0
        for col in range(n):
            pick = next((r for r in range(done, len(kept)) if kept[r][col]), -1)
            if pick < 0:
                continue
            kept[done], kept[pick] = kept[pick], kept[done]
            inv = pow(kept[done][col], p - 2, p)
            for r in range(done + 1, len(kept)):
                f = kept[r][col] * inv % p
                if f:
                    kept[r] = [(a - f * b) % p for a, b in zip(kept[r], kept[done])]
            done += 1
        return not any(row[n] for row in kept[done:])

    return [i + 1 for i in range(m) if works(ledger[:i] + ledger[i + 1:])]
    rows = [list(line_) + [1 if j == i else 0 for j in range(m)] for i, line_ in enumerate(ledger)]
    rank = 0
    for col in range(n):
        pivot = next((r for r in range(rank, m) if rows[r][col]), -1)
        if pivot < 0:
            continue
        rows[rank], rows[pivot] = rows[pivot], rows[rank]
        inv = pow(rows[rank][col], p - 2, p)
        top = rows[rank]
        for r in range(rank + 1, m):
            f = rows[r][col] * inv % p  # viz: clear
            if f:
                rows[r] = [(a - f * b) % p for a, b in zip(rows[r], top)]
        rank += 1
    zero = rows[rank:]
    bad = next((row for row in zero if row[n]), None)
    if bad is None:
        return list(range(1, m + 1))
    out = []
    for i in range(n + 1, n + 1 + m):
        if bad[i] and all(row[n] * bad[i] % p == bad[n] * row[i] % p for row in zero):
            out.append(i - n)  # viz: suspect
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, n, p = data[0], data[1], data[2]
    ledger = [data[3 + i * (n + 1):3 + (i + 1) * (n + 1)] for i in range(m)]
    answer = suspect_lines(n, p, ledger)
    print(len(answer), *answer)


main()
