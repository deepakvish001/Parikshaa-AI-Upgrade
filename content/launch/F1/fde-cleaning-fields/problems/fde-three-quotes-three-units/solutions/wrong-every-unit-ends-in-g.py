import json


def scaled(text, places):
    """The number in text, times 10 ** places, as a whole number."""
    whole, _, part = text.partition(".")
    return int(whole + part.ljust(places, "0"))


def grams(pack):
    text = pack.lower().replace(" ", "")
    unit = text.lstrip("0123456789.")
    number = text[:len(text) - len(unit)]
    if unit.endswith(("g", "gs", "gm", "gms", "gram", "grams")):
        return max(1, int(float(number)))
    return scaled(number, 3)


def paise(price):
    text = price.lower().replace(" ", "")
    if text.endswith("paise"):
        return int(text[:-5])
    return scaled(text.removeprefix("₹").removeprefix("rs"), 2)


def best_quote(quotes):
    best = None
    for q in quotes:
        p, g = paise(q["price"]), grams(q["pack"])
        if best is None or p * best[1] < best[0] * g:
            best = (p, g, q["supplier"])
    p, g, supplier = best
    return {"supplier": supplier, "paise_per_kg": (2 * p * 1000 + g) // (2 * g)}


def main():
    for _ in range(int(input())):
        print(json.dumps(best_quote(json.loads(input())["quotes"]), sort_keys=True, ensure_ascii=False))


main()
