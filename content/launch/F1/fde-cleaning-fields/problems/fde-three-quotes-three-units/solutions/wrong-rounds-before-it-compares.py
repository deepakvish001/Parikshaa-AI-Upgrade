import json


def scaled(text, places):
    """The number in text, times 10 ** places, as a whole number."""
    whole, _, part = text.partition(".")
    return int(whole + part.ljust(places, "0"))


def grams(pack):
    text = pack.lower().replace(" ", "")
    unit = text.lstrip("0123456789.")
    number = text[:len(text) - len(unit)]
    return scaled(number, 3) if unit in ("kg", "kgs") else int(number)


def paise(price):
    text = price.lower().replace(" ", "")
    if text.endswith("paise"):
        return int(text[:-5])
    return scaled(text.removeprefix("₹").removeprefix("rs"), 2)


def best_quote(quotes):
    best = None
    for q in quotes:
        p, g = paise(q["price"]), grams(q["pack"])
        if best is None or (2 * p * 1000 + g) // (2 * g) < (2 * best[0] * 1000 + best[1]) // (2 * best[1]):
            best = (p, g, q["supplier"])
    p, g, supplier = best
    return {"supplier": supplier, "paise_per_kg": (2 * p * 1000 + g) // (2 * g)}


def main():
    for _ in range(int(input())):
        print(json.dumps(best_quote(json.loads(input())["quotes"]), sort_keys=True, ensure_ascii=False))


main()
