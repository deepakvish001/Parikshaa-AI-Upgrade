import json
import math


def nearest(question, rows, k):
    q = question["vec"]
    q_len = math.sqrt(sum(x * x for x in q))
    hits, redo = [], []
    for r in rows:
        v = r["vec"]
        if r["model"] != question["model"] or v is None or not any(v):
            redo.append(r["id"])
            continue
        if q_len:
            dot = sum(x * y for x, y in zip(q, v))
            hits.append([r["id"], round(dot / (q_len * math.sqrt(sum(x * x for x in v))), 4), dot])
    hits = [h[:2] for h in sorted(hits, key=lambda h: (-h[2], h[0]))]
    return {"hits": hits[:k], "redo": redo}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = nearest(case["question"], case["rows"], case["k"])
        got["hits"] = [[i, c + 0.0] for i, c in got["hits"]]  # -0.0 is printed as 0.0
        print(json.dumps(got, sort_keys=True))


main()
