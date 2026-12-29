class Wire:
    def post(self, to, text):
        raise NotImplementedError


class Channel:
    def deliver(self, level, text):
        raise NotImplementedError


class SmsChannel(Channel):
    def __init__(self, wire, phone, most):
        self._wire, self._phone, self._most = wire, phone, most

    def deliver(self, level, text):
        self._wire.post(self._phone, text[:self._most])
        return True


class MailChannel(Channel):
    def __init__(self, wire, address, tag):
        self._wire, self._address, self._tag = wire, address, tag

    def deliver(self, level, text):
        self._wire.post(self._address, f"[{self._tag}] {text}")
        return True


class PagerChannel(Channel):
    def __init__(self, wire, number, least):
        self._wire, self._number, self._least = wire, number, least

    def deliver(self, level, text):
        if level < self._least:
            return False
        self._wire.post(self._number, f"L{level} {text}")
        return True


class AlertRouter:
    def __init__(self):
        self._channels = {}  # a dict keeps the order of adding

    def attach(self, name, channel):
        if name in self._channels:
            return False
        self._channels[name] = channel
        return True

    def detach(self, name):
        return self._channels.pop(name, None) is not None

    def send(self, level, text):
        took = []
        for name, channel in self._channels.items():
            if not channel.deliver(level, text):
                break
            took.append(name)
        return took


# ---- The program around your classes. ----
class PrintedWire(Wire):
    def post(self, to, text):
        print(f'{to}: "{text}"')


class DigestChannel(Channel):
    def __init__(self, wire, to, size):
        self.wire, self.to, self.size, self.seen = wire, to, size, 0

    def deliver(self, level, text):
        self.seen += 1
        if self.seen % self.size:
            return False
        self.wire.post(self.to, f"{self.seen} alerts")
        return True


def main():
    kinds = {"sms": SmsChannel, "mail": MailChannel, "pager": PagerChannel, "digest": DigestChannel}
    wire, router = PrintedWire(), AlertRouter()
    for _ in range(int(input())):
        kind, first, *rest = input().split(" ", 2)
        if kind == "alert":
            print("took", " ".join(router.send(int(first), rest[0])) or "-")
        elif kind == "drop":
            print("ok" if router.detach(first) else "unknown")
        else:
            to, setting = rest[0].split()
            channel = kinds[kind](wire, to, setting if kind == "mail" else int(setting))
            print("ok" if router.attach(first, channel) else "taken")


main()
