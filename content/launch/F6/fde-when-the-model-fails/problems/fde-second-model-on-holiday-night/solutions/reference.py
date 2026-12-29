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
    got = main.ask(system, turns)
    if "text" in got:
        return {"text": got["text"], "by": "main", "why": None, "alert": False}
    why = got["error"]
    alert = why in ("key", "quota")
    if why in ("bad_request", "refused"):
        return {"text": None, "by": None, "why": why, "alert": False}
    messages = []
    for turn in turns:
        role = "user" if turn["who"] == "passenger" else "model"
        if messages and messages[-1]["role"] == role:
            messages[-1]["content"] += "\n" + turn["text"]
        else:
            messages.append({"role": role, "content": turn["text"]})
    words = len(system.split()) + sum(len(m["content"].split()) for m in messages)
    while messages and (words > room or messages[0]["role"] == "model"):
        words -= len(messages[0]["content"].split())
        messages = messages[1:]
    if not messages:
        return {"text": None, "by": None, "why": "too_long", "alert": alert}
    messages[0]["content"] = system + "\n\n" + messages[0]["content"]
    got = second.ask(messages)
    if "text" in got:
        return {"text": got["text"], "by": "second", "why": None, "alert": alert}
    return {"text": None, "by": None, "why": got["error"], "alert": alert or got["error"] in ("key", "quota")}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        second = Second(case["second"], case["room"])
        got = ask_with_backup(Main(case["main"]), second, case["system"], case["turns"], case["room"])
        got["sent"] = second.sent
        print(json.dumps(got, sort_keys=True))


main()
