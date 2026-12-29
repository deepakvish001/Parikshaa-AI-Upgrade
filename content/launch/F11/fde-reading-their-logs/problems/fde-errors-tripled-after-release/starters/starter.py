import json
from collections import Counter


def compare_release(servers, requests, least):
    # TODO: count both sides, then compare the shares
    return {"before": 0, "after": 0, "worse": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_release(case["servers"], case["requests"], case["least"]), sort_keys=True))


main()
