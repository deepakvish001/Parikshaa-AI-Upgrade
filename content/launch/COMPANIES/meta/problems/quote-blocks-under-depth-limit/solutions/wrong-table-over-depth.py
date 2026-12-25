import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    s = data[2]
    inf = 10**9
    top = min(k, len(s))
    best = [0] + [inf] * top
    for c in s:
        if c != "(" and c != ")":
            continue
        new = [v + 1 for v in best]
        for d in range(top + 1):
            to = d + 1 if c == "(" else d - 1
            if 0 <= to <= top and best[d] < new[to]:
                new[to] = best[d]
        best = new
    print(best[0])


main()
