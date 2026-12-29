import json


def take_out(call):
    # TODO: replace the personal words, leave the rest
    return call["text"]


def main():
    for _ in range(int(input())):
        print(json.dumps(take_out(json.loads(input()))))


main()
