import json
import re
from collections import Counter


def clean_pages(pages):
    def form(line):
        return re.sub("[0-9]+", "#", line)

    def in_edge(page, k):
        return k < 2 or k >= len(page) - 2

    count = Counter()
    for page in pages:
        count.update({form(line) for k, line in enumerate(page) if in_edge(page, k)})
    printed = {f for f, c in count.items() if c >= 2 and 3 * c >= len(pages)}
    return [[line for k, line in enumerate(page) if not (in_edge(page, k) and form(line) in printed)] for page in pages]


def main():
    for _ in range(int(input())):
        print(json.dumps(clean_pages(json.loads(input())), sort_keys=True))


main()
