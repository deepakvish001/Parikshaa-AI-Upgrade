import sys


MOD = 998244353


def find_mistake(k, readings):
    # Return (place, true value), or (0, 0) if nothing is wrong.
    def predict(rule, g, n):
        return sum(map(int.__mul__, rule, reversed(g[n - len(rule) : n]))) % MOD

    def shortest_rule(g, size):
        # Berlekamp-Massey on the first `size` readings; None if it needs more than k weights
        rule, old, old_at, old_miss = [], [], 0, 0
        for n in range(size):
            miss = (predict(rule, g, n) - g[n]) % MOD
            if miss == 0:
                continue
            if not rule:
                rule, old_at, old_miss = [0] * (n + 1), n, miss
            else:
                f = miss * pow(old_miss, MOD - 2, MOD) % MOD
                fix = [0] * (n - old_at - 1) + [f] + [-f * c % MOD for c in old]
                fix += [0] * (len(rule) - len(fix))
                longer = len(fix) > len(rule)
                for j, c in enumerate(rule):
                    fix[j] = (fix[j] + c) % MOD
                if longer:
                    old, old_at, old_miss = rule, n, miss
                rule = fix
            if len(rule) > k:
                return None
        return rule

    def repair(g):
        # works if the first half is clean: (index, true value), index -1 if all readings fit
        rule = shortest_rule(g, 3 * k)
        if rule is None or (rule and rule[-1] == 0):
            return None
        g, place = g[:], -1
        for n in range(3 * k, 6 * k):
            value = predict(rule, g, n)  # viz: hour
            if value != g[n]:
                if place >= 0:
                    return None
                place, g[n] = n, value
        return place, g[place]

    found = repair(readings)
    if found is not None:
        return found[0] + 1, found[1]
    place, value = repair(readings[::-1])
    return 6 * k - place, value


def main():
    data = list(map(int, sys.stdin.read().split()))
    place, value = find_mistake(data[0], data[1:])
    if place == 0:
        print(0)
    else:
        print(place, value)


main()
