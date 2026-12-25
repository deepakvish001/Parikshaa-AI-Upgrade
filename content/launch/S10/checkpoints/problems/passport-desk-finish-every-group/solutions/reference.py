import sys


def finish_sum(arrive, need):
    # arrive[i] and need[i] describe traveller i. Return the sum modulo 1000000007.
    stack = []
    done = 0
    best_sum = 0
    total = 0
    for r in range(len(arrive)):
        value = arrive[r] - done
        done += need[r]
        width = 1
        while stack and stack[-1][0] <= value:
            old, many = stack.pop()
            best_sum -= old * many
            width += many
        stack.append((value, width))
        best_sum += value * width
        total = (total + best_sum + done * (r + 1)) % 1000000007  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    arrive = [int(x) for x in data[1::2]]
    need = [int(x) for x in data[2::2]]
    print(finish_sum(arrive, need))


main()
