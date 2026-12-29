q = int(input())
size, patience = [int(x) for x in input().split()]
waiting = []
for order in range(q - 1):
    words = input().split()
    now = int(words[1])
    waiting = sorted(r for r in waiting if now <= r[2] + patience)
    if words[0] == "take":
        print("doing " + waiting.pop(0)[3] if waiting else "idle")
        continue
    waiting = sorted(waiting + [(int(words[3]), order, now, words[2])])
    if len(waiting) > size:
        print("dropped", waiting.pop()[3])
    else:
        print("kept all")
