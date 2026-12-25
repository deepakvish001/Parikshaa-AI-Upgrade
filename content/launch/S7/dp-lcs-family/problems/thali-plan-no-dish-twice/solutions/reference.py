import sys


def push(top, value, letter):
    # top = [best, its letter, best with another letter, that letter]
    if value > top[0]:
        if letter != top[1]:
            top[2], top[3] = top[0], top[1]
        top[0], top[1] = value, letter
    elif value > top[2] and letter != top[1]:
        top[2], top[3] = value, letter


def varied_plan(score, a, b):
    column = [[0, "", 0, ""] for _ in b]
    answer = 0
    for x in a:
        points = score[ord(x) - 97]
        left = [0, "", 0, ""]
        for j, y in enumerate(b):
            old = column[j]
            value = 0
            if x == y:
                value = points + (left[0] if left[1] != x else left[2])  # viz: match
            if old[0]:
                push(left, old[0], old[1])
                push(left, old[2], old[3])
            if value:
                push(old, value, x)
                if value > answer:
                    answer = value
    return answer


def main():
    data = sys.stdin.read().split()
    print(varied_plan([int(x) for x in data[:26]], data[26], data[27]))


main()
