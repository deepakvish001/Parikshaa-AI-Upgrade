import sys


def main():
    data = sys.stdin.read().split()
    names = data[1:]
    out = []
    for i, name in enumerate(names):
        typed = len(name)
        for length in range(1, len(name) + 1):
            head = name[:length]
            clash = False
            for other in names[i + 1:]:
                if other.startswith(head):
                    clash = True
                    break
            if not clash:
                typed = length
                break
        out.append(typed)
    print(*out)


main()
