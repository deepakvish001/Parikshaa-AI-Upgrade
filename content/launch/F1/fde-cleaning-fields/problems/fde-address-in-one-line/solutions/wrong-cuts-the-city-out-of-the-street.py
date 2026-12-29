import json
import re


def split_address(line, book):
    pin = None
    found = list(re.finditer(r"(?<![0-9])[1-9][0-9]{2} ?[0-9]{3}(?![0-9])", line))
    if found:
        pin = found[-1].group().replace(" ", "")
        before = re.sub(r"\bpin( *code)?[ :.\-]*$", "", line[:found[-1].start()], flags=re.IGNORECASE)
        line = before + "," + line[found[-1].end():]
    parts = [" ".join(p.split()).strip(" -:.") for p in line.split(",")]
    parts = [p for p in parts if p]
    place = book.get((pin or "")[:3], {"city": None, "state": None})

    def take(name):
        for i in range(len(parts) - 1, -1, -1):
            if name is not None and name.lower() in parts[i].lower():
                parts[i] = re.sub(re.escape(name), "", parts[i], flags=re.IGNORECASE).strip(" -:.")
                if not parts[i]:
                    parts.pop(i)
                return True
        return False

    agrees = take(place["city"])
    take(place["state"])
    return {"street": ", ".join(parts), "city": place["city"], "state": place["state"], "pin": pin, "agrees": agrees}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for line in case["lines"]:
            print(json.dumps(split_address(line, case["book"]), sort_keys=True, ensure_ascii=False))


main()
