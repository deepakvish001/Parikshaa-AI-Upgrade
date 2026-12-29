import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for case in range(t):
    place = rng.choice(["Bhind", "Kollam", "Tezpur", "Rewa", "Old%20Town"])
    count = n if kind == "long" else 1 if kind == "single" and rng.random() < 0.6 else rng.randint(1, n)
    marks = rng.sample(range(10, 999), count)
    at = ["/photos?district=%s" % place] + ["/photos?district=%s&at=%s%d" % (place, rng.choice("qxz"), m) for m in marks[1:]]
    pages = {}
    for i in range(count):
        empty = rng.random() < (0.45 if kind == "gaps" else 0.1)
        photos = [] if empty else [rng.randint(1, 10**6) for _ in range(rng.randint(1, 20 if kind == "long" else 4))]
        links = [{"rel": "self", "href": at[i]}, {"rel": "first", "href": at[0]}, {"rel": "last", "href": at[-1]}]
        links = [l for l in links if rng.random() < 0.7]
        if i:
            links.append({"rel": "prev", "href": at[i - 1]})
        if i + 1 < count:
            links.append({"rel": "next", "href": at[i + 1]})
        elif rng.random() < 0.4:
            links.append({"rel": "next", "href": None})
        rng.shuffle(links)
        pages[at[i]] = {"photos": photos, "links": links}
        if count == 1 and rng.random() < 0.7:
            del pages[at[i]]["links"]
    print(json.dumps({"start": at[0], "pages": pages}))
