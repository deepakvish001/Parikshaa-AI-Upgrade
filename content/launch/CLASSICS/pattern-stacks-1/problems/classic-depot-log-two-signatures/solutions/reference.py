import sys


def fewest_marks(log):
    # Return the fewest marks to insert.
    stack = []
    added = 0
    i = 0
    while i < len(log):
        if log[i] == "(":
            stack.append("(")  # viz: out
            i += 1
            continue
        if i + 1 < len(log) and log[i + 1] == ")":
            i += 2
        else:
            added += 1
            i += 1
        if stack:
            stack.pop()  # viz: back
        else:
            added += 1
    return added + 2 * len(stack)


def main():
    log = sys.stdin.read().strip()
    print(fewest_marks(log))


main()
