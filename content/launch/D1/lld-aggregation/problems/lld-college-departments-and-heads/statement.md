**Write the classes `Teacher` and `Department`**: a tree of departments whose heads and teachers may work in several departments at once.

`Teacher(name)`: `name()` returns the name, and `hours()` returns the teacher's weekly hours in **all** departments together.

`Department(name)` makes a department with nothing above it:

- `open(name)` makes a new department directly under this one and returns it. Names may repeat, even under the same department.
- `path()` returns the names from the top down to this one, joined with `/`.
- `setHead(teacher)` makes the teacher the head and replaces the old one. A teacher may head many departments. Heading costs no hours.
- `head()` returns this department's own head. Without one it is the head of the nearest department above that has one, or null (`None` in Python).
- `engage(teacher, hours)` lets the teacher teach `hours` a week here and returns true. If he teaches here already, the new hours **replace** the old ones here. A teacher may have at most `20` hours in all departments together; if it would be more, it returns false and nothing changes.
- `hours()` returns the hours taught here and in every department below.
- `people()` returns the names of all own heads and teachers here and in every department below, each **once**, in alphabetical order.
- `close()` closes this department and every one below it. Each of them loses its head and its teachers, who live on and get those hours free. Each is then like a new `Department(name)`: nothing above it, nothing below it.

Different teachers always have different names. You may add methods of your own.

In Python the method is `set_head`.
