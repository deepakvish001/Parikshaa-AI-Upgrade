class Doctor:
    def __init__(self, name, limit):
        self._name = name
        self._limit = limit
        self._patients = []

    def name(self):
        return self._name

    def patients(self):
        return list(self._patients)

    def accept(self, patient):
        if patient.doctor() is self:
            return "same"
        patient.leave()
        if len(self._patients) >= self._limit:
            return "full"
        self._patients.append(patient)
        patient._set_doctor(self)
        return "ok"

    def release(self, patient):
        if patient.doctor() is not self:
            return False
        self._patients.remove(patient)
        patient._set_doctor(None)
        return True

    def hand_over(self, other):
        return sum(other.accept(p) == "ok" for p in self.patients())


class Patient:
    def __init__(self, name):
        self._name = name
        self._doctor = None

    def name(self):
        return self._name

    def doctor(self):
        return self._doctor

    def move_to(self, doctor):
        return doctor.accept(self)

    def leave(self):
        return self._doctor is not None and self._doctor.release(self)

    def _set_doctor(self, doctor):  # only for Doctor
        self._doctor = doctor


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
