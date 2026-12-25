import sys


def whistle_plan(n, queue):
    # queue lists the tokens from front to back. Return the list of group strings.
    place = [0] * (n + 1)
    for i, v in enumerate(queue):
        place[v] = i
    block = [0] * (n + 1)
    for v in range(2, n + 1):
        block[v] = block[v - 1] + (1 if place[v] < place[v - 1] else 0)  # viz: scan
    plan = []
    bit = 0
    drops = sum(1 for i in range(1, n) if queue[i] < queue[i - 1])
    while drops >> bit:
        plan.append("".join("1" if block[v] >> bit & 1 else "0" for v in range(1, n + 1)))  # viz: call
        bit += 1
    return plan


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    queue = [int(x) for x in data[1:]]
    plan = whistle_plan(n, queue)
    print(len(plan))
    for group in plan:
        print(group)


main()
