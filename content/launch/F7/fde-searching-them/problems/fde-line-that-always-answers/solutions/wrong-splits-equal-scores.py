import json


def answer_or_admit(marked, wrong_cost, miss_cost, asks, most):
    change = {}
    for score, good in marked:
        change[score] = change.get(score, 0) + (-miss_cost if good else wrong_cost)
    cost = sum(miss_cost for _, good in marked if good)
    bar, best = None, cost
    for score, good in sorted(marked, key=lambda m: (-m[0], not m[1])):
        cost += -miss_cost if good else wrong_cost
        if cost < best:
            bar, best = score, cost
    replies = []
    for ask in asks:
        fit = sorted((-score, i) for i, score in ask if bar is not None and score >= bar)
        replies.append([i for _, i in fit[:most]])
    return {"bar": bar, "cost": best, "replies": replies}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = answer_or_admit(case["marked"], case["wrong_cost"], case["miss_cost"], case["asks"], case["most"])
        print(json.dumps(got, sort_keys=True))


main()
