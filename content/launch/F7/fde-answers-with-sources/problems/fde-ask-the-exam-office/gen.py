import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FACTS = [("The practical exam is on 12 May and the viva on 14 May.", ["12", "14"], ["The practical exam is on 12 May", "the viva on 14 May", "is on 12 May and the viva on 14 May"]),
         ("The late fee is Rs 200. Re-evaluation costs Rs 1,750 a paper.", ["200", "1750"], ["The late fee is Rs 200", "Re-evaluation costs Rs 1,750", "costs rs 1750 a paper"]),
         ("Gates close at 9 pm; on Sunday at 10 pm.", ["9", "10"], ["Gates close at 9 pm", "on Sunday at 10 pm"]),
         ("फॉर्म 5 जून तक जमा करें, फीस 300 रुपये.", ["5", "300"], ["5 जून तक", "फीस 300 रुपये"]),
         ("Ask the warden for a leave form.", [], ["Ask the warden", "a leave form"])]
print(t)
for _ in range(t):
    k = n if kind == "big" else rng.randint(0 if rng.random() < 0.08 else 1, n)
    floor = rng.choice([30, 50, 60, 70])
    picked = [rng.choice(FACTS) for _ in range(k)]
    scores = sorted((rng.choice([floor, floor - 1, floor + 1, rng.randint(floor, 100), rng.randint(floor, 100), rng.randint(0, floor)]) for _ in range(k)), reverse=True)
    ps = [{"id": "%s-%d" % (rng.choice("EHN"), i + 1), "score": s, "text": f[0]} for i, (f, s) in enumerate(zip(picked, scores))]
    tries = rng.randint(1, 8 if kind in ("big", "votes") else 4)
    need_ = rng.randint(1, tries) if kind in ("votes", "big") else rng.choice([1, 1, min(2, tries)])
    seen = [i for i in range(k) if scores[i] >= floor] or list(range(k))
    home = rng.choice(seen) if seen else None
    said = []
    for _ in range(rng.randint(1, tries + 1)):
        r = rng.random()
        if home is None or r < (0.02 if kind == "votes" else 0.08):
            said.append(None)
            continue
        i = home if rng.random() < 0.85 else rng.randrange(k)
        text, nums, quotes = picked[i]
        quote = quotes[0] if kind == "votes" and rng.random() < 0.8 else rng.choice(quotes)
        inside = [x for x in nums if x in quote.replace(",", "").split()]
        value = " and ".join(inside[:rng.randint(1, 2)]) or "nothing"
        source = ps[i]["id"]
        bad = rng.random()
        limit = 0.35 if kind == "votes" else 0.6 if kind == "faulty" else 0.45
        if bad < limit / 3:
            source = rng.choice([p["id"] for p in ps] + ["X-9", ""])
        elif bad < 2 * limit / 3:
            quote = rng.choice([quote + " always", quote[:-1], "", "...", quote.replace("Rs", "Rs.").upper()])
        elif bad < limit:
            value = rng.choice(nums + ["99", "1", "20"])
        said.append({"answer": rng.choice(["It is %s.", "%s, dear student.", "Please note: %s"]) % value, "source": source, "quote": quote})
    case = {"question": rng.choice(["When is the exam?", "What does it cost?", "कब तक?"]), "passages": ps, "floor": floor, "need": need_, "tries": tries, "model": said}
    print(json.dumps(case))
