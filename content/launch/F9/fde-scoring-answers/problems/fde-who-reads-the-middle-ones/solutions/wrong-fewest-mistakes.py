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
    def mistakes(low, high):
        return sum(r["good"] if r["score"] < low else r["score"] >= high and not r["good"] for r in resumes)

    marks = sorted({0, 101} | {r["score"] + d for r in resumes for d in (0, 1)})
    best = min(
        (mistakes(low, high), count[high] - count[low], low, high)
        for low in marks
        for high in marks
        if low <= high and count[high] - count[low] <= room
    )
    _, read, low, high = best
    cost = turned[low] + reading[high] - reading[low] + called[size] - called[high]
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
