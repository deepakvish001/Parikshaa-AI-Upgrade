import sys


def kth_prizes(coupons, visitors):
    # visitors is a list of (x, k). Return the prize of each visitor.
    size = 30 * len(coupons) + 2
    child = [0] * (2 * size)
    below = [0] * size
    nodes = 1
    held = 0
    for c in coupons:
        node = 1
        for b in range(29, -1, -1):
            slot = 2 * node + ((c >> b) & 1)
            if not child[slot]:
                nodes += 1
                child[slot] = nodes
            node = child[slot]
            below[node] += 1
        held += 1  # viz: add
    answer = []
    for x, k in visitors:
        node, prize, left = 1, 0, k
        for b in range(29, -1, -1):
            bit = (x >> b) & 1
            high = child[2 * node + (bit ^ 1)]
            if below[high] > left and high:
                node = high
                prize |= 1 << b
            else:
                left -= below[high]
                node = child[2 * node + bit] or high
        answer.append(prize)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    coupons = [int(v) for v in data[2:2 + n]]
    visitors = [(int(data[2 + n + 2 * i]), int(data[3 + n + 2 * i])) for i in range(q)]
    for prize in kth_prizes(coupons, visitors):
        print(prize)


main()
