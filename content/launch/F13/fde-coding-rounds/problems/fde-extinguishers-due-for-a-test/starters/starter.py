import sys
import json

AGAIN = {429, 500, 502, 503, 504}


class Client:
    """The firm's side: it gives the prepared answers and counts your calls."""

    def __init__(self, pages):
        self.pages, self.asked, self.calls, self.waits = pages, {}, 0, []

    def page(self, mark):
        name = "first" if mark is None else mark
        if name not in self.pages:
            sys.exit("unknown mark: " + repr(mark))
        self.calls += 1
        if self.calls > 2000:
            sys.exit("more than 2000 calls: does your loop end?")
        k = self.asked.get(name, 0)
        self.asked[name] = k + 1
        answers = self.pages[name]
        return json.loads(json.dumps(answers[min(k, len(answers) - 1)]))

    def sleep(self, s):
        self.waits.append(s)


def due_by_site(client, day):
    # TODO: read every page, then count
    return {"state": "done", "due": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Client(case["pages"])
        answer = due_by_site(client, case["day"])
        print(json.dumps({"answer": answer, "calls": client.calls, "waits": client.waits}, sort_keys=True))


main()
