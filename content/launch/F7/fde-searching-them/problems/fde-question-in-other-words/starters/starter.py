import json
import math


def nearest(question, rows, k):
    # TODO: keep the rows that can be compared, then rank them
    return {"hits": [], "redo": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = nearest(case["question"], case["rows"], case["k"])
        got["hits"] = [[i, c + 0.0] for i, c in got["hits"]]  # -0.0 is printed as 0.0
        print(json.dumps(got, sort_keys=True))


main()
