import json


def judge_file(rows, findings, limits):
    # TODO: judge the whole file before a single row goes in
    return {"verdict": "accept", "reason": "ok", "bad": 0, "load": rows}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(judge_file(case["rows"], case["findings"], case["limits"]), sort_keys=True))


main()
