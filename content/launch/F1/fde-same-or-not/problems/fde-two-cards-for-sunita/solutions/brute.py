import json

for _ in range(int(input())):
    cards = json.loads(input())["copies"]
    out = {"from": {}}
    for field in ("name", "phone", "email"):
        have = []
        for place, card in enumerate(cards):
            value = card[field]
            if value is not None and value.strip():
                size = len(value.strip()) if field == "name" else 0
                have.append((size, "0" if card["updated"] is None else "1" + card["updated"], place))
        winner = None
        for x in have:
            beaten = False
            for y in have:
                if y[0] > x[0] or y[0] == x[0] and (y[1] > x[1] or y[1] == x[1] and y[2] < x[2]):
                    beaten = True
            if not beaten:
                winner = cards[x[2]]
        out[field] = None if winner is None else winner[field].strip()
        out["from"][field] = None if winner is None else winner["id"]
    first = None
    for card in cards:
        if card["since"] is not None and (first is None or card["since"] < first):
            first = card["since"]
    out["since"] = first
    said = [card["may_message"] for card in cards]
    out["may_message"] = False if said.count(False) else True if said.count(True) else None
    print(json.dumps(out, sort_keys=True))
