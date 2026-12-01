import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    W = 2 * n + 1   # both differences lie in -n..n, so (d1, d2) -> d1 * W + d2 is one-to-one
    seen = {0: 1}   # packed (ca - cb, cb - cc) of a prefix -> how many prefixes had it
    ca = cb = cc = 0
    ans = 0
    for i in range(n):
        if s[i] == "a":
            ca += 1
        elif s[i] == "b":
            cb += 1
        else:
            cc += 1
        key = (ca - cb) * W + (cb - cc)
        before = seen.get(key, 0)
        if before > 0:
            ans += before   # viz: found
        seen[key] = before + 1   # viz: store
    print(ans)


main()
