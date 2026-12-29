import json


def verdict(right, of, total, floor):
    left = total - of
    worst = right * 100 >= floor * total
    best = (right + left) * 100 >= floor * total
    return "passes" if worst else "cannot say" if best else "fails"


def judge(right, of, need, floor):
    total = max(need, of)
    now = verdict(right, of, total, floor)
    if now != "cannot say":
        return [now, 0]
    more = 1
    while True:
        if verdict(right + more, of + more, total, floor) != now or verdict(right, of + more, total, floor) != now:
            return [now, more]
        more += 1


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps({k: judge(r, n, c["need"], c["floor"]) for k, (r, n) in c["kinds"].items()}, sort_keys=True))
