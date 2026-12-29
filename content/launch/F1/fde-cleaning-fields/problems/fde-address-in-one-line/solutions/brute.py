import json

DIGITS = "0123456789"


def pin_at(line):
    for i in range(len(line) - 1, -1, -1):
        if line[i] not in "123456789" or (i > 0 and line[i - 1] in DIGITS):
            continue
        for size in (6, 7):
            got = line[i:i + size]
            if size == 7 and got[3:4] == " ":
                got = got[:3] + got[4:]
            after = line[i + size:i + size + 1]
            if len(got) == 6 and all(ch in DIGITS for ch in got) and (after == "" or after not in DIGITS):
                return i, i + size, got
    return None


def tidy(part):
    while part and part[0] in " -:.":
        part = part[1:]
    while part and part[-1] in " -:.":
        part = part[:-1]
    return " ".join(w for w in part.split(" ") if w)


def without_word(head):
    low = head.lower()
    end = len(low)
    while end > 0 and low[end - 1] in " :-.":
        end -= 1
    for word in ("pin", "code"):
        if low[:end].endswith(word):
            start = end - len(word)
            if word == "code":
                while start > 0 and low[start - 1] == " ":
                    start -= 1
                if not low[:start].endswith("pin"):
                    return head
                start -= 3
            if start == 0 or not low[start - 1].isalnum():
                return head[:start]
    return head


def one(line, book):
    found = pin_at(line)
    pin = city = state = None
    if found:
        a, b, pin = found
        line = without_word(line[:a]) + "," + line[b:]
        if pin[:3] in book:
            city, state = book[pin[:3]]["city"], book[pin[:3]]["state"]
    parts = [p for p in map(tidy, line.split(",")) if p]
    agrees = False
    for name in (city, state):
        for i in reversed(range(len(parts))):
            if name is not None and parts[i].lower() == name.lower():
                del parts[i]
                agrees = agrees or name is city
                break
    return {"street": ", ".join(parts), "city": city, "state": state, "pin": pin, "agrees": agrees}


for _ in range(int(input())):
    case = json.loads(input())
    for line in case["lines"]:
        print(json.dumps(one(line, case["book"]), sort_keys=True, ensure_ascii=False))
