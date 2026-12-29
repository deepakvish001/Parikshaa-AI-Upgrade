import json


def minutes(at):
    """Seconds since 1 January 2000 in UTC, worked out by hand."""
    y, mo, d, h, mi, s = int(at[:4]), int(at[5:7]), int(at[8:10]), int(at[11:13]), int(at[14:16]), int(at[17:19])
    days = d - 1
    for year in range(2000, y):
        days += 366 if year % 4 == 0 else 365
    for month in range(1, mo):
        days += [31, 29 if y % 4 == 0 else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1]
    away = 0
    if at[19:] != "Z":
        away = (int(at[20:22]) * 60 + int(at[23:25])) * 60 * (1 if at[19] == "+" else -1)
    return days * 86400 + h * 3600 + mi * 60 + s - away


for _ in range(int(input())):
    case = json.loads(input())
    every = []
    for d, desk in enumerate(case["desks"]):
        for k, move in enumerate(m for page in desk["pages"] for m in page):
            every.append((minutes(move["at"]), d, k, move["object"]))
    every.sort()
    first = every[:case["need"]]
    pages = []
    for d, desk in enumerate(case["desks"]):
        # Before the last choice the reader held one move more than it had used from this desk.
        choices = first[:-1] if len(every) >= case["need"] else first
        used, held, asked = sum(1 for m in choices if m[1] == d), 0, 0
        while held <= used and asked < len(desk["pages"]):
            held += len(desk["pages"][asked])
            asked += 1
        pages.append(asked)
    print(json.dumps({"diary": [[case["desks"][d]["name"], name] for _, d, _, name in first], "pages": pages}, sort_keys=True))
