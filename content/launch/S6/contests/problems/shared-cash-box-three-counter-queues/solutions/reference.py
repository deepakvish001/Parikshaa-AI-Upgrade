import sys


def min_cash(queues):
    # queues[i] is the list of (c, r) orders of counter i. Return the smallest starting amount.
    blocks = []
    for orders in queues:
        stack = []
        for at in range(len(orders)):
            c, r = orders[at]
            need, net = c, r - c
            key = (0, need) if net >= 0 else (1, -(need + net))
            while stack and key < stack[-1][0]:
                _, first_need, first_net = stack.pop()
                need = max(first_need, need - first_net)  # viz: glue
                net += first_net
                key = (0, need) if net >= 0 else (1, -(need + net))
            stack.append((key, need, net))
        blocks.extend(stack)
    blocks.sort(key=lambda block: block[0])
    start = 0
    change = 0
    for j in range(len(blocks)):
        _, need, net = blocks[j]
        start = max(start, need - change)  # viz: take
        change += net
    return start


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    at = 1
    queues = []
    for _ in range(data[0]):
        end = at + 1 + 2 * data[at]
        queues.append(list(zip(data[at + 1:end:2], data[at + 2:end:2])))
        at = end
    print(min_cash(queues))


main()
