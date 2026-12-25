import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    par = [0, 0] + data[2:n + 1]
    at = n + 1
    for _ in range(q):
        k = data[at]
        team = data[at + 1:at + 1 + k]
        at += k + 1
        chains = []
        for g in team:
            chain = []
            while g:
                chain.append(g)
                g = par[g]
            chains.append(set(chain))
        best = None
        for skip in range(k):
            common = None
            for i in range(k):
                if i != skip:
                    common = chains[i] if common is None else common & chains[i]
            for g in common:
                depth, x = 0, g
                while x != 1:
                    x = par[x]
                    depth += 1
                if best is None or (-depth, g) < best:
                    best = (-depth, g)
        print(best[1])


main()
