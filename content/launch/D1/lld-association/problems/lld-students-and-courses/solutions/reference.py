class Student:
    def __init__(self, name):
        self._name = name
        self._courses = []

    def name(self):
        return self._name

    def enrol(self, course):
        if course in self._courses:
            return False
        self._courses.append(course)
        course.enrol(self)
        return True

    def drop(self, course):
        if course not in self._courses:
            return False
        self._courses.remove(course)
        course.drop(self)
        return True

    def courses(self):
        return list(self._courses)


class Course:
    def __init__(self, name):
        self._name = name
        self._students = []

    def name(self):
        return self._name

    def enrol(self, student):
        if student in self._students:
            return False
        self._students.append(student)
        student.enrol(self)
        return True

    def drop(self, student):
        if student not in self._students:
            return False
        self._students.remove(student)
        student.drop(self)
        return True

    def students(self):
        return list(self._students)


# ---- The program around your classes. ----
def main():
    students, courses = {}, {}

    def student(name):
        if name not in students:
            students[name] = Student(name)
        return students[name]

    def course(name):
        if name not in courses:
            courses[name] = Course(name)
        return courses[name]

    def show(answer):
        if isinstance(answer, list):
            print(" ".join(x.name() for x in answer) or "-")
        else:
            print("yes" if answer else "no")

    for _ in range(int(input())):
        what, a, *b = input().split()
        if what == "enrol":
            show(student(a).enrol(course(b[0])))
        elif what == "admit":
            show(course(a).enrol(student(b[0])))
        elif what == "drop":
            show(student(a).drop(course(b[0])))
        elif what == "remove":
            show(course(a).drop(student(b[0])))
        elif what == "courses":
            show(student(a).courses())
        elif what == "students":
            show(course(a).students())
        else:
            student(a).courses().clear()
            course(b[0]).students().clear()


main()
