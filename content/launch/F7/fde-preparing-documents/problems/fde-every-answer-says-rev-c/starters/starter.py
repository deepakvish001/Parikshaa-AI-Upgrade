import json
import re
from collections import Counter


def clean_pages(pages):
    # TODO: find the lines that are printed on page after page, and take them out
    return pages


def main():
    for _ in range(int(input())):
        print(json.dumps(clean_pages(json.loads(input())), sort_keys=True))


main()
