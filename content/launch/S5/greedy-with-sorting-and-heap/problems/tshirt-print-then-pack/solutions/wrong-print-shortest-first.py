import sys


def fastest_finish(print_time, pack_time):
    # Wrong: sends the orders that print fastest first, and never looks at packing.
    # An order with a long packing time can then reach the table last and hold up the end.
    order = sorted(range(len(print_time)), key=lambda i: print_time[i])
    printer = 0
    packer = 0
    for i in order:
        printer += print_time[i]
        packer = max(packer, printer) + pack_time[i]
    return packer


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
