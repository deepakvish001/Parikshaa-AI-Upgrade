import json


def number(month):
    return int(month[:4]) * 12 + int(month[5:]) - 1


def name(run):
    return "%04d-%02d %s" % (run[0] // 12, run[0] % 12 + 1, run[1])


def slow(c):
    changed = {(number(m), table) for table, months in c["loaded"].items() for m in months}
    raw, end = set(changed), number(c["last"])
    start = min(m for m, _ in raw)
    needs = {}
    size = -1
    while size != len(changed):
        size = len(changed)
        for m in range(start, end + 1):
            for job in c["jobs"]:
                inputs = {(m - r["ago"], r["table"]) for r in job["reads"]}
                if inputs & changed:
                    changed.add((m, job["makes"]))
                    needs[(m, job["makes"])] = inputs
    left, waves = changed - raw, []
    while True:
        wave = {run for run in left if not needs[run] & left}
        if not wave:
            break
        waves.append(sorted(name(r) for r in wave))
        left -= wave
    return {"waves": waves, "stuck": sorted(name(r) for r in left)}


for _ in range(int(input())):
    print(json.dumps(slow(json.loads(input())), sort_keys=True))
