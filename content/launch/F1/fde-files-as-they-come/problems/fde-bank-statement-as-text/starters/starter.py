import json
import re


def read_statement(text):
    # TODO: one dict for each entry
    return []


def main():
    for _ in range(int(input())):
        print(json.dumps(read_statement(json.loads(input())["text"]), sort_keys=True))


main()
