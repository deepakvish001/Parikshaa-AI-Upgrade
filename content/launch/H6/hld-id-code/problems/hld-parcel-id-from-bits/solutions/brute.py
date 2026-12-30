q = int(input())
epoch, machine_bits, seq_bits = [int(x) for x in input().split()]
seqs = 2 ** seq_bits
machines = 2 ** machine_bits
stamps, ids = [], []
for _ in range(q - 1):
    words = input().split()
    if words[0] == "make":
        stamp = (int(words[1]), int(words[2]))
        seq = stamps.count(stamp)
        stamps.append(stamp)
        ids.append(((stamp[0] - epoch) * machines + stamp[1]) * seqs + seq)
        print(ids[-1])
    elif words[0] == "read":
        rest, seq = divmod(int(words[1]), seqs)
        time, machine = divmod(rest, machines)
        print(time + epoch, machine, seq)
    else:
        low = (int(words[1]) - epoch) * machines * seqs
        print(low, len([x for x in ids if x >= low]))
