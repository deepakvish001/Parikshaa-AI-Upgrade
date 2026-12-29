import json


def plan_films(limits, films):
    # TODO: accept film by film, then hand out the lines
    return {"refused": [], "days": [{} for _ in limits]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_films(case["limits"], case["films"]), sort_keys=True))


main()
