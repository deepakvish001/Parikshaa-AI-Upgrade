import sys


def make_rule(word, k):
    if word == "add":
        return lambda x: x + k
    if word == "less":
        return lambda x: max(0, x - k)
    if word == "cap":
        return lambda x: min(x, k)
    return lambda x: x * 2


def settle(rules, fine):
    result = fine
    for rule in rules:
        result = rule(fine)
    return result


def main():
    t = sys.stdin.read().split()
    n = int(t[0])
    made = [make_rule(t[1 + 2 * i], int(t[2 + 2 * i])) for i in range(n)]
    p = 1 + 2 * n
    q = int(t[p])
    p += 1
    for _ in range(q):
        fine, m = int(t[p]), int(t[p + 1])
        p += 2
        chosen = [made[int(x) - 1] for x in t[p:p + m]]
        p += m
        keep = list(chosen)
        print(settle(chosen, fine))
        if chosen != keep:
            print("the rule list was changed")


main()
