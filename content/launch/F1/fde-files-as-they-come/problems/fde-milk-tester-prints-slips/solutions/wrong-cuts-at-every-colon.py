import json


def read_slips(text):
    slips, slip = [], {}
    for line in text.split("\n"):
        line = line.strip()
        if line == "":
            if slip:
                slips.append(slip)
            slip = {}
        elif ":" in line:
            key, value = line.split(":")[:2]
            slip[key.strip()] = value.strip()
    if slip:
        slips.append(slip)
    return slips


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_slips(case["text"]), sort_keys=True))


main()
