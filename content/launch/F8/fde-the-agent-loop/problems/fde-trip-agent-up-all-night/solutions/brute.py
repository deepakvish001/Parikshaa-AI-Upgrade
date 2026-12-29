import json


def kind(reply):
    if reply.get("answer", "").strip() != "":
        return "answer"
    return "tool" if "tool" in reply else "nothing"


for _ in range(int(input())):
    case = json.loads(input())
    most = case["max_steps"]
    script = case["replies"] + [case["replies"][-1]] * most
    ends = [i for i in range(most) if kind(script[i]) == "answer"]
    last = ends[0] if ends else most - 1
    chat, ran = [{"role": "customer", "text": case["request"]}], []
    for reply in script[:last]:
        chat.append({"role": "model", "reply": reply})
        if kind(reply) == "tool":
            ran.append(reply["tool"])
            chat.append({"role": "tool", "result": case["results"].get(reply["tool"])})
        else:
            chat.append({"role": "system", "text": "Call a tool or give the answer."})
    returned = {"answer": script[last]["answer"] if ends else None, "steps": last + 1, "why": "done" if ends else "limit"}
    print(json.dumps({"returned": returned, "ran": ran, "chat": chat}, sort_keys=True))
