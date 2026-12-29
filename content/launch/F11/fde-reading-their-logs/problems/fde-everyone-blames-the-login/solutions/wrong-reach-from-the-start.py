import json


def seconds_of(stamp):
    h, m, s = stamp.split(":")
    return int(h) * 3600 + int(m) * 60 + int(s)


def first_cause(calls, usual, lines, reach):
    daily = {tuple(pair) for pair in usual}
    rows = [r for r in lines if (r["service"], r["text"]) not in daily]
    if not rows:
        return None
    places = {}
    for i, r in enumerate(rows):
        places.setdefault((r["service"], r["text"]), []).append(i)
    loudest = max(places, key=lambda k: len(places[k]))

    times = [seconds_of(r["at"]) for r in rows]
    begin = places[loudest][0]
    seen, todo = {begin}, [begin]
    while todo:
        i = todo.pop()
        near = {rows[i]["service"], *calls.get(rows[i]["service"], [])}
        for j, r in enumerate(rows):
            if j not in seen and r["service"] in near and 0 <= times[i] - times[j] and times[begin] - times[j] <= reach:
                seen.add(j)
                todo.append(j)
    first = rows[min(seen)]
    return {
        "loudest": {"service": loudest[0], "text": loudest[1], "lines": len(places[loudest])},
        "first": {"at": first["at"], "service": first["service"], "text": first["text"]},
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(first_cause(case["calls"], case["usual"], case["lines"], case["reach"]), sort_keys=True))


main()
