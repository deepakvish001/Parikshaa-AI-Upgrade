import json


def profile(cells, first_row, empty_words, rare):
    # TODO: describe the column before anyone writes a rule for it
    return {"filled": 0, "empty": 0, "different": 0, "spaced": 0, "shapes": [], "look": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(profile(case["cells"], case["first_row"], case["empty_words"], case["rare"]), sort_keys=True))


main()
