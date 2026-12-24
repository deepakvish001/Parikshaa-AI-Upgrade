import sys


def kth_letter(code, k):
    # Return the k-th printed letter, or "-".
    cap = 10**18
    stack, cur, body, close = [], 0, {}, {}
    for i, ch in enumerate(code):
        if ch == "[":
            stack.append((cur, int(code[i - 1]), i))
            cur = 0
        elif ch == "]":
            before, times, start = stack.pop()
            body[start], close[start] = cur, i
            cur = min(cap, before + times * cur)
        elif ch.isalpha():
            cur = min(cap, cur + 1)
    if k > cur:
        return "-"
    i = 0
    while True:
        ch = code[i]  # viz: read
        if ch.isdigit():
            size = body[i + 1]
            total = int(ch) * size
            if k <= total:
                k = (k - 1) % size + 1
                i += 2
            else:
                k -= total
                i = close[i + 1] + 1
        elif k == 1:
            return ch
        else:
            k -= 1
            i += 1


def main():
    data = sys.stdin.read().split()
    print(kth_letter(data[0], int(data[1])))


main()
