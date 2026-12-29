class Doctor:
    def __init__(self, name, limit):
        pass  # TODO

    def name(self):
        return ""

    def patients(self):
        return []

    def accept(self, patient):
        return ""

    def release(self, patient):
        return False

    def hand_over(self, other):
        return 0


class Patient:
    def __init__(self, name):
        pass

    def name(self):
        return ""

    def doctor(self):
        return None

    def move_to(self, doctor):
        return ""

    def leave(self):
        return False


# ---- The program around your classes. ----
def main():
    doctors, patients = {}, {}

    def patient(name):
        if name not in patients:
            patients[name] = Patient(name)
        return patients[name]

    for _ in range(int(input())):
        what, a, *b = input().split()
        if what == "doctor":
            doctors[a] = Doctor(a, int(b[0]))
            continue
        if what == "accept":
            answer = doctors[a].accept(patient(b[0]))
        elif what == "move":
            answer = patient(a).move_to(doctors[b[0]])
        elif what == "hand":
            answer = doctors[a].hand_over(doctors[b[0]])
        elif what == "patients":
            answer = " ".join(p.name() for p in doctors[a].patients()) or "-"
        elif what == "whose":
            d = patient(a).doctor()
            answer = "-" if d is None else d.name()
        else:
            done = patient(a).leave() if what == "leave" else doctors[a].release(patient(b[0]))
            answer = "yes" if done else "no"
        print(answer)


main()
