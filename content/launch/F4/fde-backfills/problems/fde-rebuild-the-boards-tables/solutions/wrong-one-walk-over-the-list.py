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
    changed = set(todo)
    first = min(month for month, _ in todo)
    for job in jobs:
        month = first
        while month <= last:
            run = (month, job["makes"])
            for read in job["reads"]:
                source = (add_months(month, -read["ago"]), read["table"])
                if source in changed:
                    changed.add(run)
                    waits.setdefault(run, 0)
                    if source[1] in made:
                        waits[run] += 1
                        feeds.setdefault(source, []).append(run)
            month = add_months(month, 1)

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
