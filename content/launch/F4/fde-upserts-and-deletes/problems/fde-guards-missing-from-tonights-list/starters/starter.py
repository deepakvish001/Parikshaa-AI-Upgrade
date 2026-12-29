import json


def run_night(book, night, few, percent):
    # TODO: who is removed, who is held, and what does the book look like after?
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        book, out = {"workers": case["workers"], "held": {}}, []
        for night in case["nights"]:
            removed = run_night(book, night, case["few"], case["percent"])
            out.append({"removed": sorted(removed), "held": {site: sorted(codes) for site, codes in book["held"].items()}})
        print(json.dumps({"nights": out, "workers": book["workers"]}, sort_keys=True))


main()
