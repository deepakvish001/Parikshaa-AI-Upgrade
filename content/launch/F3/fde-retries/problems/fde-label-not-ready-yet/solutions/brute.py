import json

for _ in range(int(input())):
    case = json.loads(input())
    end = case["patience"]
    diary = []
    for word, seconds in case["states"][:-1]:
        diary += [word] * seconds
    diary += [case["states"][-1][0]] * (end + 1)
    asked, heard, quiet, n = [], [], 0, 0
    for second in range(end + 1):
        if quiet > 0 and second < end:
            quiet -= 1
            continue
        asked.append(second)
        heard.append(diary[second])
        if heard[-1] in ("ready", "failed"):
            break
        n = 0 if len(heard) > 1 and heard[-1] != heard[-2] else n
        quiet = min(case["top"], case["first"] * 2 ** min(n, 20)) - 1
        n += 1
    print(json.dumps({"answer": heard[-1], "asked": asked}, sort_keys=True))
