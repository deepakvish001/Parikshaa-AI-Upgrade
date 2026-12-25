import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    holder, back, uses = [], [], []
    for i in range(q):
        t, s = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        if t == 1:
            free = [g for g in range(len(uses)) if holder[g] == 0]
            if free:
                g = max(free, key=lambda x: back[x])
            else:
                g = len(uses)
                holder.append(0)
                back.append(0)
                uses.append(0)
            holder[g] = s
            uses[g] += 1
        else:
            g = holder.index(s)
            holder[g] = 0
            back[g] = i
    print(len(uses), max(uses))


main()
