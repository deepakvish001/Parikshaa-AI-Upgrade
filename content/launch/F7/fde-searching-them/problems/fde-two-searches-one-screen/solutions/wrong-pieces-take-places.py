import json


def join(engines, k):
    points, down = {}, []
    for e in engines:
        if e["rows"] is None:
            down.append(e["name"])
            continue
        sign = -1 if e["better"] == "high" else 1
        seen = set()
        for p, (_, circular) in enumerate(sorted((sign * number, part.split("#")[0]) for part, number in e["rows"]), 1):
            if circular in seen:
                continue
            seen.add(circular)
            points[circular] = points.get(circular, 0) + 1000000 // (60 + p)
    hits = sorted(points.items(), key=lambda h: (-h[1], h[0]))
    return {"hits": [list(h) for h in hits[:k]], "down": down}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(join(case["engines"], case["k"]), sort_keys=True))


main()
