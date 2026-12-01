import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = data[2]
    team_a = data[3:3 + n]
    team_b = data[3 + n:3 + n + m]
    # tcount[ch] = how many tiles of letter ch the prize word has
    tletters = sorted(set(t))
    tcount = {ch: t.count(ch) for ch in tletters}
    # group[sig] = how many B children hold tiles with signature sig
    # A signature lists each letter that occurs, in a..z order, with its count: "a1l1m1"
    group = {}
    for b in team_b:
        sig = "".join(ch + str(b.count(ch)) for ch in sorted(set(b)))
        group[sig] = group.get(sig, 0) + 1   # viz: team-b
    ans = 0
    for a in team_a:
        sig = "-"   # "-" means: no B child can complete these tiles
        if all(a.count(ch) <= tcount.get(ch, 0) for ch in set(a)):
            sig = "".join(ch + str(tcount[ch] - a.count(ch)) for ch in tletters if tcount[ch] > a.count(ch))
        found = group.get(sig, 0)
        ans += found   # viz: team-a
    print(ans)


main()
