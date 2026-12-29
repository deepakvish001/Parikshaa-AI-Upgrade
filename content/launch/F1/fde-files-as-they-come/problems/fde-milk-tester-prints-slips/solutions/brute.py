import json
import re


def slips_of(text):
    blocks = [[]]
    for line in text.split("\n"):
        if re.fullmatch(r" *", line):
            blocks.append([])
        else:
            blocks[-1].append(line)
    out = []
    for block in blocks:
        found = [re.fullmatch(r" *([^:]*?) *: *(.*?) *", line) for line in block]
        slip = {m.group(1): m.group(2) for m in found if m}
        if slip:
            out.append(slip)
    return out


for _ in range(int(input())):
    print(json.dumps(slips_of(json.loads(input())["text"]), sort_keys=True))
