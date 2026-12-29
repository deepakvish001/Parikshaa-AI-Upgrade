class Wire:
    def post(self, to, text):
        raise NotImplementedError


class Channel:
    def deliver(self, level, text):
        raise NotImplementedError


class OldRouter:
    def __init__(self, wire):
        self.wire = wire
        self.phone, self.sms_most = None, 0
        self.address, self.mail_tag = None, ""
        self.pager, self.pager_least = None, 0

    def set_sms(self, phone, most):
        self.phone, self.sms_most = phone, most

    def set_mail(self, address, tag):
        self.address, self.mail_tag = address, tag

    def set_pager(self, number, least):
        self.pager, self.pager_least = number, least

    def send(self, level, text):
        took = []
        if self.phone is not None:
            self.wire.post(self.phone, text[:self.sms_most])
            took.append("sms")
        if self.address is not None:
            self.wire.post(self.address, f"[{self.mail_tag}] {text}")
            took.append("mail")
        if self.pager is not None and level >= self.pager_least:
            self.wire.post(self.pager, f"L{level} {text}")
            took.append("pager")
        return took
# TODO: let every channel carry its own settings; then OldRouter can go
class SmsChannel(Channel):
    def __init__(self, wire, phone, most):
        pass

    def deliver(self, level, text):
        return False


class MailChannel(Channel):
    def __init__(self, wire, address, tag):
        pass

    def deliver(self, level, text):
        return False


class PagerChannel(Channel):
    def __init__(self, wire, number, least):
        pass

    def deliver(self, level, text):
        return False


class AlertRouter:
    def attach(self, name, channel):
        return False

    def detach(self, name):
        return False

    def send(self, level, text):
        return []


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
