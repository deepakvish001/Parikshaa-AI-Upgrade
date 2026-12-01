import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = sorted(int(x) for x in data[2:2 + n])
    # Group equal balances: vals[g] is a balance, cnts[g] how many accounts have it.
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
        c = cnts[i]
        if k == 0:
            # k = 0: both accounts of a pair are in the same group.
            add = c * (c - 1) // 2
        else:
            # k > 0: the partner group is vals[i] + k, further right; j only moves right.
            target = vals[i] + k
            while j < len(vals) and vals[j] < target:
                j += 1
            add = c * cnts[j] if j < len(vals) and vals[j] == target else 0
        ans += add                                                             # viz: group
    out.append(str(ans))                                                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
