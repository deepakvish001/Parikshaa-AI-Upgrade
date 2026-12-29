import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
def ref():
    return rng.choice(["HT-4821", "HT-4822", "BT-1001", "CB-0007", "TR-9310", "HT-48219", "AHT-4821", "ht-4821", "BT-100"]) if kind == "codes" or rng.random() < 0.5 else "%s-%04d" % (rng.choice(["HT", "BT", "CB"]), rng.randint(1000, 1030))
said = ["My grandmother cannot climb stairs", "No flights please", "We are six", "Is there a lift", "दादी को सीढ़ी नहीं", "Cancel %s", "ok"]
model = ["Looking for hotels", "I hold %s for you", "Let me ask the hotel about %s and %s", "One moment", "%s is ready"]
tool = ["%s held", "no room", "found %s, %s", "price 4200 for (%s)", "%s cancelled, %s held"]
def fill(s):
    return s % tuple(ref() for _ in range(s.count("%s")))
print(t)
for _ in range(t):
    chat = []
    m = rng.randint(1, n)
    if rng.random() < (0.7 if kind == "again" else 0.25):
        chat = [{"from": "customer", "text": fill(rng.choice(said))} for _ in range(rng.randint(1, 2))]
        chat.append({"from": "summary", "text": fill(rng.choice(["Earlier: hotel booked", "Earlier: %s held. Refs: %s.", "Earlier: %s"]))})
    while len(chat) < max(m, 3 if n > 6 else 1):
        chat.append({"from": "customer", "text": fill(rng.choice(said))} if rng.random() < 0.45 else {"from": "model", "text": fill(rng.choice(model))})
        if chat[-1]["from"] == "model":
            for _ in range(rng.choice([0, 1, 1, 2, 3])):
                if len(chat) < max(m, 3):
                    chat.append({"from": "tool", "text": fill(rng.choice(tool))})
    words = sum(len(x["text"].split()) for x in chat)
    limit = rng.choice([words, max(0, words - 1), max(0, words - 1), words // 2, words // 3, 0])
    print(json.dumps({"chat": chat, "limit": limit, "keep": rng.randint(1, max(2, min(80, len(chat) - 1) if rng.random() < 0.3 else 5)), "words": rng.choice([0, 1, 2, 3, 10])}, ensure_ascii=False))
