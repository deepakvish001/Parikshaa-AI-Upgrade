import sys

# Bug: correct, but slow. After every order it walks the history from the first
# order to find the first id with count 1. When the early ids have all repeated, each
# walk is long: about n * n / 2 steps.
def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cnt = {}
    history = []
    out = []
    for t in range(1, n + 1):
        x = data[t]
        if x not in cnt:
            cnt[x] = 0
            history.append(x)
        cnt[x] += 1
        ans = "NONE"
        for y in history:
            if cnt[y] == 1:
                ans = y
                break
        out.append(ans)
    sys.stdout.write("\n".join(out) + "\n")


main()
