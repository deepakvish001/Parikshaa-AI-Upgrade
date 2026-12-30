q = int(input())
shards, shard_bits, seq_bits = [int(x) for x in input().split()]
S, M = 2 ** seq_bits, 2 ** shard_bits


def number(slip):
    return (slip[0] * M + slip[1]) * S + slip[2]


slips = []
for _ in range(q - 1):
    kind, *w = input().split()
    if kind == "slip":
        time, shard = int(w[0]), int(w[1]) % shards
        seq = sum(1 for s in slips if s[0] == time and s[1] == shard)
        if seq == S:
            print("full")
        else:
            slips.append((time, shard, seq))
            print(number(slips[-1]))
    elif kind == "read":
        n = int(w[0])
        print(n // S // M, n // S % M, n % S)
    else:
        shard, start, end, count = [int(x) for x in w[:4]]
        fits = [s for s in slips if s[1] == shard and start <= s[0] <= end]
        if w[4] != "-":
            fits = [s for s in fits if number(s) > int(w[4])]
        fits = sorted(fits)[:count]
        print(*([number(s) for s in fits] or ["none"]), "rows", len(fits))
