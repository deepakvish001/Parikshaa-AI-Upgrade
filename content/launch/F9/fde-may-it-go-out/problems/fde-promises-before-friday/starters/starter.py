import json


def may_it_go(results, gates):
    # TODO: check every gate and collect what failed
    return {"go": True, "failed": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(may_it_go(case["results"], case["gates"]), sort_keys=True))


main()
