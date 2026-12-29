import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
KEYS = {"give": {"who", "right", "up_to"}, "leave": {"who"}, "cover": {"of", "by", "right", "up_to", "until"}, "ask": {"job", "who"}, "say": {"job", "who", "text"}, "step": {"job", "right", "amount"}}
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"agent", "events"} and len(c["events"]) <= 120, "agent and at most 120 events")
    need(all(0 <= v <= 10**9 for v in c["agent"].values()), "the agent's limit out of range")
    day, jobs = 0, set()
    for e in c["events"]:
        need(e["do"] in KEYS and set(e) == KEYS[e["do"]] | {"day", "do"}, "an event with its own fields")
        need(day <= e["day"] <= 1000, "days never go down")
        day = e["day"]
        need(0 <= e.get("up_to", 0) <= 10**9 and 1 <= e.get("amount", 1) <= 10**9, "a limit or an amount out of range")
        if e["do"] == "cover":
            need(e["of"] != e["by"] and e["day"] <= e["until"] <= 1000, "a cover for another person, not over yet")
        if e["do"] == "ask":
            need(e["job"] not in jobs, "a job is asked for once")
            jobs.add(e["job"])
        if e["do"] in ("step", "say"):
            need(e["job"] in jobs, "the job was asked for before")

need(AT == len(DATA), "extra lines at the end")
