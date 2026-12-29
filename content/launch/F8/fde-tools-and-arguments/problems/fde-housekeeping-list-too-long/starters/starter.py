import sys
import json


def size(value):
    """How many characters the value has as JSON."""
    return len(json.dumps(value, ensure_ascii=False))


def fit_rows(rows, start, limit):
    # TODO: as many whole rows as fit, and where to go on
    return {"rows": rows[start:], "total": len(rows), "next": None}


def main():
    for _ in range(int(input())):
        text = input()
        case = json.loads(text)
        reply = fit_rows(case["rows"], case["start"], case["limit"])
        if case["rows"] != json.loads(text)["rows"]:
            sys.exit("the rows that were given to you have changed")
        print(json.dumps(reply, sort_keys=True))


main()
