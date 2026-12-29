import json


def cut_page(lines, size):
    # TODO: no row without its column names
    return [lines] if lines else []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut_page(case["lines"], case["size"]), sort_keys=True))


main()
