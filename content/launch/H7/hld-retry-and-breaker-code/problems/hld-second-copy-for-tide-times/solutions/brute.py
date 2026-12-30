q = int(input())
delay = int(input())
rows = []
for i in range(q - 1):
    name, begin, ms1, reply1, ms2, reply2 = input().split()
    begin = int(begin)
    end1 = begin + int(ms1)
    good1, good2 = reply1 != "bad", reply2 != "bad"
    rows.append((begin, i, 0, f"{name} send 1"))
    if good1 and end1 <= begin + delay:
        rows.append((end1, i, 1, f"{name} done {reply1}"))
        continue
    send2 = min(end1, begin + delay)
    end2 = send2 + int(ms2)
    rows.append((send2, i, 1, f"{name} send 2"))
    wins = []
    if good1:
        wins.append((end1, 1, reply1, end2, 2))
    if good2:
        wins.append((end2, 2, reply2, end1, 1))
    if not wins:
        rows.append((max(end1, end2), i, 3, f"{name} failed"))
        continue
    end, copy, reply, other_end, other = min(wins)
    if (other_end, other) > (end, copy):
        rows.append((end, i, 2, f"{name} cancel {other}"))
    rows.append((end, i, 3, f"{name} done {reply}"))
for time, _, _, text in sorted(rows):
    print(time, text)
