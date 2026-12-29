import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SAID = {
    "to": [("Goa", "to Goa"), ("Leh", "trip to LEH"), ("Kochi", "Kochi please"), ("जयपुर", "जयपुर जाना है")],
    "nights": [(2, "for 2 nights"), (5, "five nights"), (1, "just one night")],
    "children": [(0, "no children"), (2, "2 kids"), (0, "without kids")],
    "breakfast": [(False, "no breakfast"), (True, "with breakfast")],
    "date": [("2027-03-04", "on 4 March"), ("2027-01-15", "15 Jan 2027")],
    "name": [("Zoë Dias", "I am Zoë Dias"), ("Unknown Rao", "my name is Unknown Rao")],
    "travellers": [(3, "we are three"), (12, "group of 12")],
    "phone": [("0", "press 0"), ("98-1", "call 98-1")],
}
GUESS = [None, "", "unknown", "N/A", " Not given ", "UNKNOWN", "Mumbai", 1, 0, False, "2027-01-01", "not  given"]
print(t)
for _ in range(t):
    names = rng.sample(list(SAID), rng.randint(0, min(n, len(SAID))))
    bits, answer = [rng.choice(["Hi,", "Hello", "Namaste ji", ""])], {}
    for name in names:
        value, words = rng.choice(SAID[name])
        x = rng.random()
        if x < 0.6:
            bits.append(words)
            quote = words
            if kind == "spaces" or rng.random() < 0.3:
                quote = rng.choice([quote.upper(), quote.lower(), " " + quote, quote.replace(" ", "  "), quote.replace(" ", "\n", 1), quote + " \n"])
            if rng.random() < 0.15:
                value = rng.choice(GUESS)
        else:
            value = rng.choice(GUESS if rng.random() < 0.5 else [value])
            quote = rng.choice([None, "", "  ", words, "as usual"] if kind != "blank" else ["", " ", "\n", None])
        answer[name] = {"value": value, "quote": quote}
        if rng.random() < 0.06:
            del answer[name]
    message = rng.choice([" ", ", ", "\n", "  "]).join(bits)
    if rng.random() < 0.2:
        message = message.upper()
    required = rng.sample(list(SAID), rng.randint(0, min(n, len(SAID))))
    print(json.dumps({"message": message, "answer": answer, "required": required}, ensure_ascii=False).replace("  ", " \\u0020"))
