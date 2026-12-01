import sys

# Bug: a pattern guessed from small s: "1 digit up to 9, else (s - 9) followed by a 9".
# It is right for s up to 17 (49, 89, 19 ...), but from s = 18 the first part is 9 or more:
# s = 18 gives 99 (repeated digit) and s = 20 gives 119, whose digits add up to 11.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        s = int(data[i])
        if s > 45:
            out.append("-1")
        elif s <= 9:
            out.append(str(s))
        else:
            out.append(str(s - 9) + "9")
    print("\n".join(out))


main()
