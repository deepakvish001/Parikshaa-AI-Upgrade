import json


def who_lost(rows):
    kinds = {}
    for r in rows:
        k = kinds.setdefault(r["kind"], [0, 0, 0])
        k[0] += 1
        k[1] += r["old_ok"]
        k[2] += r["new_ok"] and r["old_ok"]
    old = sum(k[1] for k in kinds.values())
    new = sum(r["new_ok"] for r in rows)
    worse = [[name, a - b, of] for name, (of, a, b) in kinds.items() if a > b]
    worse.sort(key=lambda w: (-w[1] / w[2], w[0]))
    overall = "better" if new > old else "worse" if new < old else "same"
    return {"of": len(rows), "old": old, "new": new, "overall": overall, "worse_kinds": worse}


def main():
    for _ in range(int(input())):
        print(json.dumps(who_lost(json.loads(input())), sort_keys=True))


main()
