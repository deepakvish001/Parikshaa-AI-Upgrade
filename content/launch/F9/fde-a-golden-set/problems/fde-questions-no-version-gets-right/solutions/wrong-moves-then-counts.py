import json


def score_runs(runs, out_after, back_after):
    hard, row, table = set(), {}, []
    for run in runs:
        counts = {"core": [0, 0], "hard": [0, 0]}
        for q, passed in run.items():
            row[q] = row.get(q, 0) + 1 if passed == (q in hard) else 0
            if row[q] == (back_after if q in hard else out_after):
                hard ^= {q}
                row[q] = 0
            counts["hard" if q in hard else "core"][1] += 1
            counts["hard" if q in hard else "core"][0] += passed
        table.append(counts)
    return {"runs": table, "hard": sorted(hard)}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(score_runs(case["runs"], case["out_after"], case["back_after"]), sort_keys=True))
