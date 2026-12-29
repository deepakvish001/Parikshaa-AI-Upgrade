import json
from datetime import date, timedelta

DAYS = [date(2015, 1, 1) + timedelta(days=i) for i in range(7670)]
BOOKS = {"day first": {(d.day, d.month, d.year): str(d) for d in DAYS}, "month first": {(d.month, d.day, d.year): str(d) for d in DAYS}}

for _ in range(int(input())):
    case = json.loads(input())
    keys = [c and tuple(int(p) for p in c.split("/")) for c in case["cells"]]
    fits = {}
    for order, book in BOOKS.items():
        found = [k and book.get(k, "9999") for k in keys]
        if all(f is None or f <= case["sent_on"] for f in found):
            fits[order] = found
    lists = list(fits.values())
    if not fits:
        answer = {"order": "broken", "dates": []}
    elif len(fits) == 1:
        answer = {"order": list(fits)[0], "dates": lists[0]}
    elif lists[0] == lists[1]:
        answer = {"order": "same", "dates": lists[0]}
    else:
        answer = {"order": "ask the yard", "dates": []}
    print(json.dumps(answer, sort_keys=True))
