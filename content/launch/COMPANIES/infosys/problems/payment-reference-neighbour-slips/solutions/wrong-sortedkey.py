import sys


def count_slips(n, k, codes):
    # Return the number of slip pairs.
    seen = {}
    total = 0
    for j, code in enumerate(codes):
        key = "".join(sorted(code))
        total += seen.get(key, 0) - seen.get("=" + code, 0)
        seen[key] = seen.get(key, 0) + 1
        seen["=" + code] = seen.get("=" + code, 0) + 1
        if j >= k:
            old = codes[j - k]
            seen["".join(sorted(old))] -= 1
            seen["=" + old] -= 1
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(count_slips(n, k, data[2:]))


main()
