class User:
    def __init__(self, role):
        self._role = role

    def role(self):
        return self._role

    def set_role(self, role):
        self._role = role


class Report:
    def title(self):
        raise NotImplementedError

    def read(self, section):
        raise NotImplementedError

    def write(self, section, text):
        raise NotImplementedError

    def clear(self, section):
        raise NotImplementedError


class AccessRules:
    def __init__(self):
        self._allowed = {}

    def allow(self, role, action):
        self._allowed.setdefault(role, []).append(action)

    def forbid(self, role, action):
        if self.can(role, action):
            self._allowed[role].remove(action)

    def can(self, role, action):
        return action in self._allowed.get(role, ())


class GuardedReport(Report):
    def __init__(self, real, user, rules):
        self._real = real
        self._user = user
        self._rules = rules

    def _may(self, *actions):
        role = self._user.role()
        return all(self._rules.can(role, action) for action in actions)

    def title(self):
        return self._real.title()

    def read(self, section):
        return self._real.read(section) if self._may("read") else "denied"

    def write(self, section, text):
        return self._real.write(section, text) if self._may("write") else "denied"

    def clear(self, section):
        return self._real.clear(section) if self._may("write", "clear") else "denied"


# ---- The program around your classes. ----
class FileReport(Report):
    def __init__(self, name):
        self.name, self.texts, self.log = name, {}, []

    def title(self):
        self.log.append("title")
        return self.name + "-report"

    def read(self, section):
        self.log.append("read:" + section)
        return self.texts.get(section, "none")

    def write(self, section, text):
        self.log.append("write:" + section)
        self.texts[section] = text
        return "saved"

    def clear(self, section):
        self.log.append("clear:" + section)
        return "cleared" if self.texts.pop(section, None) else "none"


class SealedReport(FileReport):
    def read(self, section):
        super().read(section)
        return "sealed"

    def write(self, section, text):
        self.log.append("write:" + section)
        return "sealed"

    def clear(self, section):
        super().clear(section)
        return "sealed"


def main():
    rules = AccessRules()
    reports = {"sales": FileReport("sales"), "salary": SealedReport("salary")}
    users, guards = {}, {}

    def guard(name, report):
        if (name, report) not in guards:
            guards[name, report] = GuardedReport(reports[report], users[name], rules)
        return guards[name, report]

    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "allow":
            rules.allow(a[0], a[1])
        elif cmd == "forbid":
            rules.forbid(a[0], a[1])
        elif cmd == "can":
            print("yes" if rules.can(a[0], a[1]) else "no")
        elif cmd == "user":
            if a[0] in users:
                users[a[0]].set_role(a[1])
            else:
                users[a[0]] = User(a[1])
        elif cmd == "title":
            print(guard(a[0], a[1]).title())
        elif cmd == "read":
            print(guard(a[0], a[1]).read(a[2]))
        elif cmd == "write":
            print(guard(a[0], a[1]).write(a[2], a[3]))
        elif cmd == "clear":
            print(guard(a[0], a[1]).clear(a[2]))
        elif cmd == "lend":
            print(GuardedReport(guard(a[0], a[2]), users[a[1]], rules).read(a[3]))
        else:
            log = reports[a[0]].log
            print(" ".join(log) or "-")
            log.clear()


main()
