import sys


def middle_part(s):
    # Odd length: one middle character. Even length: the two middle characters.
    n = len(s)
    mid = n // 2
    if n % 2 == 1:
        part = s[mid:mid + 1]  # viz: odd
    else:
        part = s[mid - 1:mid + 1]  # viz: even
    return part


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        answer = middle_part(s)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
