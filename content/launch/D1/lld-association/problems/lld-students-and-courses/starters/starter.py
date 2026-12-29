class Student:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def enrol(self, course):
        return False

    def drop(self, course):
        return False

    def courses(self):
        return []


class Course:
    def __init__(self, name):
        pass

    def name(self):
        return ""

    def enrol(self, student):
        return False

    def drop(self, student):
        return False

    def students(self):
        return []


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
