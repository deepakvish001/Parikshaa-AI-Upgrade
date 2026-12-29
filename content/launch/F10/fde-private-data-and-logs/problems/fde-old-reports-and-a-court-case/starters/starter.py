import json
from datetime import date, timedelta


def night_clean(today, keep, records, holds):
    # TODO: what goes tonight, what is held, what to ask about
    return {"delete": [], "held": {}, "ask": []}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = night_clean(c["today"], c["keep"], c["records"], c["holds"])
        print(json.dumps({
            "delete": sorted(out["delete"]),
            "held": {i: sorted(set(names)) for i, names in out["held"].items()},
            "ask": sorted(out["ask"]),
        }, sort_keys=True))


main()
