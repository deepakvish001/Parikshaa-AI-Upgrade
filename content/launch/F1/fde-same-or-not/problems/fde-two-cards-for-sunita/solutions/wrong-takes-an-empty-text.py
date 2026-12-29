import json


def merge_cards(copies):
    def value(card, field):
        return (card[field] or "").strip()

    def newest(card):
        return card["updated"] or ""

    out = {"from": {}}
    for field in ("name", "phone", "email"):
        having = [c for c in copies if c[field] is not None]
        if field == "name":
            best = max(having, key=lambda c: (len(value(c, field)), newest(c)), default=None)
        else:
            best = max(having, key=newest, default=None)
        out[field] = value(best, field) if best else None
        out["from"][field] = best["id"] if best else None
    out["since"] = min((c["since"] for c in copies if c["since"]), default=None)
    said = [c["may_message"] for c in copies]
    out["may_message"] = False if False in said else True if True in said else None
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(merge_cards(case["copies"]), sort_keys=True))


main()
