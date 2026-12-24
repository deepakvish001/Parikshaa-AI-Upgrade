import sys


def best_streaks(points, fee):
    # Return one value for each match.
    plain, shielded = 0, -10**18
    answer = []
    for p in points:
        was_plain, was_shielded = plain, shielded
        plain = max(p, was_plain + p)
        shielded = max(was_shielded + p, max(was_plain, 0) - fee)
        answer.append(max(plain, shielded))  # viz: match
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_streaks(data[2:], data[1]))


main()
