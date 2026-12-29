import json


def day(files, computers, per):
    starts = [None] * len(files)
    moments = sorted({f[1] for f in files})
    while moments:
        now = moments.pop(0)
        while True:
            busy = [files[i][0] for i, s in enumerate(starts) if s is not None and s <= now < s + files[i][2]]
            may = [i for i, s in enumerate(starts) if s is None and files[i][1] <= now and busy.count(files[i][0]) < per]
            if len(busy) >= computers or not may:
                break
            starts[may[0]] = now
            end = now + files[may[0]][2]
            if end not in moments:
                moments = sorted(moments + [end])
    longest = {}
    for (who, at, _), s in zip(files, starts):
        longest[who] = max(longest.get(who, 0), s - at)
    return {"starts": starts, "longest": longest}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps({"as_it_was": day(c["files"], c["computers"], c["computers"]), "with_the_rule": day(c["files"], c["computers"], c["per"])}, sort_keys=True))
