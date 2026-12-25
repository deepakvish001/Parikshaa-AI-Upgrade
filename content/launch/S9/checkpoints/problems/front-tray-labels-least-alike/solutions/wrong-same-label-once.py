import sys


def tray_costs(w):
    # w is the list of labels. Return the smallest risk for m = 1..n.
    child = [{}]
    ends = [0]
    for word in w:
        node = 0
        for ch in word:
            nxt = child[node].get(ch)
            if nxt is None:
                nxt = len(child)
                child[node][ch] = nxt
                child.append({})
                ends.append(0)
            node = nxt
        ends[node] = 1
    cost = [None] * len(child)
    for node in range(len(child) - 1, -1, -1):
        merged = [0] * ends[node]
        for c in child[node].values():
            merged += cost[c]
            cost[c] = None
        merged.sort()
        if node:
            merged = [v + i for i, v in enumerate(merged)]
        cost[node] = merged  # viz: node
    total = 0
    answer = []
    for i in range(len(w)):
        total += cost[0][min(i, len(cost[0]) - 1)]
        answer.append(total)
    return answer


def main():
    data = sys.stdin.read().split()
    print(*tray_costs(data[1:]))


main()
