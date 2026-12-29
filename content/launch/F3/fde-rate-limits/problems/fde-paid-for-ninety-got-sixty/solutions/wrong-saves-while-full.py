import json


class Bucket:
    def __init__(self, size, per_minute):
        self.top, self.per_minute = size * 60, per_minute
        self.level, self.last = self.top, 0  # in sixtieths of a token

    def take(self, now, n):
        came_in = (now - self.last) * self.per_minute + getattr(self, "part", 0)
        self.part = came_in % 60
        self.level = min(self.top, self.level + came_in // 60 * 60)
        self.last = now
        if n * 60 > self.level:
            return False
        self.level -= n * 60
        return True


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        bucket, answers, sent = Bucket(case["size"], case["per_minute"]), [], 0
        for now, n in case["asks"]:
            ok = bucket.take(now, n)
            answers.append(ok)
            sent += n if ok else 0
        print(json.dumps({"answers": answers, "sent": sent}, sort_keys=True))


main()
