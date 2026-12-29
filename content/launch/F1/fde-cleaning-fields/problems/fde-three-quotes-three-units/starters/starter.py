import json


# TODO: helpers of your own, if you want them


def best_quote(quotes):
    # TODO: the cheapest per kilogram
    return {"supplier": quotes[0]["supplier"], "paise_per_kg": 0}


def main():
    for _ in range(int(input())):
        print(json.dumps(best_quote(json.loads(input())["quotes"]), sort_keys=True, ensure_ascii=False))


main()
