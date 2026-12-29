class Wire:
    def put(self, line):
        print(line)


class Channel:
    def send(self, to, text):
        raise NotImplementedError


class Message:
    def send(self, to, text):
        raise NotImplementedError

    def waiting(self, to):
        return 0


class SmsChannel(Channel):
    PART = 16

    def __init__(self, wire):
        self._wire = wire

    def send(self, to, text):
        for i in range(0, len(text), self.PART):
            self._wire.put(f"sms {to} [{text[i:i + self.PART]}]")
        return True


class MailChannel(Channel):
    def __init__(self, wire):
        self._wire = wire

    def send(self, to, text):
        self._wire.put(f"mail {to} {len(text)} [{text}]")
        return True


class PlainMessage(Message):
    def __init__(self, channel):
        self._channel = channel

    def send(self, to, text):
        return self._channel.send(to, text)


class UrgentMessage(Message):
    def __init__(self, channel, tries):
        self._channel, self._tries = channel, tries

    def send(self, to, text):
        return any(self._channel.send(to, "URGENT " + text) for _ in range(self._tries))


class DigestMessage(Message):
    def __init__(self, channel, size):
        self._channel, self._size = channel, size
        self._texts = {}

    def send(self, to, text):
        texts = self._texts.setdefault("all", [])
        texts.append(text)
        if len(texts) < self._size:
            return True
        sent = self._channel.send(to, " / ".join(texts))
        if sent:
            texts.clear()
        return sent

    def waiting(self, to):
        return len(self._texts.get("all", []))


# ---- The program around your classes. ----
class RadioChannel(Channel):
    def __init__(self, wire):
        self.wire, self.calls = wire, 0

    def send(self, to, text):
        self.calls += 1
        good = self.calls % 3 != 0
        self.wire.put(f"radio {to} [{text}]" if good else f"radio lost {to}")
        return good


def main():
    wire = Wire()
    channels, messages = {}, {}
    kinds = {"sms": SmsChannel, "mail": MailChannel, "radio": RadioChannel}
    for _ in range(int(input())):
        name, key, a, *rest = input().split(" ", 3)
        if name == "channel":
            channels[key] = kinds[a](wire)
        elif name == "plain":
            messages[key] = PlainMessage(channels[a])
        elif name == "urgent":
            messages[key] = UrgentMessage(channels[a], int(rest[0]))
        elif name == "digest":
            messages[key] = DigestMessage(channels[a], int(rest[0]))
        elif name == "send":
            print("yes" if messages[key].send(a, rest[0]) else "no")
        else:
            print(messages[key].waiting(a))


main()
