import json

for _ in range(int(input())):
    case = json.loads(input())
    back = {}
    for s in case["shops"]:
        window = case["base"]
        for _ in range(s["tries"] - 1):
            window = min(window * 2, case["top"])
        spread = 0
        while (spread + 1) * 1000 <= s["draw"] * (window + 1):
            spread += 1
        back[s["shop"]] = s["failed_at"] + spread
        if s["retry_after"] is not None:
            back[s["shop"]] += s["retry_after"]
    seconds = sorted(back.values())
    best, refused, i = [0, 0], 0, 0
    while i < len(seconds):
        j = i
        while j < len(seconds) and seconds[j] == seconds[i]:
            j += 1
        if j - i > best[1]:
            best = [seconds[i], j - i]
        if j - i > case["limit"]:
            refused += j - i - case["limit"]
        i = j
    print(json.dumps({"back": back, "busiest": best, "refused": refused}, sort_keys=True))
