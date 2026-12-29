import json

PLAIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.~"

for _ in range(int(input())):
    case = json.loads(input())
    book, start = case["book"], case["start"]
    link = book["folder"]
    for ch in book["file"]:
        link += ch if ch in PLAIN else "".join("%" + format(b, "02X") for b in ch.encode("utf-8"))
    label = None
    begins = book["pages"]
    if begins:
        ends = begins[1:] + [10 ** 9]
        page = [i + 1 for i in range(len(begins)) if begins[i] <= start < ends[i]]
        assert len(page) == 1
        link += "#page=" + str(page[0])
        printed = list(range(1, len(begins) + 1 - book["front"]))
        names = ["front page %d" % (i + 1) for i in range(book["front"])] + ["page %d" % x for x in printed]
        label = names[page[0] - 1]
    print(json.dumps({"link": link, "label": label}, sort_keys=True))
