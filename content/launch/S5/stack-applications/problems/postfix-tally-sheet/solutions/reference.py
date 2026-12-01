import sys


def evaluate_postfix(tokens):
    st = []  # the stack of numbers; st[-1] is the top
    for tok in tokens:
        if tok in ("+", "-", "*"):
            b = st.pop()  # the first pop is the RIGHT operand
            a = st.pop()  # the second pop is the LEFT operand
            if tok == "+":
                r = a + b
            elif tok == "-":
                r = a - b
            else:
                r = a * b
            st.append(r)  # viz: op
        else:
            st.append(int(tok))  # viz: num
    ans = st[-1]  # viz: done
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        k = int(data[pos])
        tokens = [x.decode() for x in data[pos + 1:pos + 1 + k]]
        pos += 1 + k
        out.append(str(evaluate_postfix(tokens)))
    sys.stdout.write("\n".join(out) + "\n")


main()
