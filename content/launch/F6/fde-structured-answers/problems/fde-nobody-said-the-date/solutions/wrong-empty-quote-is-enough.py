import json


NOT_SAID = {"", "unknown", "n/a", "not given"}


def plain(text):
    return " ".join(text.lower().split())


def keep_what_was_said(message, answer, required):
    said = plain(message)
    request = {name: None for name in required}
    for name, got in answer.items():
        value, quote = got["value"], plain(got["quote"] or "")
        if isinstance(value, str) and plain(value) in NOT_SAID:
            value = None
        request[name] = value if got["quote"] is not None and quote in said else None
    return {"request": request, "ask": [name for name in required if request[name] is None]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(keep_what_was_said(case["message"], case["answer"], case["required"]), sort_keys=True))


main()
