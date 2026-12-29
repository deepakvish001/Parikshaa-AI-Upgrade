import json
import re
from datetime import datetime, timedelta

ZERO = datetime(1970, 1, 1)
INDIA = timedelta(hours=5, minutes=30)


def one_timeline(logs, start, end):
    def millis(moment):
        return (moment - ZERO) // timedelta(milliseconds=1)

    entries = []
    for text in logs["gateway"]:
        row = json.loads(text)
        entries.append([row["ts"], "gateway", row["msg"], 0])
    above = None
    for text in logs["risk"]:
        m = re.match(r"([0-9]{2}-[0-9]{2}-[0-9]{4} [0-9]{2}:[0-9]{2}:[0-9]{2},[0-9]{3}) (.*)", text)
        if m:
            moment = datetime.strptime(m.group(1), "%d-%m-%Y %H:%M:%S,%f")
            if start <= moment.isoformat(" ")[:19] < end:
                above = [millis(moment - INDIA), "risk", m.group(2), 0]
                entries.append(above)
        elif above is not None:
            above[3] += 1
    for text in logs["link"]:
        stamp, said = text.split(" ", 1)
        entries.append([millis(datetime.strptime(stamp, "%Y-%m-%dT%H:%M:%SZ")), "link", said, 0])

    low, high = (millis(datetime.strptime(s, "%Y-%m-%d %H:%M:%S") - INDIA) for s in (start, end))
    out = []
    for ms, source, said, more in sorted(entries, key=lambda e: e[0]):
        if low <= ms < high:
            at = (ZERO + timedelta(milliseconds=ms) + INDIA).isoformat(" ", "milliseconds")
            out.append({"at": at, "from": source, "text": said, "more": more})
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(one_timeline(case["logs"], case["start"], case["end"]), sort_keys=True))


main()
