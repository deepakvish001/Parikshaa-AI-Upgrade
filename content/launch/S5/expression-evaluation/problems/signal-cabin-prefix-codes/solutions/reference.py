import sys

OPS = "+-*/^"


def to_prefix(s):
    # A stack of strings: each entry is a finished operand, already written in prefix.
    stack = []
    for c in s:
        if c in OPS:
            # Postfix: the right operand was pushed last, so it comes off first.
            b = stack.pop()
            a = stack.pop()
            joined = c + a + b
            stack.append(joined)  # viz: join
        else:
            stack.append(c)
    result = stack[-1]  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(to_prefix(data[1 + q]))
    sys.stdout.write("\n".join(out) + "\n")


main()
