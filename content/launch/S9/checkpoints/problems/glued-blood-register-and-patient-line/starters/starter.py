def codes(text):
    # One number for each group: 1 for A, 2 for B, 4 for +.
    out, value = [], 0
    for ch in text:
        if ch == "A":
            value |= 1
        elif ch == "B":
            value |= 2
        elif ch in "+-":
            out.append(value | (4 if ch == "+" else 0))
            value = 0
    return out


def serve_line(bags, patients):
    # Return (patients served, position of the first bag left or 0).
    # TODO: your code here
    return 0, 0


def main():
    # read the input, solve, print
    pass


main()
