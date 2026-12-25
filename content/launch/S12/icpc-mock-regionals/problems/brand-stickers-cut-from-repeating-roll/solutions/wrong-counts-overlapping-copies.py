import sys


def count_cuts(s, t, N):
    # Return how many copies of t are cut from the first N letters of s repeated.
    n, m = len(s), len(t)
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k and t[i] != t[k]:
            k = fail[k - 1]
        if t[i] == t[k]:
            k += 1
        fail[i] = k
    text = (s * ((n + m) // n + 1))[:n + m - 1]
    starts = [False] * n
    k = 0
    for i, letter in enumerate(text):
        while k and letter != t[k]:
            k = fail[k - 1]
        if letter == t[k]:
            k += 1
        if k == m:
            starts[(i - m + 1) % n] = True
            k = fail[k - 1]
    total = 0
    for r in range(n):
        if starts[r] and N - m >= r:
            total += (N - m - r) // n + 1
    return total

    step = [0] * n  # letters used by the next cut when we stand at place r of s
    nearest = 0
    for i in range(2 * n - 1, -1, -1):
        if starts[i % n]:
            nearest = i
        if i < n:
            step[i] = nearest - i + m

    seen = {}
    pos = count = 0
    while pos + step[pos % n] <= N:
        place = pos % n
        if place in seen:
            old_pos, old_count = seen[place]
            lap = pos - old_pos
            gain = count - old_count
            rounds = (N - pos) // lap
            pos += rounds * lap
            count += rounds * gain
            break
        seen[place] = (pos, count)
        pos, count = pos + step[place], count + 1  # viz: walk
    while pos + step[pos % n] <= N:
        pos, count = pos + step[pos % n], count + 1  # viz: rest
    return count


def main():
    data = sys.stdin.read().split()
    print(count_cuts(data[0], data[1], int(data[2])))


main()
