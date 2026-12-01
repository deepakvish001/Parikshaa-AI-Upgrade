import sys


def longest_stretch(r, target):
    # Subtract the target from every match: a stretch has average >= target exactly when its sum of
    # (r - target) is >= 0, that is, when P[j] >= P[i] for prefix sums P. We want the widest such
    # pair i < j. Only prefix positions lower than everything before them can be the best start;
    # they form a falling stack. Then j walks from the right end and pops every start it can use.
    n = len(r)
    p = [0] * (n + 1)
    for i in range(n):
        p[i + 1] = p[i] + r[i] - target
    st = []
    for i in range(n + 1):
        if not st or p[i] < p[st[-1]]:
            st.append(i)  # viz: push
    best = 0
    for j in range(n, 0, -1):
        while st and p[st[-1]] <= p[j]:
            i = st.pop()
            best = max(best, j - i)  # viz: match
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, target = int(data[0]), int(data[1])
    r = [int(v) for v in data[2:2 + n]]
    print(longest_stretch(r, target))


main()
