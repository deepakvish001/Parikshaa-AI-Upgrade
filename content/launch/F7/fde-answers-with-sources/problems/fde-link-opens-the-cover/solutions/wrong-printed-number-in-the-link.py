import json
from bisect import bisect_right
from urllib.parse import quote


def page_link(book, start):
    link = book["folder"] + quote(book["file"], safe="")
    if not book["pages"]:
        return {"link": link, "label": None}
    page = bisect_right(book["pages"], start)
    printed = page - book["front"]
    label = f"page {printed}" if printed > 0 else f"front page {page}"
    return {"link": f"{link}#page={max(printed, 1)}", "label": label}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(page_link(case["book"], case["start"]), sort_keys=True))


main()
