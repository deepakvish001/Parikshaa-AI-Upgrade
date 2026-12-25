import sys


def grant_requests(n, rules, requests):
    # rules: list of pairs (u, v), at least one must come true. +i is red, -i is blue.
    # Return the string of 1 and 0, or "NO".
    forced = [[] for _ in range(2 * n)]
    for u, v in rules:
        a = 2 * (abs(u) - 1) + (u < 0)
        b = 2 * (abs(v) - 1) + (v < 0)
        forced[a ^ 1].append(b)
        forced[b ^ 1].append(a)
    colour = [-1] * n

    def fix(start):
        if colour[start >> 1] >= 0:
            return colour[start >> 1] == start & 1
        colour[start >> 1] = start & 1
        trail = [start]
        for a in [start]:
            for b in forced[a]:
                if colour[b >> 1] < 0:
                    colour[b >> 1] = b & 1
                    trail.append(b)
                elif colour[b >> 1] != b & 1:
                    for x in trail:
                        colour[x >> 1] = -1
                    return False
        return True

    answers = []
    for w in requests:
        lit = 2 * (abs(w) - 1) + (w < 0)
        granted = fix(lit)  # viz: ask
        answers.append("1" if granted else "0")
        if not granted and not fix(lit ^ 1):
            return "NO"
    for i in range(n):
        if colour[i] < 0 and not fix(2 * i) and not fix(2 * i + 1):
            return "NO"
    return "".join(answers)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rules = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(grant_requests(n, rules, data[3 + 2 * m:]))


main()
