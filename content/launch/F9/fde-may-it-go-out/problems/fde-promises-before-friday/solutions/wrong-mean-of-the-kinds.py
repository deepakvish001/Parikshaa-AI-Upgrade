import json


def may_it_go(results, gates):
    named = {g["kind"] for g in gates}
    total = {"of": 0, "old": 0, "new": 0}
    for row in results.values():
        for key in total:
            total[key] += row[key]
    failed = []
    for g in gates:
        if g["kind"] == "all":
            big = 1
            for row in results.values():
                big *= row["of"] or 1
            some = [r for r in results.values() if r["of"]]
            look = [("all", {"of": big * len(some), "old": sum(r["old"] * big // r["of"] for r in some), "new": sum(r["new"] * big // r["of"] for r in some)})]
        elif g["kind"] == "each":
            look = [(k, results[k]) for k in sorted(results) if k not in named]
        else:
            look = [(g["kind"], results.get(g["kind"], {"of": 0}))]
        for kind, row in look:
            if row["of"] == 0:
                failed.append([kind, "missing"])
                continue
            if "floor" in g and row["new"] * 100 < g["floor"] * row["of"]:
                failed.append([kind, "floor"])
            if "drop" in g and (row["old"] - row["new"]) * 100 > g["drop"] * row["of"]:
                failed.append([kind, "drop"])
    return {"go": not failed, "failed": failed}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(may_it_go(case["results"], case["gates"]), sort_keys=True))


main()
