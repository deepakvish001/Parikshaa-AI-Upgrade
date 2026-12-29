import json
import re


def closed(words):
    out = set(words)
    for w in words:
        if re.fullmatch(r".*\.write", w):
            out.add(re.sub(r"write$", "read", w))
    return out


def pattern(call):
    pieces = re.split(r"(\{[^}/]*\})", call)
    return re.compile("".join("[^/]+" if p.startswith("{") else re.escape(p) for p in pieces))


for _ in range(int(input())):
    case = json.loads(input())
    have = closed(case["granted"].split())
    book = [(pattern(r["call"]), r["needs"]) for r in case["rules"]]
    refused, unknown, short = [], [], []
    for call in case["calls"]:
        fits = [needs for p, needs in book if p.fullmatch(call.split("?")[0])]
        if not fits:
            unknown.append(call)
        elif not set(fits[0]) <= have:
            refused.append(call)
            short += [w for w in fits[0] if w not in have]
    ask = []
    for w in sorted(set(short)):
        others = [o for o in short if o != w]
        if w not in closed(others):
            ask.append(w)
    print(json.dumps({"refused": refused, "unknown": unknown, "ask": ask}, sort_keys=True))
