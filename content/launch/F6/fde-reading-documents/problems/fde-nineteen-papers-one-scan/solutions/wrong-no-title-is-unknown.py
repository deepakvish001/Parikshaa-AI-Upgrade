import json


def kinds_of(pages, titles):
    kinds, last = [], "unknown"
    for page in pages:
        head = [line for line in page if line.strip()][:3]
        last = "unknown"
        for line in head:
            plain = "".join(c if c.isalnum() else " " for c in line.lower())
            plain = " " + " ".join(plain.split()) + " "
            found = []
            for kind, phrases in titles.items():
                for phrase in phrases:
                    at = plain.find(" " + phrase + " ")
                    if at >= 0:
                        found.append((-len(phrase), at, kind))
            if found:
                last = min(found)[2]
                break
        kinds.append(last)
    return kinds


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(kinds_of(case["pages"], case["titles"]), sort_keys=True))


main()
