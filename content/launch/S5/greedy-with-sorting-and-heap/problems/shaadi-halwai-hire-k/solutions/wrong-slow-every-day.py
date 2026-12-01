import sys


def least_cost(arrive, fee, k, rent):
    # Correct but slow: for every halwai as the last to arrive, sort the fees of everyone who
    # arrives by then and add the k smallest. O(n^2 log n): far too slow for 50000 halwais.
    order = sorted(range(len(arrive)), key=lambda i: arrive[i])
    best = -1
    for j in range(k - 1, len(order)):
        fees = sorted(fee[order[i]] for i in range(j + 1))
        cost = rent * arrive[order[j]] + sum(fees[:k])
        if best < 0 or cost < best:
            best = cost
    return best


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
