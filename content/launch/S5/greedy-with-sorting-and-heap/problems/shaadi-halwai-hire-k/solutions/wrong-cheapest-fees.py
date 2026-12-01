import sys


def least_cost(arrive, fee, k, rent):
    # Wrong: hires the k cheapest halwais and only then looks at the rent.
    # A cheap halwai who arrives very late makes the tent rent huge.
    order = sorted(range(len(arrive)), key=lambda i: fee[i])[:k]
    return rent * max(arrive[i] for i in order) + sum(fee[i] for i in order)


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k, rent = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    arrive = [0] * n
    fee = [0] * n
    for i in range(n):
        arrive[i] = int(data[pos])
        fee[i] = int(data[pos + 1])
        pos += 2
    out.append(str(least_cost(arrive, fee, k, rent)))
sys.stdout.write("\n".join(out) + "\n")
