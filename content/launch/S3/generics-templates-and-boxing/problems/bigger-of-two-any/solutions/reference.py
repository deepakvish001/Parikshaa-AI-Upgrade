import sys

out = []


def bigger(a, b):
    # One function for every type that knows "<": int and str alike.
    if a < b:
        return b                   # viz: second
    return a                       # viz: first


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        kind, x, y = data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]
        if kind == b"num":
            a, b = int(x), int(y)          # viz: num
        else:
            a, b = x.decode(), y.decode()  # viz: word
        out.append(bigger(a, b))           # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
