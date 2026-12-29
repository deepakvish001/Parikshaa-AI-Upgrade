import json


def with_path(name, lines):
    # TODO: give every paragraph the headings it stands under
    return [{"path": [name], "text": text} for level, text in lines if level == 0]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(with_path(case["name"], case["lines"]), sort_keys=True))


main()
