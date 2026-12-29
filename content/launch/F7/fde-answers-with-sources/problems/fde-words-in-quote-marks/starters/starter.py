import json
import re

EDGE = ".,;:!?()[]\"'“”‘’…"


def find_quote(source, quote, least):
    # TODO: compare word by word, answer with places in source
    at = source.find(quote)
    return None if at < 0 else [at, at + len(quote)]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        place = find_quote(case["source"], case["quote"], case["least"])
        shown = None if place is None else case["source"][place[0]:place[1]]
        print(json.dumps({"place": place, "shown": shown}, sort_keys=True))


main()
