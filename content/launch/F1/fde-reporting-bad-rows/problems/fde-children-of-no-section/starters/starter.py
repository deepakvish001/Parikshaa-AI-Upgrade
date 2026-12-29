import json


def missing_parents(schools, sections, children, known):
    # TODO: name each missing thing once, with the rows that wait for it
    return {"load": [], "missing": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(missing_parents(case["schools"], case["sections"], case["children"], case["known"]), sort_keys=True))


main()
