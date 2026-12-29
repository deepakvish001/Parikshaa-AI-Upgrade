import json
import re


def shorten(chat, limit, keep, write_summary):
    # TODO: what stays, what is summarised, what must not be lost?
    return chat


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
