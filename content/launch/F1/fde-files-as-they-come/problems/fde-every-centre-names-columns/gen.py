import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
ALL = {
    "member": ["Member No.", "code", "Mem. ID", "member code"],
    "name": ["Member Name", "farmer", "NAME OF FARMER"],
    "litres": ["Qty (L)", "Milk Ltr", "quantity"],
    "fat": ["Fat %", "FAT percent", "avg fat"],
    "days": ["No. of days", "Days present"],
    "amount": ["Amt.", "To pay (Rs)", "net_amount"],
}
extra = ["Fat kg", "Remarks", "Litres last month", "Sign", "", " - ", "Name of village", "Member since", "S.No.", "code 2"]


def typed(name):
    words = "".join(ch if ch.isalnum() else " " for ch in name).split()
    r = rng.random()
    if r < 0.25:
        return name
    out = rng.choice(["_", " ", "-", "  ", ". ", "/"]).join(words)
    out = rng.choice([str.upper, str.lower, str.title, str])(out)
    return rng.choice(["", "", " ", "*"]) + out + rng.choice(["", "", " ", ".", " :"])


print(t)
for _ in range(t):
    fields = rng.sample(list(ALL), rng.randint(1, len(ALL)))
    names = {f: rng.sample(ALL[f], rng.randint(0 if kind != "good" else 1, len(ALL[f]))) for f in fields}
    header = [typed(rng.choice([f] + names[f])) for f in fields]
    if kind == "missing" or (kind == "mix" and rng.random() < 0.2):
        header.pop(rng.randrange(len(header)))
    if kind == "twice" or (kind == "mix" and rng.random() < 0.2):
        f = rng.choice(fields)
        header.append(typed(rng.choice([f] + names[f])))
    known = {" ".join("".join(ch if ch.isalnum() else " " for ch in x.lower()).split()) for f in fields for x in [f] + names[f]}
    header += rng.sample(extra, rng.randint(0, 4) if header else 1)
    rng.shuffle(header)
    rows = [[rng.choice(["", "104", "6.5", "Asha", "Jos\u00e9", "0", "1,250"]) for _ in header] for _ in range(rng.randint(0, n))]
    print(json.dumps({"names": names, "header": header, "rows": rows}))
