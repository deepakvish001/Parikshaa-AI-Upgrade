import sys


def sack_piles(queries):
    # queries is a list of (n, r). Return one answer for each, modulo 1000000007.
    mod = 1000000007
    top = max(n for n, r in queries)
    jumps = []
    k = 1
    while k * (3 * k - 1) // 2 <= top:
        sign = 1 if k % 2 == 0 else -1
        jumps.append((k * (3 * k - 1) // 2, sign))
        jumps.append((k * (3 * k + 1) // 2, sign))
        k += 1
    part = [1] + [0] * top
    for i in range(1, top + 1):
        total = 0
        for g, sign in jumps:
            if g > i:
                break
            total -= sign * part[i - g]
        part[i] = total % mod
    answers = []
    for n, r in queries:
        total = part[n]
        for g, sign in jumps[::2] + [(10 ** 9, 1)]:
            cut = g * (r + 1)
            if cut > n:
                break
            total += sign * part[n - cut]  # viz: jump
        answers.append(total % mod)
    return answers


def main():
    data = sys.stdin.read().split()
    queries = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(int(data[0]))]
    print(*sack_piles(queries), sep="\n")


main()
