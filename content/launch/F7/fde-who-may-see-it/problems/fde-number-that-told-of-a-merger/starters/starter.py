import sys
import json


class Engine:
    """The firm's search for one question. It knows all files and nothing about rights."""

    def __init__(self, files):
        self.files, self.calls = {f["id"]: f for f in files}, 0

    def ranked(self):
        return sorted(self.files.values(), key=lambda f: (-f["score"], f["id"]))

    def batch(self, start):
        self.calls += 1
        if self.calls > 2000:
            sys.exit("more than 2000 batches: does your loop end?")
        if start < 0:
            sys.exit("a batch cannot start before place 0")
        return [{"id": f["id"], "score": f["score"], "readers": list(f["readers"])} for f in self.ranked()[start:start + 10]]

    def total(self):
        return len(self.files)


def page(engine, person, size, after, cap):
    # TODO: what may a page tell this person?
    return {"hits": [], "count": 0, "next": None}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        engine, pages, after = Engine(c["files"]), [], None
        for turn in range(len(c["between"]) + 1):
            person = {"name": c["person"]["name"], "groups": list(c["person"]["groups"])}
            made = page(engine, person, c["size"], after, c["cap"])
            pages.append(json.loads(json.dumps(made)))
            after = made["next"]
            if after is None or turn == len(c["between"]):
                break
            for change in c["between"][turn]:
                if change["readers"] is None:
                    engine.files.pop(change["id"], None)
                elif change["id"] in engine.files:
                    engine.files[change["id"]]["readers"] = change["readers"]
        print(json.dumps(pages, sort_keys=True))


main()
