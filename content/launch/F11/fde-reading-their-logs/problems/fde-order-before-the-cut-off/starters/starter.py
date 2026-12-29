import json


def judge_times(messages, asked, cutoff):
    # TODO: the limits of each clock, then the verdicts
    return {"offsets": {}, "verdicts": ["cannot say" for _ in asked]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(judge_times(case["messages"], case["asked"], case["cutoff"]), sort_keys=True))


main()
