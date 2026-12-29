import json
from datetime import date, timedelta


def nights(c):
    start = date.fromisoformat(c["first"])
    total = (date.fromisoformat(c["last"]) - start).days + 1
    done, asked = 0, []
    for night in c["nights"]:
        left = 10 ** 9 if night["power"] is None else night["power"]
        while done < total and left >= 1:
            size = min(night["days"], total - done)
            asked.append([str(start + timedelta(days=done)), str(start + timedelta(days=done + size - 1))])
            if left < 3:
                break
            left -= 3
            done += size
    return {"asked": asked, "missing": []}


for _ in range(int(input())):
    print(json.dumps(nights(json.loads(input())), sort_keys=True))
