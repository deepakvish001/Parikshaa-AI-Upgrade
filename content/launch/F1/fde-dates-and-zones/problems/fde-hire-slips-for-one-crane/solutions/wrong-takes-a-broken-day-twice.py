import json
from datetime import date, timedelta


def settle_hires(slips, breakdowns, rates, long, as_of):
    def joined(periods, crane):
        spans = []
        mine = [(date.fromisoformat(p["from"]), date.fromisoformat(p["to"] or as_of)) for p in periods if p["crane"] == crane]
        for a, b in sorted(mine):
            if spans and a <= spans[-1][1] + timedelta(days=1):
                spans[-1][1] = max(spans[-1][1], b)
            else:
                spans.append([a, b])
        return spans

    answer = []
    for crane in sorted({s["crane"] for s in slips}):
        broken = [(date.fromisoformat(p["from"]), date.fromisoformat(p["to"])) for p in breakdowns if p["crane"] == crane]
        hires = []
        for a, b in joined(slips, crane):
            length = (b - a).days + 1
            lost = sum(max(0, (min(b, y) - max(a, x)).days + 1) for x, y in broken)
            price = rates[crane]["long_day" if length >= long else "day"]
            good = length - lost
            hires.append({"from": a.isoformat(), "to": b.isoformat(), "paid_days": good, "paise": good * price})
        paid = sum(s["paid"] for s in slips if s["crane"] == crane)
        answer.append({"crane": crane, "hires": hires, "back": paid - sum(h["paise"] for h in hires)})
    return answer


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(settle_hires(c["slips"], c["breakdowns"], c["rates"], c["long"], c["as_of"]), sort_keys=True))


main()
