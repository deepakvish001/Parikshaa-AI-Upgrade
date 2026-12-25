import sys


def first_tokens(p, q, x):
    # p is the dial string. Return for every x[i] the smallest matching number that is at least x[i], or -1.
    size = len(p)
    one = int(p.replace("?", "0"), 2)
    free = int("".join("1" if c == "?" else "0" for c in p), 2)
    result = []
    for v in x:
        bad = (v ^ one) & ~free
        best = -1
        if bad == 0 and v >> size == 0:
            best = v
        else:
            for b in range(size):
                if not (v >> b) & 1 and ((free | one) >> b) & 1 and bad >> (b + 1) == 0:
                    best = (v >> (b + 1) << (b + 1)) | (1 << b) | (one & ((1 << b) - 1))
                    break
        result.append(best)  # viz: ask
    return result


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    x = [int(t) for t in data[2:]]
    print("\n".join(map(str, first_tokens(data[0], q, x))))


main()
