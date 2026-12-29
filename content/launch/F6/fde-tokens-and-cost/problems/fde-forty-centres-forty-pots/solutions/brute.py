import calendar
import json
import time


def clock(at):
    return calendar.timegm(time.strptime(at, "%Y-%m-%dT%H:%M:%SZ"))


def month(s):
    return time.gmtime(s + 19800)[:2]


def money(case, diary, centre, now):
    total = case["limits"].get(centre, 0)
    ran = {}
    for e in diary:
        if e[0] == "top_up" and e[1] == centre and month(e[2]) == month(now):
            total += e[3]
        if e[0] == "start" and e[2] == centre and month(e[3]) == month(now):
            ran[e[1]] = (e[3], e[4])
    ended = {}
    for e in diary:
        if e[0] == "finish":
            ended.setdefault(e[1], e[2])
    for call, (since, worst) in ran.items():
        if call in ended:
            total -= ended[call]
        elif now < since + case["hold"]:
            total -= worst
    return total


def run(case):
    diary, first, out = [], {}, []
    for e in case["events"]:
        if e[0] == "start":
            _, call, centre, at, worst = e
            if call not in first:
                now = clock(at)
                first[call] = worst <= money(case, diary, centre, now)
                if first[call]:
                    diary.append(("start", call, centre, now, worst))
            out.append(first[call])
        elif e[0] == "finish":
            if first.get(e[1]):
                diary.append(tuple(e))
        elif e[0] == "top_up":
            diary.append(("top_up", e[1], clock(e[2]), e[3]))
        else:
            out.append(money(case, diary, e[1], clock(e[2])))
    return out


for _ in range(int(input())):
    print(json.dumps(run(json.loads(input()))))
