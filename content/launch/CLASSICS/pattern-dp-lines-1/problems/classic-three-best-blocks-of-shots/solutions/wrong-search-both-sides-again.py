import sys


def best_three_blocks(scores, k):
    # Return the three first shots, numbered from 1.
    n = len(scores)
    count = n - k + 1
    window = [0] * count
    running = sum(scores[:k])
    window[0] = running
    for i in range(1, count):
        running += scores[i + k - 1] - scores[i - 1]
        window[i] = running
    left = [0] * count
    for i in range(1, count):
        left[i] = i if window[i] > window[left[i - 1]] else left[i - 1]
    right = [count - 1] * count
    for i in range(count - 2, -1, -1):
        right[i] = i if window[i] >= window[right[i + 1]] else right[i + 1]
    best = 0
    answer = (1, 1, 1)
    for mid in range(k, count - k):
        first = max(range(0, mid - k + 1), key=window.__getitem__)
        last = max(range(mid + k, count), key=window.__getitem__)
        total = window[first] + window[mid] + window[last]  # viz: middle
        if total > best:
            best = total
            answer = (first + 1, mid + 1, last + 1)
    return answer


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    scores = [int(x) for x in data[2:]]
    print(*best_three_blocks(scores, k))


main()
