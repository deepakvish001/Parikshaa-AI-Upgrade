import sys


def mix_of(group, k):
    if not group:
        return 0.0
    squares = 0
    for c in range(k):
        squares += group.count(c) ** 2
    return 1 - squares / len(group) ** 2


def best_cut(age, fault, k, min_part):
    ages = sorted(set(age))
    tried = []
    for a, b in zip(ages, ages[1:]):
        cut = (a + b) / 2
        small = [f for x, f in zip(age, fault) if x <= cut]
        large = [f for x, f in zip(age, fault) if x > cut]
        if len(small) >= min_part and len(large) >= min_part:
            score = (len(small) * mix_of(small, k) + len(large) * mix_of(large, k)) / len(age)
            tried.append((cut, score))
    if not tried:
        return -1, mix_of(fault, k)
    least = min(score for _, score in tried)
    for cut, score in tried:
        if score <= least + 1e-9:
            return cut, score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, min_part = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        age = [float(v) for v in data[at:at + n]]
        at += n
        fault = [int(v) for v in data[at:at + n]]
        at += n
        print("%.6f %.6f" % best_cut(age, fault, k, min_part))


main()
