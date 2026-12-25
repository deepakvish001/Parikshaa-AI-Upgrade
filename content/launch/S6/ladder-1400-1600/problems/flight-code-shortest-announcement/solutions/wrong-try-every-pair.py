import sys


def main():
    data = sys.stdin.read().split()
    codes = data[1:]
    total = 0
    for i, code in enumerate(codes):
        used = len(code)
        for length in range(1, len(code) + 1):
            start = code[:length]
            clash = False
            for j, other in enumerate(codes):
                if j != i and other.startswith(start):
                    clash = True
            if not clash:
                used = length
                break
        total += used
    print(total)


main()
