import json


def join_pages(pages):
    # TODO: one list of goods from all pages, and the doubtful pages
    return {"rows": [], "doubt": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(join_pages(case["pages"]), sort_keys=True))


main()
