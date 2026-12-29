class Notifier:
    def send(self, to, text):
        raise NotImplementedError


class SmsVendor:
    def __init__(self, log):
        self.log, self.known, self.trouble, self.left, self.tickets = log, set(), "", 0, 0

    def submit(self, text, numbers):
        self.log.append(f"submit:{text}:{','.join(numbers)}")
        if self.left > 0:
            self.left -= 1
            return -2 if self.trouble == "busy" else -7
        if any(n not in self.known for n in numbers):
            return -1
        self.tickets += 1
        return self.tickets


class ChatError(Exception):
    def __init__(self, code):
        super().__init__(code)
        self.code = code


class ChatVendor:
    def __init__(self, log):
        self.log, self.known, self.trouble, self.left, self.sessions = log, set(), "", 0, 0

    def open(self, user):
        self.log.append(f"open:{user}")
        if user not in self.known:
            raise ChatError("no-user")
        self.sessions += 1
        return self.sessions

    def push(self, session, text):
        self.log.append(f"push:{session}:{text}")
        if self.left > 0:
            self.left -= 1
            raise ChatError("slow-down" if self.trouble == "busy" else "line-cut")

    def close(self, session):
        self.log.append(f"close:{session}")


class SmsNotifier(Notifier):
    WORDS = {-1: "bad-address", -2: "busy"}

    def __init__(self, vendor):
        self._vendor = vendor

    def send(self, to, text):
        code = self._vendor.submit(text, ["+91" + to])
        return "sent" if code > 0 else self.WORDS.get(code, "failed")


class ChatNotifier(Notifier):
    WORDS = {"no-user": "bad-address", "slow-down": "busy"}

    def __init__(self, vendor):
        self._vendor = vendor

    def send(self, to, text):
        try:
            session = self._vendor.open(to)
            try:
                self._vendor.push(session, text)
            finally:
                self._vendor.close(session)
            return "sent"
        except ChatError as error:
            return self.WORDS.get(error.code, "failed")


class AlertDesk:
    def __init__(self):
        self._notifiers = []

    def add_notifier(self, notifier):
        self._notifiers.append(notifier)

    def alert(self, to, text):
        answer = "failed"
        for notifier in self._notifiers:
            if not isinstance(notifier, (SmsNotifier, ChatNotifier)):
                continue
            answer = notifier.send(to, text)
            if answer == "sent":
                break
        return answer


# ---- The program around your classes. ----
class LetterBox(Notifier):
    def __init__(self, log):
        self.log = log

    def send(self, to, text):
        self.log.append(f"letter:{to}:{text}")
        return "sent" if len(text) <= 10 else "failed"


def main():
    log = []
    desk, vendors = AlertDesk(), {"sms": SmsVendor(log), "chat": ChatVendor(log)}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            log.clear()
            desk, vendors = AlertDesk(), {"sms": SmsVendor(log), "chat": ChatVendor(log)}
        elif name == "add":
            if a[0] == "letter":
                desk.add_notifier(LetterBox(log))
            else:
                adapter = SmsNotifier if a[0] == "sms" else ChatNotifier
                desk.add_notifier(adapter(vendors[a[0]]))
        elif name == "know":
            vendors[a[0]].known.add("+91" + a[1] if a[0] == "sms" else a[1])
        elif name == "trouble":
            vendors[a[0]].trouble, vendors[a[0]].left = a[1], int(a[2])
        elif name == "alert":
            print(desk.alert(a[0], a[1]))
        else:
            print(" ".join(log) or "-")
            log.clear()


main()
