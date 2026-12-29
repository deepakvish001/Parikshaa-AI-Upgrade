import json


def choose(calls, places, least):
    groups = {}
    for c in calls:
        groups.setdefault(c["kind"], []).append((c["at"], c["id"]))
    got = {kind: min(least, len(g)) for kind, g in groups.items()}
    for _ in range(places - sum(got.values())):
        open_kinds = [k for k in groups if got[k] < len(groups[k])]
        if not open_kinds:
            break
        best = min(open_kinds, key=lambda k: (-len(groups[k]) / max(got[k], 0.5), k))
        got[best] += 1
    chosen = {}
    for kind, g in groups.items():
        g.sort()
        c, p = len(g), got[kind]
        chosen[kind] = [g[(2 * i + 1) * c // (2 * p)][1] for i in range(p)]
    return chosen


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(choose(case["calls"], case["places"], case["least"]), sort_keys=True))


main()
