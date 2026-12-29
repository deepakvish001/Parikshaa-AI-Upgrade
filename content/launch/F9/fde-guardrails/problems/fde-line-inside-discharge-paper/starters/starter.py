import json
import unicodedata


def find_orders(text, rules):
    # TODO: bring the text into plain words, then try each rule
    return []


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(find_orders(c["text"], c["rules"]), sort_keys=True))


main()
