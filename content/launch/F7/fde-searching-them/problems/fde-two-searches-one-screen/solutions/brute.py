import json


def answer(case):
    points = {}
    for e in case["engines"]:
        if e["rows"] is None:
            continue
        best = {}
        for part, number in e["rows"]:
            c = part[:part.index("#")]
            if c not in best:
                best[c] = number
            elif e["better"] == "high":
                best[c] = max(best[c], number)
            else:
                best[c] = min(best[c], number)
        for c in best:
            place = 1
            for d in best:
                ahead = best[d] > best[c] if e["better"] == "high" else best[d] < best[c]
                if ahead or best[d] == best[c] and d < c:
                    place += 1
            points.setdefault(c, []).append(1000000 // (60 + place))
    order = sorted(points)
    order.sort(key=lambda c: sum(points[c]), reverse=True)
    return {"hits": [[c, sum(points[c])] for c in order[:case["k"]]], "down": [e["name"] for e in case["engines"] if e["rows"] is None]}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
