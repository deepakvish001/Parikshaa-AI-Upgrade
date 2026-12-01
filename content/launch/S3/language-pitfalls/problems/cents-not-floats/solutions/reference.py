import sys

out = []


def to_paise(t):
    # Exact: the text "-0.50" becomes -50. The sign is read first, so a whole part of 0 keeps it.
    neg = t.startswith(b"-")
    if neg:
        t = t[1:]
    whole, _, frac = t.partition(b".")
    v = int(whole) * 100 + int((frac + b"00")[:2])  # "5" means 50 paise, not 5
    return -v if neg else v


def show(p):
    # Paise back to rupees text: the sign first, then |p| // 100 and 2 digits of |p| % 100.
    sign = "-" if p < 0 else ""
    a = abs(p)
    return sign + str(a // 100) + "." + str(a % 100).zfill(2)


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # pre[i] is the balance after entries 1..i, in paise. Python ints never overflow; in C++ and
    # Java a balance reaches 10^17 paise, so it is a 64-bit integer, never a double.
    pre = [0] * (n + 1)
    seen = {}
    for i in range(1, n + 1):
        amt = to_paise(data[1 + i])
        pre[i] = pre[i - 1] + amt                                              # viz: entry
        seen[pre[i]] = seen.get(pre[i], 0) + 1
    p = n + 2
    for _ in range(q):
        if data[p] == b"1":
            l, r = int(data[p + 1]), int(data[p + 2])
            p += 3
            ans = show(pre[r] - pre[l - 1])                                    # viz: sum
        else:
            x = to_paise(data[p + 1])
            p += 2
            ans = str(seen.get(x, 0))                                          # viz: count
        out.append(ans)
    sys.stdout.write("\n".join(out) + "\n")


main()
