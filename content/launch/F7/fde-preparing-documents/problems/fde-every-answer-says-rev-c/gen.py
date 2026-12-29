import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BODY = ["Switch off the motor.", "Close the valve.", "Open the cover.", "Tighten the 4 screws.", "Tighten the 6 screws.", "WARNING: hot oil.", "Check the ring.", "Dry the seat.", "M8 | 25 Nm", "M10 | 49 Nm", "Heat to 80 °C.", "Turn it by hand.", "Look for leaks.", "Note the hours."]
MORE = ["Lay part %s on a clean cloth." % c for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
print(t)
for _ in range(t):
    p = rng.randint(0, n)
    long = 30 if n > 30 else 8
    pages, first = [], rng.choice([1, 8, 97])
    share = rng.choice([1.0, 0.34, 0.5, 0.8])
    for i in range(p):
        words = BODY if kind in ("few", "middle") else BODY + MORE
        page = [rng.choice(words) for _ in range(rng.randint(0, long))]
        top = "Service manual TR-20 Rev C"
        if kind == "sides":
            top = "Seal %d" % (first + i) if i % 2 else "TR series service"
            if i % 3 == 0:
                top = "Spare parts"
        if rng.random() < share:
            page = [top] + page
        if rng.random() < share:
            page = page + (["Page %d of %d" % (first + i, first + p)] if rng.random() < 0.7 else ["Rev C", "Page %d of %d" % (first + i, first + p)])
        if kind == "middle" and len(page) > 5:
            page[len(page) // 2] = rng.choice([top, "Page %d of 9" % i, "WARNING: hot oil."])
        if kind == "thin":
            page = page[:rng.randint(0, 5)]
        pages.append(page[:30])
    print(json.dumps(pages))
