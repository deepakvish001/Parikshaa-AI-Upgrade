q = int(input())
servers, life = map(int, input().split())
stocks = {}
common = []  # (seed, packets, version) or (seed,) for a delete
met = []  # (server, seed, version)
stored = []  # (server, seed, time, packets, version)
asked = {}


def top(server, seed):
    return max([v for s, x, v in met if s == server and x == seed], default=0)


def in_common(seed):
    rows = [r for r in common if r[0] == seed]
    return rows[-1][1:] if rows else ()


for _ in range(q - 1):
    w = input().split()
    now = int(w[1])
    if w[0] == "stock":
        stocks.setdefault(w[2], []).append(int(w[3]))
    elif w[0] == "read":
        name, server, seed = w[2:]
        mine = [r for r in stored if r[0] == server and r[1] == seed]
        if mine and now - mine[-1][2] < life and mine[-1][4] == top(server, seed):
            print(name, mine[-1][3], f"v{mine[-1][4]}")
            continue
        found = in_common(seed)
        if found:
            met.append((server, seed, found[1]))
            if found[1] == top(server, seed):
                stored.append((server, seed, now) + found)
                print(name, found[0], f"v{found[1]}")
                continue
        asked[name] = (server, seed, stocks[seed][-1], len(stocks[seed]))
        print(name, "asks database")
    elif w[0] == "answer":
        if w[2] in asked:
            server, seed, packets, version = asked[w[2]]
            met += [(server, seed, r[1]) for r in [in_common(seed)] if r]
            met.append((server, seed, version))
            if version == top(server, seed):
                common.append((seed, packets, version))
                stored.append((server, seed, now, packets, version))
            print(w[2], packets, f"v{version}")
    else:
        server, seed = w[2], w[3]
        found = in_common(seed)
        met += [(server, seed, int(w[4]))] + [(server, seed, r[1]) for r in [found] if r]
        if found and found[1] < top(server, seed):
            common.append((seed,))
