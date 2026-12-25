import sys


def solve(state, note):
    level, seen, moves, total = [state], {state}, 0, 0
    while level:
        after = []
        for s in level:
            if all(b == "?" or a == b for a, b in zip(s, note)):
                total += moves
            for i in range(len(s)):
                if i == 0 or (s[i - 1] == "1" and "1" not in s[:i - 1]):
                    u = s[:i] + ("0" if s[i] == "1" else "1") + s[i + 1:]
                    if u not in seen:
                        seen.add(u)
                        after.append(u)
        level = after
        moves += 1
    return total % (10**9 + 7)


data = sys.stdin.read().split()
for q in range(int(data[0])):
    print(solve(data[1 + 2 * q], data[2 + 2 * q]))
