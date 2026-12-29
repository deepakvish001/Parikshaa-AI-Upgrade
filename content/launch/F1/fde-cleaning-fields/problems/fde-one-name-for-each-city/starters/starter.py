import json


# TODO: helpers of your own, if you want them


def find_place(city, state, book):
    # TODO: the official city and state, or None where you cannot be sure
    return {"city": city, "state": state}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        places = [find_place(row["city"], row["state"], case["book"]) for row in case["rows"]]
        print(json.dumps({"places": places}, sort_keys=True))


main()
