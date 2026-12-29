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
    def __init__(self, wire):
        pass  # TODO

    def send(self, to, text):
        return False


class MailChannel(Channel):
    def __init__(self, wire):
        pass

    def send(self, to, text):
        return False


class PlainMessage(Message):
    def __init__(self, channel):
        pass

    def send(self, to, text):
        return False


class UrgentMessage(Message):
    def __init__(self, channel, tries):
        pass

    def send(self, to, text):
        return False


class DigestMessage(Message):
    def __init__(self, channel, size):
        pass

    def send(self, to, text):
        return False

    def waiting(self, to):
        return 0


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
