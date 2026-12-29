import json
import re


def shorten(chat, limit, keep, write_summary):
    if sum(len(m["text"].split()) for m in chat) <= limit:
        return chat
    start = max(0, len(chat) - keep)
    while start > 0 and chat[start]["from"] == "tool":
        start -= 1
    said = [m for m in chat[:start] if m["from"] == "customer"]
    old = [m for m in chat[:start] if m["from"] not in ("customer", "summary")]
    if not old or len(old) == 1 and old[0]["from"] == "summary":
        return chat
    text = write_summary(old)
    code = re.compile(r"(?<![A-Za-z0-9])[A-Z]{2}-[0-9]{4}(?![A-Za-z0-9])")
    there = set(code.findall(text))
    lost = [c for m in old for c in code.findall(m["text"]) if c not in there]
    if lost:
        text += " Refs: " + ", ".join(dict.fromkeys(lost)) + "."
    return said + [{"from": "summary", "text": text}] + chat[start:]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        calls = []

        def write_summary(messages):
            calls.append(len(messages))
            return " ".join(["Earlier:"] + [w for m in messages for w in m["text"].split()[: case["words"]]])

        chat = shorten(case["chat"], case["limit"], case["keep"], write_summary)
        print(json.dumps({"chat": chat, "summaries": len(calls)}, sort_keys=True))


main()
