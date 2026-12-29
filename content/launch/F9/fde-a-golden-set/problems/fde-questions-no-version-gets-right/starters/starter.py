import json


def score_runs(runs, out_after, back_after):
    # TODO: count each run, then move questions
    return {"runs": [], "hard": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(score_runs(case["runs"], case["out_after"], case["back_after"]), sort_keys=True))


main()
