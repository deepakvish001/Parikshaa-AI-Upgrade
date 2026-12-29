import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TEXT = ["Dry the seat.", "Use oil.", "Tighten crosswise.", "Values for 20 °C.", "Table salt harms the seal.", "Table 9 is on the next page.", "Look for leaks after an hour.", "a | b", "ठीक है"]
CAPTION = ["Table 4: cover, TR-20", "Table 5: Nm", "Table 9", "Tables follow", "table 6: seal"]
print(t)
for _ in range(t):
    lines, limit = [], rng.randint(0, n)
    while len(lines) < limit:
        x = rng.random()
        if x < (0.3 if kind in ("tables", "exact") else 0.55):
            lines.append(rng.choice(TEXT))
            continue
        if lines and lines[-1].startswith("|"):
            lines.append(rng.choice(TEXT + CAPTION[:2]))
        elif rng.random() < 0.6:
            lines.append(rng.choice(CAPTION))
        lines.append(rng.choice(["| screw | Nm |", "| oil | litres | °C |", "|a|b|"]))
        for _ in range(rng.randint(1, (4 if kind == "exact" else 7) if n < 40 else 30)):
            lines.append(rng.choice(["| M8 | 25 |", "| M10 | 49 |", "| M12 | 85 |", "|1|2|", "| gear box, both sides | 1.4 | 80 |"]))
    lines = lines[:120]
    while len(lines) > 1 and lines[-1].startswith("|") and not lines[-2].startswith("|"):
        lines.pop()
    if len(lines) == 1 and lines[0].startswith("|"):
        lines = []
    size = rng.randint(1, 160) if n < 40 else rng.randint(60, 700)
    if kind == "small":
        size = rng.randint(1, 45)
    if kind == "exact" and lines:
        a = rng.randrange(len(lines))
        size = max(1, len("".join(lines[a:a + rng.randint(2, 8)])) - rng.choice([0, 0, 1]))
    print(json.dumps({"lines": lines, "size": size}))
