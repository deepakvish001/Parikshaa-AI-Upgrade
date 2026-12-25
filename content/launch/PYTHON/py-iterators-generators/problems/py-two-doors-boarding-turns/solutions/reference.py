import sys


def merge_gates(main_gate, side_gate, a, b):
    out = []
    turns = [(main_gate, a, side_gate), (side_gate, b, main_gate)]
    while True:
        for gate, size, other in turns:
            for _ in range(size):
                try:
                    out.append(next(gate))
                except StopIteration:
                    out.extend(other)
                    return out


def main():
    lines = sys.stdin.read().split("\n")
    a, b = map(int, lines[0].split())
    main_gate = iter([int(x) for x in lines[1].split()[1:]])
    side_gate = iter([int(x) for x in lines[2].split()[1:]])
    out = merge_gates(main_gate, side_gate, a, b)
    print(" ".join(map(str, out)) if out else "-")


main()
