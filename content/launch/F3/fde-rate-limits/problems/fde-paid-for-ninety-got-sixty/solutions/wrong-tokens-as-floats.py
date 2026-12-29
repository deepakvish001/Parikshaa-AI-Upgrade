import json


class Bucket:
    def __init__(self, size, per_minute):
        self.top, self.per_minute = float(size), per_minute
        self.level, self.last = self.top, 0  # in sixtieths of a token

    def take(self, now, n):
        self.level = min(self.top, self.level + (now - self.last) * self.per_minute / 60)
        self.last = now
        if n > self.level:
            return False
        self.level -= n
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
