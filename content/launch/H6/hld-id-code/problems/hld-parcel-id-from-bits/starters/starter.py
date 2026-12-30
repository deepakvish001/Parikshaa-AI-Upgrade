class ParcelIds:
    def __init__(self, epoch, machine_bits, seq_bits, machine):
        # TODO: the settings, and what the machine remembers
        pass

    def make(self, now):
        return 0

    def read(self, id):
        return (0, 0, 0)

    def first(self, time):
        return 0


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
