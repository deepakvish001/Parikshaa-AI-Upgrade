import json


def one_page(findings, top):
    # TODO: group the findings by cause, the worst cause first
    return {"children": 0, "causes": [], "others": {"causes": 0, "children": 0}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(one_page(case["findings"], case["top"]), sort_keys=True))


main()
