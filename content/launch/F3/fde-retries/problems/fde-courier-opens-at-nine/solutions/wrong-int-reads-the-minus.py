import json
from datetime import datetime, timezone


def wait_seconds(headers, now):
    def moment(text):
        when = datetime.strptime(text, "%a, %d %b %Y %H:%M:%S GMT")
        return int(when.replace(tzinfo=timezone.utc).timestamp())

    text = headers.get("retry-after", "").strip()
    try:
        return int(text)
    except ValueError:
        pass
    try:
        until = moment(text)
    except ValueError:
        return None
    theirs = headers.get("date")
    here = now if theirs is None else moment(theirs)
    return max(0, until - here)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(wait_seconds(case["headers"], case["now"])))


main()
