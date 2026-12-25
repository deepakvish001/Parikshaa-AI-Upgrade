def key(label):
    sec, rack, slot = label.split("-")
    return (sec, int(rack), int(slot))


for _ in range(int(input())):
    left = input().split()[1:]
    out = []
    while left:
        best = 0
        for i in range(1, len(left)):
            if key(left[i]) < key(left[best]):
                best = i
        out.append(left.pop(best))
    print(" ".join(out) if out else "EMPTY")
