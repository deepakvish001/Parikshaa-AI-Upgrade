import sys


def gone_and_back(n, a, q, l, r):
    # a[0..n-1] are the visits of days 1..n; question k is (l[k], r[k]). Return a list of q answers.
    nxt = [0] * (n + 1)
    last = {}
    for day in range(1, n + 1):
        e = a[day - 1]
        if e in last:
            nxt[last[e][0]] = 0
            nxt[last[e][0]] = day
            last[e] = (last[e][0], day)
        else:
            last[e] = (day, day)
    tree = [0] * (n + 1)
    answer = [0] * q
    day, added = 1, 0
    for k in sorted(range(q), key=lambda i: l[i]):
        while day < l[k]:
            x = nxt[day]
            if x:
                added += 1  # viz: add
                while x <= n:
                    tree[x] += 1
                    x += x & -x
            day += 1
        below, x = 0, r[k]
        while x:
            below += tree[x]
            x -= x & -x
        answer[k] = added - below  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    l = [int(x) for x in data[2 + n::2]]
    r = [int(x) for x in data[3 + n::2]]
    print("\n".join(map(str, gone_and_back(n, a, q, l, r))))


main()
