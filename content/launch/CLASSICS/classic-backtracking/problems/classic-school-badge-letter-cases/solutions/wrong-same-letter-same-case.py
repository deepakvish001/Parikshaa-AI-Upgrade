import sys


def badge_cases(s):
    # Return every case variant of s (digits fixed), in dictionary order.
    codes = []
    path = []

    def go(i):
        if i == len(s):
            codes.append("".join(path))  # viz: save
            return
        c = s[i]
        earlier = s.lower().find(c.lower())
        for choice in (c if c.isdigit() else path[earlier] if earlier < i else c.upper() + c.lower()):
            path.append(choice)  # viz: put
            go(i + 1)
            path.pop()

    go(0)
    return codes


def main():
    s = sys.stdin.read().split()[0]
    print("\n".join(badge_cases(s)))


main()
