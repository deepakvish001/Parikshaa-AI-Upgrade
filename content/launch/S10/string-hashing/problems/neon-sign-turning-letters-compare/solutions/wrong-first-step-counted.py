import sys


MOD = 2147483647


def sign_answers(n, sign, events):
    # events is a list of (kind, x, y, z). Return the answers of the kind 2 events.
    base = 1000003 + secrets.randbelow(10 ** 8)
    power = [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * base % MOD
    step = [0] * (n + 2)
    plain = [0] * (n + 2)
    hashed = [0] * (n + 2)

    def change(i, amount):
        new = (step[i] + amount) % 26
        delta = new - step[i]
        step[i] = new
        weighted = delta * power[i]
        while i <= n:
            plain[i] += delta
            hashed[i] += weighted
            i += i & -i

    def total(tree, i):
        result = 0
        while i:
            result += tree[i]
            i &= i - 1
        return result

    before = 0
    for i, ch in enumerate(sign, 1):
        change(i, ord(ch) - 97 - before)
        before = ord(ch) - 97
    answers = []
    for kind, x, y, z in events:
        if kind == 1:
            change(x, z)  # viz: event
            if y < n:
                change(y + 1, -z)
        else:
            first = total(hashed, x + z - 1) - total(hashed, x - 1)
            second = total(hashed, y + z - 1) - total(hashed, y - 1)
            result = 0
            if (first * power[y] - second * power[x]) % MOD == 0:
                result = 2 if (total(plain, x) - total(plain, y)) % 26 == 0 else 1
            answers.append(result)  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    rest = list(map(int, data[3:]))
    events = [tuple(rest[4 * i:4 * i + 4]) for i in range(q)]
    print("\n".join(map(str, sign_answers(n, data[2], events))))


import secrets
main()
