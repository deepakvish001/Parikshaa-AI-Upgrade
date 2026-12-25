import sys


def main():
    code = sys.stdin.read().strip()
    count = 0
    for i in range(len(code)):
        for e in "0123456789":
            if e == code[i] or (i == 0 and e == "0"):
                continue
            if int(code[:i] + e + code[i + 1:]) % 11 == 0:
                count += 1
    print(count)


main()
