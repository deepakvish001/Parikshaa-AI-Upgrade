import sys


def weight(code):
    z = (code * 0x9E3779B97F4A7C15 + 0x632BE59BD9B4E019) & 0xFFFFFFFFFFFFFFFF
    z = ((z ^ (z >> 30)) * 0xBF58476D1CE4E5B9) & 0xFFFFFFFFFFFFFFFF
    z = ((z ^ (z >> 27)) * 0x94D049BB133111EB) & 0xFFFFFFFFFFFFFFFF
    return z ^ (z >> 31)


def matching_stretches(n, ordered, given):
    # Return the number of stretches where both lists hold the same codes the same number of times.
    seen = {0: 1}
    run = total = 0
    for i in range(n):
        run = (run + weight(given[i]) - weight(ordered[i])) & 0xFFFFFFFFFFFFFFFF
        earlier = seen.get(run, 0)
        total += earlier
        seen[run] = earlier + 1  # viz: entry
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    ordered = [int(x) for x in data[1:n + 1]]
    given = [int(x) for x in data[n + 1:2 * n + 1]]
    print(matching_stretches(n, ordered, given))


main()
