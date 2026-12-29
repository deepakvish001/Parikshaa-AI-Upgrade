import json


def score_runs(runs, out_after, back_after):
    hard, row = set(), {}
    table = []
    for run in runs:
        counts = {"core": [0, 0], "hard": [0, 0]}
        for q, passed in run.items():
            counts["hard" if q in hard else "core"][1] += 1
            counts["hard" if q in hard else "core"][0] += passed
            if passed != (q in hard):
                row[q] = 0
                continue
            row[q] = row.get(q, 0) + 1
            if q in hard and row[q] == back_after:
                hard.remove(q)
                row[q] = 0
            elif q not in hard and row[q] == out_after:
                hard.add(q)
                row[q] = 0
        for q in row:
            if q not in run:
                row[q] = 0
        table.append(counts)
    return {"runs": table, "hard": sorted(hard)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(score_runs(case["runs"], case["out_after"], case["back_after"]), sort_keys=True))


main()
