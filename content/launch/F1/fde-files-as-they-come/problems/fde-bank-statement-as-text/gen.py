import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
first = ["MILK SALE CITY DEPOT", "FEED BILL", "PAYOUT MEMBERS", "", "CASH", "REFUND 20.00 DR", "05/11/2026", "INTEREST"]
more = ["UTR 88123", "BILLS OF", "28/10/2026 AND LATER", "01/11/2026", "FEE 20.00 DR", "Page 3 of register", "BY  ORDER OF   ASHA", "JOS\u00c9 K", "250.00 CR", "Date of bill 4", "Page 12", "* NOTE"]
sly = ["28/10/2026 AND LATER", "01/11/2026", "FEE 20.00 DR", "Page 3 of register", "30/10/2026 7,000.00"]


def amount():
    return rng.choice(["18,400.00", "7,250.50", "500.00", "1,00,000.00", "0.50"]) + rng.choice([" ", " ", "  "]) + rng.choice(["CR", "DR"])


print(t)
for _ in range(t):
    out = []
    if rng.random() < 0.7:
        out += ["Account 4471, Dairy Cooperative"][: rng.randint(0, 1)] + ["Date        Particulars              Amount"]
    page = 1
    for i in range(rng.randint(0, n)):
        lines = ["%02d/11/2026  %s   %s" % (rng.randint(1, 30), rng.choice(first).ljust(rng.choice([0, 22])), amount())]
        for _ in range(rng.choice([0, 0, 1, 2, 3])):
            lines.append(rng.choice(["", "            ", " "]) + rng.choice(sly if kind == "sly" else more) + rng.choice(["", "  "]))
        for line in lines:
            out.append(line)
            if rng.random() < (0.45 if kind == "pages" else 0.12):
                out += rng.choice([[], [""]]) + ["Page %d of 9" % page] + rng.choice([[], ["", ""]]) + rng.choice([["Date        Particulars              Amount"], []])
                page += 1
            elif rng.random() < 0.08:
                out.append(rng.choice(["", "   "]))
    if rng.random() < (0.9 if kind == "tail" else 0.4):
        out += [rng.choice(["*** END OF STATEMENT ***", "***", "  *** END"])]
        out += rng.choice([[], ["Please keep this paper."], ["05/12/2026  NEXT STATEMENT  1.00 CR"], ["Page 9 of 9", "Thank you"]])
    print(json.dumps({"text": "\n".join(out) + rng.choice(["", "\n"])}))
