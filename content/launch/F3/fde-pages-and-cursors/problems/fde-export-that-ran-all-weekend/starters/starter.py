import sys
import json


class OldServer:
    """The museum's old server: it can hand out a cursor twice."""

    def __init__(self, pages):
        self.pages, self.calls = {page["at"]: page for page in pages}, 0

    def page(self, cursor):
        self.calls += 1
        if self.calls > 2000:
            sys.exit("more than 2000 calls: it is Monday, and the disk is full")
        if cursor not in self.pages:
            sys.exit("the server never gave this cursor: %r" % (cursor,))
        page = self.pages[cursor]
        return {"rows": page["rows"], "next": page["next"]}


def safe_export(client, most):
    # TODO: follow the cursors, and stop for the right reason
    return {"nos": [], "ended": "done"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = OldServer(case["pages"])
        said = safe_export(client, case["most"])
        print(json.dumps({"calls": client.calls, "ended": said["ended"], "nos": said["nos"]}, sort_keys=True))


main()
