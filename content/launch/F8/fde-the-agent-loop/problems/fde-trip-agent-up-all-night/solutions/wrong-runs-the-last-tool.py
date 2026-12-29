import sys
import json


class Model:
    """The model: it answers from a list and remembers the chat of its last call."""

    def __init__(self, replies):
        self.replies, self.calls, self.last = replies, 0, None

    def reply(self, chat):
        self.calls += 1
        if self.calls > 500:
            sys.exit("more than 500 calls of the model: does your loop end?")
        self.last = json.dumps(chat)
        return json.loads(json.dumps(self.replies[min(self.calls, len(self.replies)) - 1]))


class Tools:
    def __init__(self, results):
        self.results, self.ran = results, []

    def run(self, name, args):
        self.ran.append(name)
        return self.results.get(name)


def plan_trip(model, tools, request, max_steps):
    chat = [{"role": "customer", "text": request}]
    for step in range(1, max_steps + 1):
        reply = model.reply(chat)
        if reply.get("answer", "").strip():
            return {"answer": reply["answer"], "steps": step, "why": "done"}
        if step == max_steps and "tool" in reply:
            tools.run(reply["tool"], reply["args"])
            break
        chat.append({"role": "model", "reply": reply})
        if "tool" in reply:
            chat.append({"role": "tool", "result": tools.run(reply["tool"], reply["args"])})
        else:
            chat.append({"role": "system", "text": "Call a tool or give the answer."})
    return {"answer": None, "steps": max_steps, "why": "limit"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        model, tools = Model(case["replies"]), Tools(case["results"])
        returned = plan_trip(model, tools, case["request"], case["max_steps"])
        chat = json.loads(model.last) if model.last else None
        print(json.dumps({"returned": returned, "ran": tools.ran, "chat": chat}, sort_keys=True))


main()
