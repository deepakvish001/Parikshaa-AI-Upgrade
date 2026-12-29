import json


def run_night(book, night, few, percent):
    listed, size, missing = night["list"], {}, {}
    for code, site in book["workers"].items():
        size[site] = size.get(site, 0) + 1
        if code not in listed:
            missing.setdefault(site, []).append(code)
    removed, held = [], {}
    for site, codes in missing.items():
        seen = set(book["held"].get(site, [])) if site in night["approved"] else set()
        removed += [code for code in codes if code in seen]
        rest = [code for code in codes if code not in seen]
        if len(rest) <= few or len(rest) * 100 <= percent * sum(size.values()):
            removed += rest
        else:
            held[site] = rest
    book["workers"].update(listed)
    for code in removed:
        del book["workers"][code]
    book["held"] = held
    return removed


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        book, out = {"workers": case["workers"], "held": {}}, []
        for night in case["nights"]:
            removed = run_night(book, night, case["few"], case["percent"])
            out.append({"removed": sorted(removed), "held": {site: sorted(codes) for site, codes in book["held"].items()}})
        print(json.dumps({"nights": out, "workers": book["workers"]}, sort_keys=True))


main()
