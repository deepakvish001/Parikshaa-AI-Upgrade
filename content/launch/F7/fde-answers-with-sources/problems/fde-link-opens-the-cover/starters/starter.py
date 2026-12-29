import json
from bisect import bisect_right
from urllib.parse import quote


def page_link(book, start):
    # TODO: which page of the file, and what is printed on it?
    return {"link": book["folder"] + book["file"], "label": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(page_link(case["book"], case["start"]), sort_keys=True))


main()
