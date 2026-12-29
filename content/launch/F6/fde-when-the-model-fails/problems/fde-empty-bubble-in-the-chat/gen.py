import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
P = ["i can't help", "i cannot help", "i can't assist", "i'm not able to", "i am unable to", "as an assistant"]
NO = ["I can't help with medicine", "I can\u2019t help with that", "I'm sorry, but I can\u2019t assist with this bag", "Sorry, I CANNOT HELP you", "I\u2019m not able to open that file", "As an assistant I know no flights", "I am unable to see it"]
YES = ["Your bag is in Pune", "Bag 4471 was loaded at 06:10", "Your sitar case is at gate 12", "\u0906\u092a\u0915\u093e \u092c\u0948\u0917 \u092a\u0941\u0923\u0947 \u092e\u0947\u0902 \u0939\u0948", "I can help", "We can't find bag 90 yet", "Ms D\u2019Souza, your bag left Kochi", "7"]
VOID = ["", " ", "...", "\n\n", "```\n```", "\u200b", "?!", "\u2026", "- _ -", "\U0001F44D"]
END = [". ", "! ", "? ", "\n", "", " - ", ", "]
print(t)
for _ in range(t):
    reps = []
    for _ in range(rng.randint(1, n)):
        r = {"stop": "refused" if rng.random() < 0.12 else "end"}
        x = rng.random()
        if kind == "void" and x < 0.7 or x < 0.2:
            v = rng.choice(VOID + [None, None, "gone"])
            if v != "gone":
                r["text"] = v
        else:
            a = [rng.choice(YES if rng.random() < (0.8 if kind == "late" else 0.5) else NO) for _ in range(rng.randint(1, 3))]
            s = rng.choice(["", "", " ", "\n"])
            for q in a:
                s += q + rng.choice(END)
            r["text"] = s
        reps.append(r)
    print(json.dumps({"phrases": rng.sample(P, rng.randint(1 if kind == "mix" else 4, len(P))), "replies": reps}))
