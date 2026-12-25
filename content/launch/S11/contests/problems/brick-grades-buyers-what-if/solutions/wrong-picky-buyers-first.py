import sys
from operator import add, sub


def what_if(k, stock, buyers, questions):
    # buyers holds (mask, need), questions holds (g, v). Return the list of answers.
    size = 1 << k
    inside = [0] * size
    total = 0
    for mask, need in buyers:
        inside[mask] += need
        total += need
    for g in range(k):
        h = 1 << g
        for start in range(0, size, 2 * h):
            inside[start + h:start + 2 * h] = map(add, inside[start + h:start + 2 * h], inside[start:start + h])
    have = [0]
    for s in stock:
        have += [x + s for x in have]
    value = [total + x for x in map(sub, have, inside)]
    without = [0] * k
    with_it = [0] * k
    for g in range(k):
        h = 1 << g
        low = min(min(value[start:start + h]) for start in range(0, size, 2 * h))
        high = min(min(value[start + h:start + 2 * h]) for start in range(0, size, 2 * h))
        with_it[g] = high - stock[g]
        without[g] = low  # viz: split
    answers = []
    for g, v in questions:
        left = stock[:]
        left[g] = v
        sold = 0
        for mask, want in sorted(buyers, key=lambda b: bin(b[0]).count("1")):
            for b in range(k):
                if mask >> b & 1 and want:
                    take = min(want, left[b])
                    left[b] -= take
                    want -= take
                    sold += take
        answers.append(sold)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, n, q = data[:3]
    stock = data[3:3 + k]
    at = 3 + k
    buyers = list(zip(data[at:at + 2 * n:2], data[at + 1:at + 2 * n:2]))
    at += 2 * n
    questions = list(zip(data[at:at + 2 * q:2], data[at + 1:at + 2 * q:2]))
    print("\n".join(map(str, what_if(k, stock, buyers, questions))))


main()
