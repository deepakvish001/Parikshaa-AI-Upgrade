import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = data[2]
    # Mistake: keeps each word only once, so 2 children with the same tiles count as 1
    team_a = set(data[3:3 + n])
    team_b = set(data[3 + n:3 + n + m])
    tletters = sorted(set(t))
    tcount = {ch: t.count(ch) for ch in tletters}
    group = {}
    for b in team_b:
        sig = "".join(ch + str(b.count(ch)) for ch in sorted(set(b)))
        group[sig] = group.get(sig, 0) + 1
    ans = 0
    for a in team_a:
        if all(a.count(ch) <= tcount.get(ch, 0) for ch in set(a)):
            sig = "".join(ch + str(tcount[ch] - a.count(ch)) for ch in tletters if tcount[ch] > a.count(ch))
            ans += group.get(sig, 0)
    print(ans)


main()
