class CanPrint:
    def print_page(self, page):
        raise NotImplementedError


class CanScan:
    def scan_page(self, page):
        raise NotImplementedError


class CanFax:
    def fax_page(self, page, number):
        raise NotImplementedError


class Machine(CanPrint, CanScan, CanFax):
    """The old wide interface: print, scan and fax."""


class SimplePrinter(Machine):
    def __init__(self, name):
        self.name = name

    def print_page(self, page):
        return f"{self.name} printed {page}"

    def scan_page(self, page):
        return ""  # this machine cannot scan

    def fax_page(self, page, number):
        return ""  # this machine cannot fax


class CopyMachine(Machine):
    def __init__(self, name):
        self.name = name  # TODO


class OfficeMachine(Machine):
    def __init__(self, name):
        self.name = name
        self.scans = 0

    def print_page(self, page):
        return f"{self.name} printed {page}"

    def scan_page(self, page):
        self.scans += 1
        return f"{self.name} scan {self.scans} {page}"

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
