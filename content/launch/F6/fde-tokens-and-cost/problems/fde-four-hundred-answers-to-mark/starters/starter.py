import json


def pack(answers, head, max_input, each_out, max_output):
    # TODO: your code here
    return {"bundles": [], "blank": [], "teacher": [], "saved": 0}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(pack(c["answers"], c["head"], c["max_input"], c["each_out"], c["max_output"]), sort_keys=True))


main()
