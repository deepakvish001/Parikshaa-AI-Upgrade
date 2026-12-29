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
    newest, mark, tries, fresh_starts = {}, None, 0, 0
    while True:
        answer = client.page(mark)
        status = answer["status"]
        tries += 1
        if status == 200:
            for item in answer["items"]:
                if item.get("scrapped"):
                    continue
                old = newest.get(item["id"])
                if old is None or item["version"] > old["version"]:
                    newest[item["id"]] = item
            mark, tries = answer["next"], 0
            if mark is None:
                break
        elif status in AGAIN and tries < 4:
            client.sleep(answer.get("retry_after", 2 ** (tries - 1)))
        elif status == 410 and fresh_starts == 0:
            newest, mark, tries, fresh_starts = {}, None, 0, 1
        else:
            return {"state": "stopped", "status": status, "read": len(newest)}
    due = {}
    for item in newest.values():
        if not item.get("scrapped") and (item["test_by"] is None or item["test_by"] < day):
            due[item["site"]] = due.get(item["site"], 0) + 1
    return {"state": "done", "due": due}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Client(case["pages"])
        answer = due_by_site(client, case["day"])
        print(json.dumps({"answer": answer, "calls": client.calls, "waits": client.waits}, sort_keys=True))


main()
