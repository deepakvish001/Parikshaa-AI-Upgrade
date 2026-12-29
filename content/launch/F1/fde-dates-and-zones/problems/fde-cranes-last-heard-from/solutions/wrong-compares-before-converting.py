import json
from datetime import datetime, timedelta

FIRST, END = 1420070400, 2082758400  # 2015-01-01 and 2036-01-01 in seconds


def last_heard(messages):
    latest = {}
    for message in messages:
        machine, ts = message["machine"], message["ts"]
        latest.setdefault(machine, None)
        if ts is None or not str(ts).isdigit():
            continue
        value = int(ts)
        if FIRST <= value < END:
            seconds = value
        elif FIRST <= value // 1000 < END:
            seconds = value // 1000
        else:
            continue
        if latest[machine] is None or value > latest[machine]:
            latest[machine] = value
    latest = {m: v // 1000 if v is not None and v >= END else v for m, v in latest.items()}
    start = datetime(1970, 1, 1)
    answer = {}
    for machine, seconds in latest.items():
        answer[machine] = None if seconds is None else (start + timedelta(seconds=seconds)).isoformat() + "Z"
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(last_heard(case["messages"]), sort_keys=True))


main()
