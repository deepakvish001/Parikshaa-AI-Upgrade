import json
from fractions import Fraction


def m(text):
    h, x = text.split(":")
    return int(h) * 60 + int(x)


for _ in range(int(input())):
    c = json.loads(input())
    e1, e2 = map(m, c["change"]["evening"])
    price, new = {}, []
    for s in c["sessions"]:
        is_new = max(s["booked"], s.get("moved", "")) >= c["change"]["from"]
        total = Fraction(0)
        for x in range(m(s["from"]), m(s["to"])):
            if (x - m(s["from"])) % 15 == 0:
                total += Fraction(s["rate"], 4) * (Fraction(3, 2) if is_new and x in range(e1, e2) else 1)
        price[s["id"]] = int(total + Fraction(1, 2))
        if is_new:
            new.append(s)
    out = dict(price)
    for s in new:
        earlier = 0
        for o in new:
            if (o["band"], o["day"]) == (s["band"], s["day"]) and (m(o["from"]), o["id"]) < (m(s["from"]), s["id"]):
                earlier += price[o["id"]]
        out[s["id"]] = min(price[s["id"]], max(0, c["change"]["most"] - earlier))
    print(json.dumps(out, sort_keys=True))
