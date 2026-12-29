import json


def merge_alike(parts, share):
    kept = []
    for part in parts:
        words = [w.strip(".,;:()").lower() for w in part["text"].split()]
        words = ["*" if w == part["model"].lower() else w for w in words if w]
        numbers = [w for w in words if any(c in "0123456789" for c in w)]
        runs = {tuple(words[k:k + 3]) for k in range(max(1, len(words) - 2))}
        for place, (entry, its_numbers, its_runs) in enumerate(kept):
            if numbers == its_numbers and 100 * len(runs & its_runs) >= share * len(runs | its_runs):
                kept[place] = (entry, numbers, runs)
                entry["also"].append(part["id"])
                if part["model"] not in entry["models"]:
                    entry["models"].append(part["model"])
                break
        else:
            kept.append(({"id": part["id"], "also": [], "models": [part["model"]]}, numbers, runs))
    return [entry for entry, _, _ in kept]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(merge_alike(case["parts"], case["share"]), sort_keys=True))


main()
