import sys


def count_lineups(n, roles):
    # roles[h - 1] is the role of height h. Return the number of matching orders, mod 1000000007.
    mod = 1000000007
    ways = [1]
    done = 0
    for i, role in enumerate(roles):
        top = len(ways)
        nxt = [0] * (top + 1)
        dip = role == "V" or role == "?"
        slope = role == "S" or role == "?"
        peak = role == "P" or role == "?"
        for c in range(top):
            v = ways[c]
            if not v:
                continue
            if dip:
                nxt[c + 1] = (nxt[c + 1] + v * (c + 1)) % mod
            if slope:
                nxt[c] = (nxt[c] + v * (2 * c + 2)) % mod
            if peak:
                if c:
                    nxt[c - 1] = (nxt[c - 1] + v * (c + 1)) % mod
                else:
                    nxt[0] = (nxt[0] + v) % mod
                    if i == n - 1:
                        done = nxt[0]
        del nxt[n - i:]
        ways = nxt  # viz: add
    return done


def main():
    data = sys.stdin.read().split()
    print(count_lineups(int(data[0]), data[1]))


main()
