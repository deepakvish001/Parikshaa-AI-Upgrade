import sys


def best_code(a, b, k):
    # a and b are strings of digits. Return the largest code of k digits.
    def pick(roll, length):
        drop = len(roll) - length
        stack = []
        for digit in roll:
            while drop and stack and stack[-1] < digit:
                stack.pop()
                drop -= 1
            stack.append(digit)
        return "".join(stack[:length])

    best = ""
    for take in range(max(0, k - len(b)), min(k, len(a)) + 1):
        x, y = pick(a, take), pick(b, k - take)
        woven, i, j = [], 0, 0
        while len(woven) < k:
            if i < len(x) and (j >= len(y) or x[i] >= y[j]):
                digit = x[i]
                i += 1
            else:
                digit = y[j]
                j += 1
            woven.append(digit)  # viz: take
        best = max(best, "".join(woven))  # viz: split
    return best


def main():
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]
    print(best_code(a, b, k))


main()
