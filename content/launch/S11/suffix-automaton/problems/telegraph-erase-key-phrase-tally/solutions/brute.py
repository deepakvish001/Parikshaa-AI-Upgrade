import sys


def main():
    keys = sys.stdin.read().split()[0]
    message = ""
    for ch in keys:
        if ch == "<":
            message = message[:-1]
        else:
            message += ch
        seen = set()
        for i in range(len(message)):
            for j in range(i + 1, len(message) + 1):
                seen.add(message[i:j])
        print(len(seen))


main()
