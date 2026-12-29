import json
from datetime import datetime, timedelta

START = datetime(1970, 1, 1)


def times(ts):
    if ts is None or not str(ts).isdigit():
        return []
    found = []
    for unit in (1000000, 1000):
        micro = int(str(ts)) * unit
        if micro < 3 * 10**15:
            when = START + timedelta(microseconds=micro)
            if 2015 <= when.year <= 2035:
                found.append(when)
    return found


for _ in range(int(input())):
    messages = json.loads(input())["messages"]
    answer = {}
    for name in {m["machine"] for m in messages}:
        seen = sorted(w for m in messages if m["machine"] == name for w in times(m["ts"]))
        answer[name] = seen[-1].strftime("%Y-%m-%dT%H:%M:%SZ") if seen else None
    print(json.dumps(answer, sort_keys=True))
