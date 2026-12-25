import sys


def hide_numbers(message, k):
    out = list(message)
    n = len(out)
    i = 0
    while i < n:
        if not message[i].isdigit():
            i += 1
            continue
        end, digits = i, 1
        while True:
            if end + 1 < n and message[end + 1].isdigit():
                end += 1
            elif end + 2 < n and message[end + 1] in "-." and message[end + 2].isdigit():
                end += 2
            else:
                break
            digits += 1
        if digits >= k:
            left = digits - 2
            for p in range(i, end + 1):
                if left and message[p].isdigit():
                    out[p] = "*"
                    left -= 1
        i = end + 1  # viz: block
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    print(hide_numbers(data[1], int(data[0])))


main()
