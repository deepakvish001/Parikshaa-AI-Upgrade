import json


class Bucket:
    def __init__(self, size, per_minute):
        self.size, self.per_minute = size, per_minute
        self.tokens, self.last = size, 0
    def take(self, now, n):
        came_in = (now - self.last) * self.per_minute // 60
        self.tokens = min(self.size, self.tokens + came_in)
        self.last = now
        if n > self.tokens:
            return False
        self.tokens -= n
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
