import sys

# The plainest idea: if the shelf is sorted print 0 0; otherwise try every pair, swap, test, swap back.
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]


def ok(a):
    return all(a[k] <= a[k + 1] for k in range(len(a) - 1))


if ok(p):
    print("0 0")
else:
    ans = "-1"
    for i in range(n):
        for j in range(i + 1, n):
            p[i], p[j] = p[j], p[i]
            good = ok(p)
            p[i], p[j] = p[j], p[i]
            if good:
                ans = f"{i + 1} {j + 1}"
                break
        if ans != "-1":
            break
    print(ans)
