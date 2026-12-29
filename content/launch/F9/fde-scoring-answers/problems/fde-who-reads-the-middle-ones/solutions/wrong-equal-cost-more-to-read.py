import json


def choose_lines(resumes, costs, room):
    size = 102
    turned, called, reading, count = ([0] * (size + 1) for _ in range(4))
    for r in resumes:
        at, price = r["score"] + 1, costs[r["role"]]
        turned[at] += price["missed"] if r["good"] else 0
        called[at] += 0 if r["good"] else price["wasted"]
        reading[at] += price["read"]
        count[at] += 1
    for sums in (turned, called, reading, count):
        for i in range(1, size + 1):
            sums[i] += sums[i - 1]
    best = min(
        (turned[low] + reading[high] - reading[low] + called[size] - called[high], count[high] - count[low], low, high)
        for low in range(size)
        for high in range(low, size)
        if count[high] - count[low] <= room
    )
    cost, read, low, high = min(
        (turned[low] + reading[high] - reading[low] + called[size] - called[high], low, high, count[high] - count[low])
        for low in range(size)
        for high in range(low, size)
        if count[high] - count[low] <= room
    )
    read, low, high = high, read, low
    return {
        "low": low, "high": high, "cost": cost, "read": read,
        "missed": sum(r["good"] and r["score"] < low for r in resumes),
        "wasted": sum(not r["good"] and r["score"] >= high for r in resumes),
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(choose_lines(case["resumes"], case["costs"], case["room"]), sort_keys=True))


main()
