import sys


def fewest_ladoos(queries):
    # each query is (a, b, k). Return the fewest ladoos to add for each.
    answers = []
    for a, b, k in queries:
        none = 1 << 62
        best = [0, none, none, none]
        for bit in range(max(a, b, k).bit_length(), -1, -1):
            low_a = a >> bit & 1
            low_b = b >> bit & 1
            choices = ((0, 1, 0), (1, 0, 0)) if k >> bit & 1 else ((0, 0, 0), (1, 1, 1))
            after = [none, none, none, none]
            for state in range(4):
                if best[state] == none:
                    continue
                for x, y, shared in choices:
                    if (not state & 1 and x < low_a) or (not state & 2 and y < low_b):
                        continue
                    to = state | (x > low_a) | (y > low_b) << 1
                    value = 2 * best[state] + shared
                    if value < after[to]:
                        after[to] = value
            best = after  # viz: bit
        only = [t for t in ((a ^ k) - b, (b ^ k) - a) if t >= 0]
        answers.append(min(only) if only else k + 2 * min(best) - a - b)
    return answers


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    queries = [tuple(int(v) for v in data[1 + 3 * i:4 + 3 * i]) for i in range(q)]
    print(*fewest_ladoos(queries), sep="\n")


main()
