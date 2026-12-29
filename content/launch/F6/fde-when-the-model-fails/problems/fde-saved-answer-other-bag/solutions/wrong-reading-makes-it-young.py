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
    question = " ".join(msg["question"].lower().split())
    key = json.dumps([question, msg["lang"], msg["prompt"], msg["model"], msg["facts"]], sort_keys=True)
    saved = store.get(key)
    age = msg["at"] - saved["at"] if saved else None
    if saved and age <= fresh:
        store.put(key, {"at": msg["at"], "text": saved["text"]})
        return {"from": "saved", "text": saved["text"]}
    text = ask_model(msg)
    if text is not None:
        store.put(key, {"at": msg["at"], "text": text})
        return {"from": "model", "text": text}
    if saved and age <= stale:
        return {"from": "old", "text": saved["text"]}
    return {"from": "nobody", "text": None}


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
