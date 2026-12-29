import copy
import json


def news(person, then, log, sources):
    # TODO: apply the log to a copy, then compare the two ends
    return {"new": [], "gone": [], "changed": {}, "sources": sources, "note": "holds"}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(news(c["person"], c["then"], c["log"], c["sources"]), sort_keys=True))


main()
