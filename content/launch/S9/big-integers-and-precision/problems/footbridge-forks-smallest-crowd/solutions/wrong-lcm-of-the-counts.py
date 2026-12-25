import sys


def smallest_crowd(n, parent):
    # parent[i] is the point before point i, for i = 2..n. Return the number.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    least = [0] * (n + 1)
    for p in range(2, n + 1):
        if not least[p]:
            for m in range(p, n + 1, p):
                if not least[m]:
                    least[m] = p
    used, best = [0] * (n + 1), [0] * (n + 1)
    stack = [1]
    while stack:
        v = stack.pop()
        leaving = v < 0
        v = abs(v)
        c = len(kids[v])
        while c > 1:
            p = least[c]
            times = 0
            while c % p == 0:
                times += 1
                c //= p
            best[p] = max(best[p], times)
        if not leaving:
            stack.append(-v)  # viz: enter
            stack.extend(kids[v])
    answer, chunk = 1, 1
    for p in range(2, n + 1):
        for _ in range(best[p]):
            if chunk * p > 10**9:
                answer, chunk = answer * chunk, 1
            chunk *= p
    return answer * chunk


def main():
    if hasattr(sys, "set_int_max_str_digits"):
        sys.set_int_max_str_digits(0)
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    print(smallest_crowd(n, parent))


main()
