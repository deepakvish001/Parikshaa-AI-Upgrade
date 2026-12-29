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
    # TODO: rounds, two limits, and the best request of each chat
    return {chat: {"status": "calls", "request": None} for chat in chats}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        model = Model(case["chats"])
        result = clear_queue(model, [c["id"] for c in case["chats"]], case["max_tries"], case["calls"])
        print(json.dumps({"asked": model.asked, "result": result}, sort_keys=True))


main()
