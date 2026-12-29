import hashlib
import hmac
import json


def study_rows(rows, study, seal):
    def clean(row):
        card = "".join(c for c in (row.get("card") or "") if c.isascii() and c.isalnum()).upper()
        phone = "".join(c for c in (row.get("phone") or "") if c.isascii() and c.isdigit())
        phone = phone[-10:] if len(phone) >= 10 else ""
        name = " ".join((row.get("name") or "").lower().split())
        return card, (phone, name) if phone and name else None

    cards_of, by_phone = {}, {}
    for row in rows:
        card, pair = clean(row)
        if card and pair:
            by_phone.setdefault(pair[0], set()).add(card)
    for row in rows:
        card, pair = clean(row)
        if pair and pair[0] in by_phone:
            cards_of[pair] = by_phone[pair[0]]

    out = []
    for row in rows:
        card, pair = clean(row)
        if not card and len(cards_of.get(pair, ())) == 1:
            card = next(iter(cards_of[pair]))
        if card:
            who = seal(study + "|card|" + card)
        elif pair:
            who = seal(study + "|pair|" + pair[0] + "|" + pair[1])
        else:
            who = None
        out.append({"who": who, "month": row["month"], "test": row["test"], "value": row["value"]})
    return out


def sealer(word):
    """A keyed code: without the word nobody can work out the code of a phone number."""
    return lambda text: hmac.new(word.encode(), text.encode(), hashlib.sha256).hexdigest()[:12]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = study_rows(case["rows"], case["study"], sealer(case["word"]))
        print(json.dumps(out, sort_keys=True))


main()
