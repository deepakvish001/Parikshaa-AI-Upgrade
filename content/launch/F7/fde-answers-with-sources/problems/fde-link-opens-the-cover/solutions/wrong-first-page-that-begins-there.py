import json
from bisect import bisect_right
from urllib.parse import quote


def page_link(book, start):
    link = book["folder"] + quote(book["file"], safe="")
    if not book["pages"]:
        return {"link": link, "label": None}
    page = next((i for i, at in enumerate(book["pages"], 1) if at >= start), len(book["pages"]) + 1)
    if page > len(book["pages"]) or book["pages"][page - 1] > start:
        page -= 1
    printed = page - book["front"]
    label = f"page {printed}" if printed > 0 else f"front page {page}"
    return {"link": f"{link}#page={page}", "label": label}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(page_link(case["book"], case["start"]), sort_keys=True))


main()
