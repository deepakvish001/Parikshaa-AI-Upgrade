import json


class Main:
    def __init__(self, reply):
        self.reply = reply

    def ask(self, system, turns):
        return dict(self.reply)


class Second:
    """The second provider: another form, less room, and strict about both."""

    def __init__(self, reply, room):
        self.reply, self.room, self.sent = reply, room, None

    def ask(self, messages):
        self.sent = messages
        roles = [m["role"] for m in messages]
        words = sum(len(m["content"].split()) for m in messages)
        if roles != ["user", "model"] * (len(roles) // 2) + ["user"] or words > self.room:
            return {"error": "bad_request"}
        return dict(self.reply)


def ask_with_backup(main, second, system, turns, room):
    # TODO: main first, then perhaps the second one in its own form
    got = main.ask(system, turns)
    return {"text": got.get("text"), "by": "main", "why": got.get("error"), "alert": False}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        second = Second(case["second"], case["room"])
        got = ask_with_backup(Main(case["main"]), second, case["system"], case["turns"], case["room"])
        got["sent"] = second.sent
        print(json.dumps(got, sort_keys=True))


main()
