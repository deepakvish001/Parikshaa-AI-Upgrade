import sys


def locked_changes(motion):
    # Return (result, fewest_changes, answers), one answer for every member in order.
    up, value, need_k, kids = [], [], [], []
    stack = []
    number = 0
    for i, ch in enumerate(motion):
        if ch.isdigit():
            number = number * 10 + int(ch)
            if i + 1 < len(motion) and (motion[i + 1].isdigit() or motion[i + 1] == "("):
                continue
            if stack:
                kids[stack[-1]].append(len(up))
            up.append(0)
            value.append(number)
            need_k.append(0)
            kids.append([])
            number = 0
        elif ch == "(":
            if stack:
                kids[stack[-1]].append(len(up))
            stack.append(len(up))
            up.append(0)
            value.append(0)
            need_k.append(number)
            kids.append([])
            number = 0
        elif ch == ")":
            stack.pop()
    total = len(up)
    huge = 10 ** 9
    cost = [1] * total
    take = [0] * total
    spare = [huge] * total
    for v in range(total - 1, -1, -1):
        if not kids[v]:
            continue
        yes = sum(value[c] for c in kids[v])
        value[v] = 1 if yes >= need_k[v] else 0
        take[v] = yes - need_k[v] + 1 if value[v] else need_k[v] - yes
        same = [c for c in kids[v] if value[c] == value[v]]
        same.sort(key=cost.__getitem__)
        cost[v] = sum(cost[c] for c in same[:take[v]])
        if len(same) > take[v]:
            spare[v] = cost[same[take[v]]]
        kids[v] = same + [c for c in kids[v] if value[c] != value[v]]
    leaves = [v for v in range(total) if not kids[v]]
    slow = []
    for locked in leaves:
        now = [1] * total
        now[locked] = huge
        for v in range(total - 1, -1, -1):
            if kids[v]:
                same = sorted(now[c] for c in kids[v] if value[c] == value[v])
                now[v] = min(huge, sum(same[:take[v]]))
        slow.append(now[0] if now[0] < huge else -1)
    return value[0], cost[0], slow
    limit = [huge] * total
    plus = [0] * total
    answers = []
    for v in range(total):
        if not kids[v]:
            best = limit[v] + plus[v]
            answers.append(best if best < huge // 2 else -1)
            continue
        for rank, c in enumerate(kids[v]):
            if rank < take[v]:
                more = cost[v] - cost[c]
                limit[c], plus[c] = min(spare[v], limit[v] - more), plus[v] + more  # viz: chosen
            else:
                limit[c], plus[c] = 0, cost[0]  # viz: free
    return value[0], cost[0], answers


def main():
    motion = sys.stdin.read().strip()
    result, fewest, answers = locked_changes(motion)
    print(result, fewest)
    print(*answers)


main()
