import sys


def class_name(letter):
    # One letter names the class. G only ever starts GN.
    if letter == "S":
        return "SLEEPER"
    if letter == "B":
        return "AC3"
    if letter == "A":
        return "AC2"
    if letter == "H":
        return "FIRST"
    return "GENERAL"


def decode(code):
    # GN has two letters, every other class has one. The digits after it, if any, are the number.
    start = 2 if code[0] == "G" else 1
    cls = class_name(code[0])
    num = 0
    for c in code[start:]:
        num = num * 10 + (ord(c) - ord("0"))
    return cls, num


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        code = data[i]
        cls, num = decode(code)
        out.append(cls + " " + str(num))  # viz: code
    sys.stdout.write("\n".join(out) + "\n")


main()
