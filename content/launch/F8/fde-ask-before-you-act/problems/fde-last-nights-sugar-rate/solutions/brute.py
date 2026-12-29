import json


def rate_at(rates, second):
    return [r for start, r in rates if start <= second][-1]


def play(case):
    clock = case["look"]
    rounds = []
    shown = rate_at(case["rates"], clock)
    for a in case["answers"][: case["tries"]]:
        pressed = clock + a["after"]
        ready = pressed + a["late"] + case["look"]
        rounds.append((shown, a["yes"], pressed + a["good_for"], ready, rate_at(case["rates"], ready)))
        shown, clock = rounds[-1][4], ready
    asked = []
    for seen, yes, last, ready, now_rate in rounds:
        asked.append(seen)
        if not yes:
            return {"end": "refused", "asked": asked, "placed": []}
        if ready <= last and now_rate <= seen:
            return {"end": "placed", "asked": asked, "placed": [[ready, now_rate]]}
    return {"end": "gave up", "asked": asked, "placed": []}


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input())), sort_keys=True))
