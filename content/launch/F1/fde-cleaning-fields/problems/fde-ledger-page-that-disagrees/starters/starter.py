import json
import re


# TODO: helpers of your own, if you want them


def check_page(opening, rows):
    # TODO: read the money and check every row
    return {"moved": 0, "wrong": []}


def main():
    for _ in range(int(input())):
        page = json.loads(input())
        print(json.dumps(check_page(page["opening"], page["rows"]), sort_keys=True))


main()
