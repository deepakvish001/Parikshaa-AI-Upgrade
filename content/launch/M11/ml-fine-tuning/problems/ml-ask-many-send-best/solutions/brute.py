import sys
import math


def one_more(q, rewards, p):
    new = [0.0] * len(q)
    for i in range(len(q)):
        for j in range(len(q)):
            if rewards[j] > rewards[i]:
                new[j] += q[i] * p[j]
            else:
                new[i] += q[i] * p[j]
    return new


def mean(q, rewards):
    return sum(a * b for a, b in zip(q, rewards))


def best_of(rewards, weights, n, mark):
    total = sum(weights)
    p = [w / total for w in weights]
    q = p[:]
    for _ in range(n - 1):
        q = one_more(q, rewards, p)
    kl = sum(a * math.log(a / b) for a, b in zip(q, p) if a > 0)
    can = [r for r, w in zip(rewards, weights) if w > 0]
    least = 0
    if mark < max(can):
        now, least = p[:], 1
        while mean(now, rewards) < mark:
            now = one_more(now, rewards, p)
            least += 1
    return q, mean(q, rewards), kl, least


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, mark = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rewards = [int(x) for x in data[at:at + m]]
        at += m
        weights = [int(x) for x in data[at:at + m]]
        at += m
        q, value, kl, least = best_of(rewards, weights, n, mark)
        print(" ".join("%.9f" % x for x in q))
        print("%.9f %.9f %d" % (value, kl, least))


main()
