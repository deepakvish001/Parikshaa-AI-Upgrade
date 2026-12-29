import json


def open_answer(body, length):
    got = len(body.encode("utf-8"))
    if length is not None and got < length:
        return {"kind": "cut", "got": got, "of": length}
    clean = body.removeprefix("\ufeff").strip()
    if not clean:
        return {"kind": "empty"}
    if clean[0] == "<":
        low = clean.lower()
        begin = low.find("<title>")
        end = low.find("</title>", begin + 7)
        title = ""
        if begin >= 0 and end >= 0:
            title = " ".join(clean[begin + 7:end].split())
        return {"kind": "page", "title": title or None}
    value = clean
    for _ in range(2):
        try:
            value = json.loads(value)
        except ValueError:
            break
        if isinstance(value, (dict, list)):
            return {"kind": "data", "data": value}
        if not isinstance(value, str):
            break
    return {"kind": "broken", "start": clean[:30]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(open_answer(case["body"], case["length"]), sort_keys=True))


main()
