import json
from bisect import bisect_left
from itertools import accumulate


def day(need, admit):
    """(longest wait, most inside, highest load), from the totals of people who came and who went in."""
    came = list(accumulate(need["arrivals"]))
    went = []
    while len(went) < len(came) or went[-1] < came[-1]:
        m = len(went)
        went.append(min(came[min(m, len(came) - 1)], (went[-1] if went else 0) + admit))
    longest = max(bisect_left(went, total) - m for m, total in enumerate(came) if need["arrivals"][m])
    inside = [w - (went[m - need["stay"]] if m >= need["stay"] else 0) for m, w in enumerate(went)]
    line = [came[min(m, len(came) - 1)] - w for m, w in enumerate(went)]
    load = max(a * need["inside_calls"] + b * need["wait_calls"] for a, b in zip(inside, line))
    return longest, max(inside), load


def search(need):
    for admit in range(1, min(2000, sum(need["arrivals"])) + 1):
        longest, inside, load = day(need, admit)
        if longest > need["wait_limit"] or inside > need["inside_max"]:
            continue
        for servers in range(1, min(500, need["budget"] // need["price"]) + 1):
            if load * 100 <= 80 * servers * need["server_rpm"]:
                return {"admit": admit, "servers": servers}
    return None


for _ in range(int(input())):
    design = search(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
