import json


def add_months(month, n):
    k = int(month[:4]) * 12 + int(month[5:]) - 1 + n
    return "%04d-%02d" % (k // 12, k % 12 + 1)


def plan(jobs, loaded, last):
    # TODO: find the runs that must be done again, and put them into waves
    return [], []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        waves, stuck = plan(case["jobs"], case["loaded"], case["last"])
        show = lambda runs: sorted(month + " " + job for month, job in runs)
        print(json.dumps({"waves": [show(w) for w in waves], "stuck": show(stuck)}, sort_keys=True))


main()
