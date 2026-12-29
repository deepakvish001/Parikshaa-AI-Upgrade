import json


def profile(cells, first_row, empty_words, rare):
    kept, spaced, shapes = [], 0, {}
    for number, cell in enumerate(cells, first_row):
        text = "" if cell is None else str(cell)
        value = text.strip()
        if not value or value.lower() in empty_words:
            continue
        spaced += value != text
        shape = ""
        for c in value:
            if c > "\x7f":
                shape += "*"
            elif c.isdigit():
                shape += "9"
            elif c.isalpha():
                shape += "A" if c.isupper() else "a"
            else:
                shape += c
        kept.append((number, value, shape))
        shapes.setdefault(shape, [shape, 0, value])[1] += 1
    filled = len(kept)
    return {
        "filled": filled,
        "empty": len(cells) - filled,
        "different": len({value for _, value, _ in kept}),
        "spaced": spaced,
        "shapes": sorted(shapes.values(), key=lambda s: (-s[1], s[0])),
        "look": [number for number, _, shape in kept if shapes[shape][1] * 100 < rare * len(cells)],
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(profile(case["cells"], case["first_row"], case["empty_words"], case["rare"]), sort_keys=True))


main()
