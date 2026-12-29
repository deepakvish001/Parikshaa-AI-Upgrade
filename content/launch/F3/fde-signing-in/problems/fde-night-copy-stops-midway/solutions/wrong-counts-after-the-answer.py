import sys
import json


class Clock:
    def __init__(self):
        self.time = 0

    def now(self):
        return self.time


class SignIn:
    """The service's sign-in: it answers from a list, and each call takes time."""

    def __init__(self, answers, clock):
        self.answers, self.clock, self.began = answers, clock, []

    def new_token(self):
        r = self.answers[min(len(self.began), len(self.answers) - 1)]
        self.began.append(self.clock.time)
        if len(self.began) > 5000:
            sys.exit("more than 5000 sign-ins: does your loop end?")
        self.clock.time += r["takes"]
        return {"access_token": "t%d" % len(self.began), "expires_in": r["expires_in"]}


class TokenBox:
    def __init__(self, signin, clock):
        self.signin = signin
        self.clock = clock
        self.token = None
        self.renew_at = 0

    def get(self):
        now = self.clock.now()
        if self.token is None or now >= self.renew_at:
            answer = self.signin.new_token()
            life = answer["expires_in"]
            self.token = answer["access_token"]
            self.renew_at = self.clock.now() + life - min(60, life // 2)
        return self.token


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        clock = Clock()
        signin = SignIn(case["signins"], clock)
        box = TokenBox(signin, clock)
        tokens = []
        for seconds in case["work"]:
            tokens.append(box.get())
            clock.time += seconds
        print(json.dumps({"tokens": tokens, "signins": signin.began}, sort_keys=True))


main()
