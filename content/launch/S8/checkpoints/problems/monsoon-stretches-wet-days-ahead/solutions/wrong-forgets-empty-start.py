import sys


def wet_stretches(diary):
    n = len(diary)
    seen = [0] * (2 * n + 1)
    total = n
    seen[total] = 0
    below = answer = 0
    for i, day in enumerate(diary):
        if day == "R":
            below += seen[total]
            total += 1
        else:
            total -= 1
            below -= seen[total]
        answer += below  # viz: day
        seen[total] += 1
    return answer


def main():
    data = sys.stdin.read().split()
    print(wet_stretches(data[1]))


main()
