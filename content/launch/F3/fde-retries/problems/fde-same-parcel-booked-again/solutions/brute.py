import json


def number(value):
    return 1 if value is None else value


def same(a, b):
    if a["shop"] != b["shop"] or number(a.get("parcel")) != number(b.get("parcel")) or number(a.get("round")) != number(b.get("round")):
        return False
    x, y = ([c for c in str(r["order"]) if c != " "] for r in (a, b))
    return len(x) == len(y) and all(p == q or p.lower() == q.lower() for p, q in zip(x, y))


for _ in range(int(input())):
    booked, answers = [], []
    for request in json.loads(input()):
        for i, old in enumerate(booked):
            if same(request, old):
                answers.append(i + 1)
                break
        else:
            booked.append(request)
            answers.append(len(booked))
    print(json.dumps(answers))
