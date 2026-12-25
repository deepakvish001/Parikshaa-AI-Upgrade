import sys


def count_slips(n, k, codes):
    # Return the number of slip pairs.
    seen = {}
    total = 0
    for j, code in enumerate(codes):
        for p in range(len(code) - 1):
            if code[p] != code[p + 1]:
                other = code[:p] + code[p + 1] + code[p] + code[p + 2:]
                total += seen.get(other, 0)
        seen[code] = seen.get(code, 0) + 1  # viz: add
        if j >= k:
            seen[codes[j - k]] -= 1  # viz: drop
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(count_slips(n, k, data[2:]))


main()
