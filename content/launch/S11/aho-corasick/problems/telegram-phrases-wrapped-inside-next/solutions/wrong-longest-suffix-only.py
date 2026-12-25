import sys


def best_bundle(words, fee):
    kids, price, parent = [{}], [0], [0]
    for word, cost in zip(words, fee):
        u = 0
        for ch in word:
            v = kids[u].get(ch)
            if v is None:
                v = kids[u][ch] = len(kids)
                kids.append({})
                price.append(0)
                parent.append(u)
            u = v
        price[u] = cost
    size = len(kids)
    fail = [0] * size
    ending = [0] * size  # best bundle whose last greeting is a suffix of the node
    inside = [0] * size  # best bundle ending before the node's last letter, not at the start
    answer = 0
    order = [0]
    for u in order:
        for ch, v in kids[u].items():
            f = fail[u]
            while f and ch not in kids[f]:
                f = fail[f]
            fail[v] = kids[f].get(ch, 0) if u else 0
            order.append(v)
        if u == 0:
            continue
        p, f = parent[u], fail[u]
        inside[u] = max(inside[p], ending[f])
        total = price[u] + inside[p] if price[u] else 0  # viz: node
        ending[u] = total if price[u] else ending[f]
        answer = max(answer, total)
    return answer


def main():
    data = sys.stdin.read().split()
    print(best_bundle(data[1::2], [int(x) for x in data[2::2]]))


main()
