import sys


def useless_pair(s):
    # Return True if some pair of brackets in s is useless.
    has_op = []
    for ch in s:
        if ch == "(":
            has_op.append(False)  # viz: open
        elif ch in "+-*/" and has_op:
            has_op[-1] = True  # viz: op
        elif ch == ")":
            inner = has_op.pop()  # viz: close
            if not inner:
                return True
    return False


def main():
    s = sys.stdin.read().strip()
    print("yes" if useless_pair(s) else "no")


main()
