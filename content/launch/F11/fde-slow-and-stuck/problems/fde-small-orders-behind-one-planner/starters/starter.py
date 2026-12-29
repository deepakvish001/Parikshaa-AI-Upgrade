import heapq
import json
from collections import deque


def replay(files, computers, per):
    # TODO: walk through the day and note when each file starts
    return {"starts": [], "longest": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        files = [{"who": f[0], "at": f[1], "takes": f[2]} for f in case["files"]]
        was = replay([dict(f) for f in files], case["computers"], case["computers"])
        rule = replay([dict(f) for f in files], case["computers"], case["per"])
        print(json.dumps({"as_it_was": was, "with_the_rule": rule}, sort_keys=True))


main()
