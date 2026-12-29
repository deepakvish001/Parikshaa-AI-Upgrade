import sys
import json


class Store:
    """A key-value store, like the one the airline runs."""

    def __init__(self):
        self.rows = {}

    def get(self, key):
        if not isinstance(key, str):
            sys.exit("the key must be a text")
        return self.rows.get(key)

    def put(self, key, value):
        if not isinstance(key, str):
            sys.exit("the key must be a text")
        self.rows[key] = value


def answer(msg, store, ask_model, fresh, stale):
    # TODO: which parts of msg belong into the key?
    text = ask_model(msg)
    return {"from": "model" if text else "nobody", "text": text}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        store, calls, replies = Store(), [], []

        def ask_model(msg):
            calls.append(msg["id"])
            return None if msg["id"] in down else "answer %d" % len(calls)

        down = {m["id"] for m in case["msgs"] if m.pop("down", False)}
        for m in case["msgs"]:
            replies.append(answer(m, store, ask_model, case["fresh"], case["stale"]))
        print(json.dumps({"calls": len(calls), "replies": replies}, sort_keys=True))


main()
