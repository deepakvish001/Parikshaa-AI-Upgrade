import sys


def press_plan(n, k, s):
    # Return a list of (p, c) presses with 1-based p, or None.
    size = 1
    for i in range(1, n + 1):
        if i < n and s[i] == s[i - 1]:
            size += 1
        else:
            if size < k:
                return None
            size = 1
    run, start = 0, -1
    for i in range(n):
        run = run + 1 if i > 0 and s[i] == s[i - 1] else 1
        if run >= k:
            start = i - k + 1
            break
    if start < 0:
        return None
    presses = []
    for i in range(start):
        presses.append((i + 1, s[i]))  # viz: before
    for end in range(n - 1, start + k - 1, -1):
        presses.append((end - k + 2, s[end]))  # viz: after
    presses.append((start + 1, s[start]))  # viz: last
    return presses


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    presses = press_plan(n, k, s)
    if presses is None:
        print(-1)
        return
    print(len(presses))
    print("\n".join(f"{p} {c}" for p, c in presses))


main()
