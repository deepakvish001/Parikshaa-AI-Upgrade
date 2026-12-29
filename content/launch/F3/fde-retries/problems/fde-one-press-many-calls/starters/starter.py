import json


def one_press(layers):
    # TODO: what does one press do when the courier never answers?
    return {"calls": sum(x["tries"] for x in layers), "failed_at": 0, "late": 0, "most_open": 1}


def main():
    for _ in range(int(input())):
        print(json.dumps(one_press(json.loads(input())), sort_keys=True))


main()
