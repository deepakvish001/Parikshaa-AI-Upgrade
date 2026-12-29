import json


def add_months(month, n):
    k = int(month[:4]) * 12 + int(month[5:]) - 1 + n
    return "%04d-%02d" % (k // 12, k % 12 + 1)


def plan(jobs, loaded, last):
    readers = {}
    for job in jobs:
        for read in job["reads"]:
            readers.setdefault(read["table"], []).append((job["makes"], read["ago"]))
    made = {job["makes"] for job in jobs}

    waits, feeds = {}, {}
    todo = [(month, table) for table, months in loaded.items() for month in months]
    while todo:
        month, table = todo.pop()
        for job, ago in readers.get(table, []):
            run = (add_months(month, ago), job)
            if run[0] > last:
                continue
            if run not in waits:
                waits[run] = 1 if any(j == job for j, _ in readers.get(job, [])) else 0
                todo.append(run)
            if table in made:
                waits[run] += 1
                feeds.setdefault((month, table), []).append(run)

    waves = []
    wave = [run for run, count in waits.items() if count == 0]
    while wave:
        waves.append(wave)
        after = []
        for run in wave:
            for reader in feeds.get(run, []):
                waits[reader] -= 1
                if waits[reader] == 0:
                    after.append(reader)
        wave = after
    stuck = [run for run, count in waits.items() if count > 0]
    return waves, stuck


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        waves, stuck = plan(case["jobs"], case["loaded"], case["last"])
        show = lambda runs: sorted(month + " " + job for month, job in runs)
        print(json.dumps({"waves": [show(w) for w in waves], "stuck": show(stuck)}, sort_keys=True))


main()
