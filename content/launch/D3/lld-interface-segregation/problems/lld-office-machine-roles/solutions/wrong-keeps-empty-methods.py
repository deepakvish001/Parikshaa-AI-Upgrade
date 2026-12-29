class CanPrint:
    def print_page(self, page):
        raise NotImplementedError


class CanScan:
    def scan_page(self, page):
        raise NotImplementedError


class CanFax:
    def fax_page(self, page, number):
        raise NotImplementedError


class SimplePrinter(CanPrint, CanScan, CanFax):
    def __init__(self, name):
        self.name = name

    def scan_page(self, page):
        return ""

    def fax_page(self, page, number):
        return ""

    def print_page(self, page):
        return f"{self.name} printed {page}"


class CopyMachine(CanPrint, CanScan):
    def __init__(self, name):
        self.name = name
        self._scans = 0

    def print_page(self, page):
        return f"{self.name} printed {page}"

    def scan_page(self, page):
        self._scans += 1
        return f"{self.name} scan {self._scans} {page}"


class OfficeMachine(CopyMachine, CanFax):
    def fax_page(self, page, number):
        return f"{self.name} sent {page} to {number}"


# ---- The program around your classes. ----
def main():
    kinds = {"simple": SimplePrinter, "copy": CopyMachine, "office": OfficeMachine}
    machines = {}
    for _ in range(int(input())):
        what, name, *rest = input().split()
        if what in kinds:
            machines[name] = kinds[what](name)
            continue
        m = machines[name]
        roles = {"print": isinstance(m, CanPrint), "scan": isinstance(m, CanScan), "fax": isinstance(m, CanFax)}
        if what == "can":
            print(" ".join(r for r in roles if roles[r]) or "-")
        elif not roles[what]:
            print("cannot")
        elif what == "print":
            print(m.print_page(rest[0]))
        elif what == "scan":
            print(m.scan_page(rest[0]))
        else:
            print(m.fax_page(rest[0], rest[1]))


main()
