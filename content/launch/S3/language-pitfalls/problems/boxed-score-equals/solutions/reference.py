import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = data[1:1 + 2 * n]
    b = data[1 + 2 * n:1 + 4 * n]
    # In Python, == on bytes, str and int compares values, never identity.
    same_name = same_points = same_both = 0
    for i in range(n):
        name_a, pts_a = a[2 * i].decode(), int(a[2 * i + 1])
        name_b, pts_b = b[2 * i].decode(), int(b[2 * i + 1])
        name_eq = name_a == name_b
        pts_eq = pts_a == pts_b
        same_name += name_eq
        same_points += pts_eq
        same_both += name_eq and pts_eq                                        # viz: rank
    out.append(f"{same_name} {same_points} {same_both}")                       # viz: result
    sys.stdout.write("\n".join(out) + "\n")


main()
