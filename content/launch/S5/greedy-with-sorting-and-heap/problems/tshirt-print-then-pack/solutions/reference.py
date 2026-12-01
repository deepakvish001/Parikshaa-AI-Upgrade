import sys


def fastest_finish(print_time, pack_time):
    # Two stations in a row: the printer, then the packing table, both in the same order.
    # Johnson's rule: orders that print faster than they pack go first, shortest print first;
    # the others go last, longest pack first.
    n = len(print_time)
    front = sorted((i for i in range(n) if print_time[i] < pack_time[i]), key=lambda i: print_time[i])
    back = sorted((i for i in range(n) if print_time[i] >= pack_time[i]), key=lambda i: -pack_time[i])
    printer = 0
    packer = 0
    for i in front + back:
        a, b = print_time[i], pack_time[i]
        printer += a  # viz: print
        packer = max(packer, printer) + b  # viz: pack
    return packer


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        print_time = [0] * n
        pack_time = [0] * n
        for i in range(n):
            print_time[i] = int(data[pos])
            pack_time[i] = int(data[pos + 1])
            pos += 2
        out.append(str(fastest_finish(print_time, pack_time)))
    sys.stdout.write("\n".join(out) + "\n")


main()
