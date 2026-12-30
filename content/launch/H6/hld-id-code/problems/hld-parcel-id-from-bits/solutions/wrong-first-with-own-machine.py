class ParcelIds:
    def __init__(self, epoch, machine_bits, seq_bits, machine):
        self.epoch, self.machine = epoch, machine
        self.machine_bits, self.seq_bits = machine_bits, seq_bits
        self.last, self.seq = None, 0

    def make(self, now):
        if now == self.last:
            self.seq += 1
        else:
            self.last, self.seq = now, 0
        return self.first(now) | self.machine << self.seq_bits | self.seq

    def read(self, id):
        seq = id & ((1 << self.seq_bits) - 1)
        machine = (id >> self.seq_bits) & ((1 << self.machine_bits) - 1)
        time = id >> (self.machine_bits + self.seq_bits)
        return (time + self.epoch, machine, seq)

    def first(self, time):
        base = (time - self.epoch) << (self.machine_bits + self.seq_bits)
        return base | self.machine << self.seq_bits


# ---- The program around your class. ----
def main():
    q = int(input())
    epoch, machine_bits, seq_bits = [int(x) for x in input().split()]
    machines, ids = {}, []

    def maker(number):
        if number not in machines:
            machines[number] = ParcelIds(epoch, machine_bits, seq_bits, number)
        return machines[number]

    office = maker(2 ** machine_bits - 1)
    for _ in range(q - 1):
        words = input().split()
        if words[0] == "make":
            ids.append(maker(int(words[2])).make(int(words[1])))
            print(ids[-1])
        elif words[0] == "read":
            print(*office.read(int(words[1])))
        else:
            low = office.first(int(words[1]))
            print(low, sum(1 for x in ids if x >= low))


main()
