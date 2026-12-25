import sys


def main():
    nums = [int(x) for x in sys.stdin.read().split()]
    n, q = nums[0], nums[1]
    last = {room + 1: nums[2 + room] for room in range(n)}
    answers = []
    for i in range(q):
        room, value = nums[2 + n + 2 * i], nums[3 + n + 2 * i]
        used = value - last[room]
        if used < 0:
            answers.append(-1)
        else:
            answers.append(used)
            last[room] = value
    print(*answers, sep="\n")


main()
