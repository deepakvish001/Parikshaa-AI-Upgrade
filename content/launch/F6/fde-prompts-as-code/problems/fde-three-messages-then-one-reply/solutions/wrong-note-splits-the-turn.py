import json


def to_turns(log):
    turns, broken = [], False
    for entry in sorted(log, key=lambda e: e["at"]):
        if entry["who"] == "note" or not entry["text"].strip():
            broken = True
            continue
        role = "user" if entry["who"] == "guest" else "assistant"
        text = entry["text"]
        if entry["who"] == "staff":
            text = "(staff) " + text
        fresh, broken = broken, False
        if turns and turns[-1]["role"] == role and not fresh:
            turns[-1]["content"] += "\n" + text
        elif turns or role == "user":
            turns.append({"role": role, "content": text})
    if not turns or turns[-1]["role"] != "user":
        return []
    return turns


def main():
    for _ in range(int(input())):
        print(json.dumps(to_turns(json.loads(input())), sort_keys=True))


main()
