import json


def spoil(value):
    """What the program under test does to an answer after reading it."""
    if isinstance(value, dict):
        for inner in value.values():
            spoil(inner)
        value["seen"] = True
    if isinstance(value, list):
        for inner in value:
            spoil(inner)
        value.append("seen")


class Tape:
    def __init__(self, entries, ignore):
        self.ignore = set(ignore)
        self.answers = [json.dumps(e["answer"]) for e in entries]
        self.played = [False] * len(entries)
        self.waiting, self.last = {}, {}
        for i, e in enumerate(entries):
            self.waiting.setdefault(self.mark(e["request"]), []).append(i)

    def clean(self, value):
        if isinstance(value, dict):
            return {k: self.clean(v) for k, v in value.items() if k not in self.ignore}
        if isinstance(value, list):
            return [self.clean(v) for v in value]
        return value

    def mark(self, request):
        parts = [request["method"], request["path"], self.clean(request["query"]), self.clean(request["body"])]
        def plain(v):
            if isinstance(v, dict):
                return tuple(sorted((k, plain(x)) for k, x in v.items()))
            return ("list",) + tuple(plain(x) for x in v) if isinstance(v, list) else (1, int(v)) if isinstance(v, int) else (2, v or "", v is None)
        return plain(parts)

    def send(self, request):
        key = self.mark(request)
        if self.waiting.get(key):
            i = self.waiting[key].pop(0)
            self.played[i] = True
            self.last[key] = i
        elif key in self.last and request["method"] == "GET":
            i = self.last[key]
        else:
            return {"status": 0, "why": "not on the tape"}
        return json.loads(self.answers[i])

    def unused(self):
        return [i for i, done in enumerate(self.played) if not done]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        tape, answers = Tape(case["tape"], case["ignore"]), []
        for request in case["calls"]:
            answer = tape.send(request)
            answers.append(json.loads(json.dumps(answer)))
            spoil(answer)
        print(json.dumps({"answers": answers, "unused": tape.unused()}, sort_keys=True))


main()
