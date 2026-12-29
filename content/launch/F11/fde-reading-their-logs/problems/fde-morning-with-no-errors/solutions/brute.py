import json


def text(n):
    return "%02d:%02d:%02d" % (n // 3600, n // 60 % 60, n % 60)


def number(s):
    return int(s[0:2]) * 3600 + int(s[3:5]) * 60 + int(s[6:8])


def watch(case):
    lines = set(case["stamps"])
    now, end = number(case["opens"]), number(case["closes"])
    since, out = 0, []
    while now < end:
        now += 1
        since += 1
        if now == end or text(now) in lines:
            if since > case["quiet"]:
                out.append({"from": text(now - since), "to": text(now), "seconds": since})
            since = 0
    return out


for _ in range(int(input())):
    print(json.dumps(watch(json.loads(input())), sort_keys=True))
