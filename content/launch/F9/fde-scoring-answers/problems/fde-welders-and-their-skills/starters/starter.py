import json
from collections import Counter


def skill_report(aliases, resumes):
    # TODO: clean the names, count over all resumes, divide at the end
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(skill_report(case["aliases"], case["resumes"]), sort_keys=True))


main()
