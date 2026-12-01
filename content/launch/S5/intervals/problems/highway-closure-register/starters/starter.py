import sys


def closure_register(ops):
    # ops: list of operations in order: ("C", l, r) closes [l, r), ("O", l, r) opens [l, r),
    # ("Q", p) asks which closed stretch holds point p.
    # Return one output line (a string) per operation:
    #   after C or O: "count total" (closed stretches, total closed length)
    #   after Q: "a b" for the closed stretch [a, b) that holds p, or "-1"
    # TODO: your code here
    return ["0 0"] * len(ops)


def main():
    # read the input, solve, print
    pass


main()
