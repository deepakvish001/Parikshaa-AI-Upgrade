import json


def honest_note(events, now):
    answer, actions = None, {}
    for e in events:
        if e["kind"] == "answer":
            answer = e
        else:
            actions.setdefault(e["name"], []).append(e)
    lines = []
    if answer is None:
        lines.append("I could not answer your question.")
    elif answer["from"] == "saved":
        age = now - answer["saved_at"]
        n, unit = (age, "minute") if age < 60 else (age // 60, "hour")
        lines.append(f"This answer was saved {n} {unit}{'' if n == 1 else 's'} ago. It may have changed.")
    elif answer["from"] == "rules":
        lines.append("Our assistant is not working. This is a general answer.")
    for name, tries in actions.items():
        tries = tries[-1:]
        good = [e for e in tries if e["result"] == "ok"]
        if good:
            ref = good[0].get("ref")
            lines.append(f"Done: {name}." + ("" if ref is None else f" Reference {ref}."))
        elif any(e["result"] == "no_reply" for e in tries):
            lines.append(f"Not sure: {name}. A person will check.")
        else:
            lines.append(f"Not done: {name}. Please call the bag desk.")
    return lines


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(honest_note(case["events"], case["now"])))


main()
