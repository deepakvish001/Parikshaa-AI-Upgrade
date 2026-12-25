import sys


def yes_ways(expr):
    # expr is like "T|F&T". Return the number of bracketings that give T, mod 1000000007.
    mod = 1000000007
    votes = expr[0::2]
    rules = expr[1::2]
    n = len(votes)
    yes = [[0] * n for _ in range(n)]
    no = [[0] * n for _ in range(n)]
    for i in range(n):
        yes[i][i] = 1 if votes[i] == "T" else 0
        no[i][i] = 1 - yes[i][i]
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            j = i + size - 1
            row_yes, row_no = yes[i], no[i]
            total_yes = total_no = 0
            for k in range(i, j):
                a, b = row_yes[k], row_no[k]
                c, d = yes[k + 1][j], no[k + 1][j]
                every = (a + b) * (c + d)
                rule = rules[k]
                if rule == "&":
                    good = a * c
                elif rule == "|":
                    good = every - b * d
                else:
                    good = a * d + b * c
                total_yes += good  # viz: split
                total_no += every - good
            yes[i][j] = total_yes % mod
            no[i][j] = total_no % mod
    return yes[0][n - 1]


def main():
    expr = sys.stdin.read().strip()
    print(yes_ways(expr))


main()
