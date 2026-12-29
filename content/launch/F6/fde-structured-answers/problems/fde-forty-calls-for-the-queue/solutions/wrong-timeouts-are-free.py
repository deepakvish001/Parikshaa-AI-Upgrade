import sys
import json
from collections import deque


class Model:
    """The model's side: it answers each chat from its list and writes down what you sent."""

    def __init__(self, chats):
        self.replies = {c["id"]: c["replies"] for c in chats}
        self.count = {c["id"]: 0 for c in chats}
        self.asked = []

    def ask(self, chat, errors):
        self.asked.append([chat, list(errors)])
        if len(self.asked) > 5000:
            sys.exit("more than 5000 calls: does your loop end?")
        k = min(self.count[chat], len(self.replies[chat]) - 1)
        self.count[chat] += 1
        return json.loads(json.dumps(self.replies[chat][k]))


def clear_queue(model, chats, max_tries, calls):
    result = {chat: {"status": "calls", "request": None} for chat in chats}
    tries = dict.fromkeys(chats, 0)
    last = dict.fromkeys(chats)
    fewest = {}
    queue = deque(chats)
    while queue and calls > 0:
        chat = queue.popleft()
        calls -= 1
        tries[chat] += 1
        answer = model.ask(chat, last[chat] or [])
        if answer is None:
            calls += 1
            tries[chat] -= 1
        else:
            errors, before = answer["errors"], last[chat]
            last[chat] = errors
            if chat not in fewest or len(errors) < fewest[chat]:
                fewest[chat] = len(errors)
                result[chat]["request"] = answer["request"]
            if not errors:
                result[chat]["status"] = "done"
                continue
            if before is not None and sorted(before) == sorted(errors):
                result[chat]["status"] = "stuck"
                continue
        if tries[chat] == max_tries:
            result[chat]["status"] = "tries"
            continue
        queue.append(chat)
    return result


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        model = Model(case["chats"])
        result = clear_queue(model, [c["id"] for c in case["chats"]], case["max_tries"], case["calls"])
        print(json.dumps({"asked": model.asked, "result": result}, sort_keys=True))


main()
