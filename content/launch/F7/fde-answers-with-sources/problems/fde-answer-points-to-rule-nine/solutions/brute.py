import json


def read_mark(text, i):
    end = text.find("]", i)
    if end < 0:
        return None
    nums = []
    for bit in text[i + 1:end].split(","):
        bit = bit.strip(" ")
        if bit == "" or any(ch not in "0123456789" for ch in bit):
            return None
        nums.append(int(bit))
    return end + 1, nums


for _ in range(int(input())):
    case = json.loads(input())
    text, count = case["answer"], case["count"]
    out, order, odd, i = "", [], [], 0
    while i < len(text):
        mark = read_mark(text, i) if text[i] == "[" else None
        if mark is None:
            out += text[i]
            i += 1
            continue
        i, nums = mark
        good = []
        for x in nums:
            if 1 <= x <= count:
                if x not in order:
                    order.append(x)
                if order.index(x) + 1 not in good:
                    good.append(order.index(x) + 1)
            elif x not in odd:
                odd.append(x)
        if good:
            out += str(good)
        else:
            # a space can stand here only if it stood in the answer: marks never end in one
            while out.endswith(" "):
                out = out[:-1]
    print(json.dumps({"answer": out, "sources": order, "unreal": sorted(odd)}, sort_keys=True))
