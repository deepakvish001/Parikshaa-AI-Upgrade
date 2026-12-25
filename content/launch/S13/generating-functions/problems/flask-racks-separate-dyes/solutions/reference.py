import sys
from decimal import Decimal, MAX_EMAX, getcontext

MOD = 998244353


getcontext().prec = 10**7
getcontext().Emax = MAX_EMAX


def multiply(a, b, keep):
    # Pack each list into one long decimal, 24 digits a number, and multiply once.
    whole_a = Decimal("".join(["%024d" % x for x in reversed(a)]))
    whole_b = Decimal("".join(["%024d" % x for x in reversed(b)]))
    text = format(whole_a * whole_b, "f").zfill(24 * (len(a) + len(b) - 1))
    size = len(text)
    out = [int(text[i - 24:i]) % MOD for i in range(size, max(0, size - 24 * keep), -24)]
    return out + [0] * (keep - len(out))


def splits(sort, a, back):
    # The numbers of allowed splits of one rack into 1, 2, ..., a groups. back[i] is 1 / i!.
    if sort == 1:
        ways = [x * pow(x - 1, a - 1, MOD) % MOD * back[x] % MOD for x in range(a + 1)]
    else:
        sign = 1 if a % 2 == 0 else -1
        ways = [(pow(x - 1, a, MOD) + sign * (x - 1)) % MOD * back[x] % MOD for x in range(a + 1)]
    signed = [back[i] if i % 2 == 0 else MOD - back[i] for i in range(a + 1)]
    return multiply(ways, signed, a + 1)[1:]


def product(parts, start, l, r):
    # The product of parts[l..r); start[i] is the number of flasks before rack i.
    if r - l == 1:
        return parts[l]
    if start[r] - start[l] <= 64:
        out = [1]
        for p in parts[l:r]:
            if len(p) > 1 or p[0] != 1:
                more = [0] * (len(out) + len(p) - 1)
                for i, x in enumerate(out):
                    for j, y in enumerate(p):
                        more[i + j] += x * y
                out = [x % MOD for x in more]
        return out
    half = (start[l] + start[r]) // 2
    mid = l + 1
    while mid < r - 1 and start[mid] < half:
        mid += 1
    a, b = product(parts, start, l, mid), product(parts, start, mid, r)
    return multiply(a, b, len(a) + len(b) - 1)


def count_plans(k, racks):
    # racks is a list of (sort, number of flasks). Return the number of ways.
    flasks = sum(a for _, a in racks)
    fact = [1]
    for i in range(1, flasks + 1):
        fact.append(fact[-1] * i % MOD)
    back = [pow(x, MOD - 2, MOD) for x in fact]
    known = {rack: splits(*rack, back) for rack in set(racks)}
    start = [0]
    for _, a in racks:
        start.append(start[-1] + a)
    groups = product([known[rack] for rack in racks], start, 0, len(racks))
    # groups[i] belongs to i + (number of racks) groups
    dyes = 1
    for i in range(len(racks) - 1):
        dyes = dyes * ((k - i) % MOD) % MOD
    answer = 0
    for i, ways in enumerate(groups):
        t = i + len(racks)
        dyes = dyes * ((k - t + 1) % MOD) % MOD
        answer = (answer + ways * dyes) % MOD  # viz: dye
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[:2]
    print(count_plans(k, list(zip(data[2 : 2 + 2 * m : 2], data[3 : 3 + 2 * m : 2]))))


main()
