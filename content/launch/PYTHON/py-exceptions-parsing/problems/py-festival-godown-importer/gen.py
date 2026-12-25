import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind = A[1], A[2]
out = []
items = ["diya", "rang", "mala", "dhol"]
def row(k, item, qty):
    if k == "csv":
        return f"{item},{qty}"
    return f"item={item};qty={qty}" if rng.randint(1, 4) > 1 else f" qty = {qty} ; item = {item}"
def broken(k):
    if k == "csv":
        return rng.choice(["diya", "diya,1,2", ",4", "rang,two", "mala,", "", "mala,-99", "dhol, +3 "])
    return rng.choice(["item=diya", "item=diya;qty", "item=diya;qty=1;", "item=diya;item=rang", "item=diya;qty=1;x=2", "Item=diya;qty=1", "item=;qty=1", "item=rang;qty=x", "", "item=a=b;qty=1", "item=mala;qty=-99", "qty=1;qty=2;item=x", "qty=z;oops"])
if kind == "stress":
    count = (m - 2) // 2
    out.append("[csv first]")
    out.extend(f"g{i},{rng.randint(1, 9)}" for i in range(count))
    out.append("[end]")
    s = 0
    while len(out) + 3 <= m:
        s += 1
        out.extend([f"[csv s{s}]", f"g{rng.randrange(count)},{'1' if s % 3 else '-100000'}", "[end]"])
else:
    s = 0
    while len(out) + 2 <= m:
        s += 1
        k = rng.choice(["csv", "kv"])
        size = min(rng.randint(0, 5 if kind != "long" else 3000), m - len(out) - 2)
        out.append(f"[{k} s{s}]")
        for _ in range(size):
            pick = rng.randint(1, 100)
            limit = {"clean": 0, "long": 0, "drain": 0, "bad": 45}.get(kind, 14)
            if pick <= limit:
                out.append(broken(k))
            elif kind == "drain":
                out.append(row(k, rng.choice(items[:2]), rng.choice([3, -2, -3, 1, -1])))
            else:
                qty = rng.randint(-4, 9) if kind != "clean" else rng.randint(1, 9)
                out.append(row(k, rng.choice(items), qty))
        out.append("[end]")
print(len(out))
print("\n".join(out))
