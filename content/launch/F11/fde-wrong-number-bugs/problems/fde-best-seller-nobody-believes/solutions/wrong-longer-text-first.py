import json


def pieces(text):
    """The till's text as a whole number: " 1,240 " gives 1240. This helper is right."""
    return int(text.replace(",", "").strip())


def shown(n):
    """A whole number as the message shows it: 1240 gives "1,240". This helper is right."""
    return f"{n:,}"


def best_sellers(rows, top):
    sold = {}
    for row in rows:
        sold[row["item"]] = sold.get(row["item"], 0) + pieces(row["qty"])
    order = sorted(sorted(sold), key=lambda item: (len(shown(sold[item])), shown(sold[item])), reverse=True)
    return [[item, shown(sold[item])] for item in order[:top]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(best_sellers(case["rows"], case["top"])))


main()
