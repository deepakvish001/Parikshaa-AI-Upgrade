import sys

# Bug: treats k = 0 like any other k. The partner group of vals[i] is vals[i] + 0,
# the group itself, so it adds c * c: every account is paired with itself and every
# pair is counted twice. On sample 2 it prints 13 instead of 4.
def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = sorted(int(x) for x in data[2:2 + n])
    vals = []
    cnts = []
    for x in a:
        if vals and vals[-1] == x:
            cnts[-1] += 1
        else:
            vals.append(x)
            cnts.append(1)
    ans = 0
    j = 0
    for i in range(len(vals)):
        target = vals[i] + k
        while j < len(vals) and vals[j] < target:
            j += 1
        if j < len(vals) and vals[j] == target:
            ans += cnts[i] * cnts[j]
    print(ans)


main()
