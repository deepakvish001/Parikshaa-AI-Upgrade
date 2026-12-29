import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
tags, words = ["div", "p", "li"], ["hot", "big", "new"]
rows, nodes, tops = [], {}, []

def count(n):
    return 1 + sum(count(k) for k in n["kids"])

def twin(n):
    return {"kind": n["kind"], "kids": [twin(k) for k in n["kids"]]}

def swap(n, old, fresh):
    for i, k in enumerate(n["kids"]):
        if k is old:
            n["kids"][i] = twin(fresh)
            return n, i
        hit = swap(k, old, fresh)
        if hit:
            return hit
    return None

def fits():
    return all(count(t) <= 60 for t in tops)

def make(k, parent):
    key = "n" + str(len(nodes) + 1)
    node = {"kind": k, "kids": []}
    if parent != "-":
        nodes[parent]["kids"].append(node)
        if not fits():
            nodes[parent]["kids"].pop()
            return
    else:
        tops.append(node)
    nodes[key] = node
    row = f"{k} {key} {parent}"
    if k == "element":
        picked = rng.sample(words, rng.choice([0, 1, 1, 2]))
        row += f" {rng.choice(tags)} {','.join(picked) or '-'}"
    if k == "text":
        row += " " + rng.choice(["a", "b"])
    rows.append(row)

def spots():
    return [i for i, n in nodes.items() if n["kind"] == "element" or (n["kind"] == "frame" and not n["kids"])]

make("element", "-")
while len(rows) < q - 1:
    x = rng.random()
    ids = list(nodes)
    if x < (0.3 if kind != "swap" else 0.2) or len(ids) < 5:
        parent = "-" if rng.random() < 0.12 else rng.choice(spots())
        if kind == "deep" and parent != "-":
            parent = spots()[-1]
        make(rng.choice(["element", "element", "element", "text", "frame"]), parent)
    elif x < 0.4:
        rows.append(f"render {rng.choice(ids)}")
    elif x < 0.52:
        rows.append(f"select {rng.choice(ids[:3] + ids)} {rng.choice(tags + ['*'])} {rng.choice(words + ['*'])}")
    elif x < 0.66:
        rows.append(f"mark {rng.choice(ids[:3] + ids)} {rng.choice(tags + ['*'])} {rng.choice(words + ['*'])} {rng.choice(words + ['m' + str(rng.randint(1, 9))])}")
    else:
        at, old, fresh = rng.choice(ids[:4]), rng.choice(ids), rng.choice(ids)
        hit = swap(nodes[at], nodes[old], nodes[fresh])
        if hit and not fits():
            hit[0]["kids"][hit[1]] = nodes[old]
            continue
        if hit:
            tops.append(nodes[old])
        rows.append(f"replace {at} {old} {fresh}")
rows.append("render n1")
print(len(rows))
print("\n".join(rows))
