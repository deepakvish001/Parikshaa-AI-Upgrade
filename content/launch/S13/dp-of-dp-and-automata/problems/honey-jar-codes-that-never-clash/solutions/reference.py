import sys


CAP = 2 * 10 ** 15


def kth_code(p, q):
    # Return the code as a string, or "-1".
    if p % 10 == 1:
        return "-1"

    def block(d, ok, below):
        # numbers with digit d here: the lower digits send up a carry c, and the front part accepts the next carry
        found = 0
        y = p * d
        for ways in below:
            if ways and y % 10 != d and ok[y // 10]:
                found += ways
            y += 1
        return min(found, CAP)

    everything = [True] * p
    counts = [[1] + [0] * (p - 1)]
    while True:
        below = counts[-1]
        total = sum(block(d, everything, below) for d in range(1, 10))
        if q <= total:
            break
        q -= total
        longer = [0] * p
        for c, ways in enumerate(below):
            if ways:
                for d in range(10):
                    y = p * d + c
                    if y % 10 != d:
                        longer[y // 10] = min(CAP, longer[y // 10] + ways)
        counts.append(longer)

    ok = everything
    code = []
    for below in reversed(counts):
        for d in range(0 if code else 1, 10):
            here = block(d, ok, below)  # viz: digit
            if q <= here:
                break
            q -= here
        code.append(d)
        ok = [(p * d + c) % 10 != d and ok[(p * d + c) // 10] for c in range(p)]
    return "".join(map(str, code))


def main():
    p, q = map(int, sys.stdin.read().split())
    print(kth_code(p, q))


main()
