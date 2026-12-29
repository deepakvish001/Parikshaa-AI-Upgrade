class Parser:
    def parse(self, content):
        raise NotImplementedError


class SplitParser(Parser):
    def __init__(self, separator):
        pass  # TODO

    def parse(self, content):
        return []


class WholeParser(Parser):
    def parse(self, content):
        return []


class Importer:
    def create_parser(self, file_name):
        return None

    def default_parser(self):
        return None

    def load(self, file_name, content):
        return 0

    def fields(self, file_name):
        return []


class OfficeImporter(Importer):
    pass


# ---- The program around your classes. ----
class LengthParser(Parser):
    def parse(self, content):
        return [str(len(content))]


class AuditImporter(Importer):
    asked = 0

    def create_parser(self, file_name):
        if file_name.endswith(".log"):
            return WholeParser()
        return super().create_parser(file_name)

    def default_parser(self):
        self.asked += 1
        return LengthParser()


def main():
    audit = AuditImporter()
    importers = {"plain": Importer(), "office": OfficeImporter(), "audit": audit}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "load":
            print(importers[a[0]].load(a[1], a[2]))
        elif name == "fields":
            got = importers[a[0]].fields(a[1])
            print(" ".join(got) or "-")
            got.append("changed")
        else:
            print(audit.asked)


main()
