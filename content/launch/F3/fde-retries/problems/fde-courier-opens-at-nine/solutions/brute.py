import json

MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
DAYS = "Mon Tue Wed Thu Fri Sat Sun".split()


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def moment(text):
    p = text.split(" ")
    if len(p) != 6 or p[5] != "GMT" or p[0][:-1] not in DAYS or p[0][-1] != "," or p[2] not in MONTHS:
        return None
    clock = p[4].split(":")
    if len(clock) != 3 or not all(x.isdigit() for x in [p[1], p[3]] + clock):
        return None
    d, m, y = int(p[1]), MONTHS.index(p[2]), int(p[3])
    h, mi, s = map(int, clock)
    size = [31, 29 if leap(y) else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    if not (1 <= d <= size[m] and h < 24 and mi < 60 and s < 60):
        return None
    days = sum(366 if leap(k) else 365 for k in range(1970, y)) + sum(size[:m]) + d - 1
    return ((days * 24 + h) * 60 + mi) * 60 + s


for _ in range(int(input())):
    case = json.loads(input())
    text = case["headers"].get("retry-after", "").strip()
    if text and all(c in "0123456789" for c in text):
        print(int(text))
        continue
    until = moment(text)
    if until is None:
        print("null")
    else:
        theirs = case["headers"].get("date")
        here = case["now"] if theirs is None else moment(theirs)
        print(until - here if until > here else 0)
