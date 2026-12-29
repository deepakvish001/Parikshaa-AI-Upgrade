import sys
import json

sys.setrecursionlimit(5000)


def who_saw(trail, file, rev):
    # TODO: which answers carry the page, and who read them first?
    return {"saw": [], "unclear": []}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(who_saw(c["trail"], c["file"], c["rev"]), sort_keys=True))


main()
