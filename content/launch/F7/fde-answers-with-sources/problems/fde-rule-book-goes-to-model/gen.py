import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
RULES = ["Hostel gates close at 9 pm.", "A late entry needs the warden's note.", "Bring the hall ticket [2] to every paper.",
         "Re-evaluation costs Rs 750 a paper.", "Guests leave by 7 pm [see rule 4].", "Attendance below 75% bars a student.",
         "Mess leave is asked for two days before.", "छात्रावास में हीटर मना है।", "Calculators are allowed in Paper II only."]
TITLES = ["Hostel Rules", "Exam  Rules", "Student Handbook [2026]", "Circular 14\nof March", "Notice"]
ASK = ["When do the gates close?", "  What does  re-evaluation cost? ", "Can I bring\na calculator [Casio]?", "मेस की छुट्टी कैसे लें?"]


def shake(text):
    parts = text.split(" ")
    out = parts[0]
    for w in parts[1:]:
        out += rng.choice([" ", " ", " ", "\n", "  ", " \n "]) + w
    return rng.choice(["", " ", "\n"]) + out + rng.choice(["", " ", "\n\n"])


print(t)
for c in range(t):
    m = rng.randint(0 if kind != "big" else n, n)
    pool = RULES if kind != "copies" else RULES[:3]
    ps = []
    for i in range(m):
        r = rng.random()
        if r < (0.3 if kind == "blank" else 0.08):
            text = rng.choice(["", " ", "\n \n"])
        else:
            text = rng.choice(pool)
            if kind == "big" or (kind == "mix" and rng.random() < 0.3):
                text += " Section %d." % rng.randint(1, 60)
            if rng.random() < 0.6:
                text = shake(text)
        ps.append({"id": "%s-%d" % (rng.choice("HEN"), i + 1), "title": rng.choice(TITLES), "page": rng.randint(1, 90), "text": text})
    case = {"question": rng.choice(ASK), "passages": ps, "limit": rng.randint(1, 20 if kind == "big" else 5)}
    print(json.dumps(case).replace("  ", " \\u0020"))
