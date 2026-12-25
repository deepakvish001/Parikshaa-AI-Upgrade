import sys


def match_circuit(plan, flown):
    # Return "F k", "B k" or "NO".
    n = len(plan)
    fail = [0] * n
    k = 0
    for i in range(1, n):
        while k and flown[i] != flown[k]:
            k = fail[k - 1]
        if flown[i] == flown[k]:
            k += 1
        fail[i] = k  # viz: border

    def starts(text):
        found = []
        have = 0
        for i, c in enumerate(text):
            while have and c != flown[have]:
                have = fail[have - 1]
            if c == flown[have]:
                have += 1
            if have == n:
                if i - n + 1 < n:
                    found.append(i - n + 1)
                have = fail[have - 1]
        return found

    forward = starts(plan + plan)  # viz: ahead
    if forward:
        return "F " + str(forward[0])
    mirror = plan[::-1].translate(str.maketrans("LR", "RL"))
    backward = starts(mirror + mirror)  # viz: astern
    if backward:
        return "B " + str(n - 1 - backward[-1])
    return "NO"


def main():
    data = sys.stdin.read().split()
    print(match_circuit(data[0], data[1]))


main()
