import json


def pack(case):
    head, top, each, most = case["head"], case["max_input"], case["each_out"], case["max_output"]
    blank = [i for i, n in case["answers"] if n == 0]
    teacher = [i for i, n in case["answers"] if n > top - head]
    left = [(i, n) for i, n in case["answers"] if 0 < n <= top - head]
    sent, bundles = len(left), []
    while left:
        k = 1
        while k < len(left) and head + sum(n for _, n in left[:k + 1]) <= top and each * (k + 1) <= most:
            k += 1
        bundles.append([i for i, _ in left[:k]])
        left = left[k:]
    before = sum(head for _ in range(sent))
    return {"bundles": bundles, "blank": blank, "teacher": teacher, "saved": before - sum(head for _ in bundles)}


for _ in range(int(input())):
    print(json.dumps(pack(json.loads(input())), sort_keys=True))
