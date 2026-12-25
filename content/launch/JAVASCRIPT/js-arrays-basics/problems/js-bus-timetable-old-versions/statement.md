A depot keeps every version of its timetable. A timetable is an array of routes, and a route is an object `{ no, stops }` where `stops` is an array of stop names.

**Write `changeStop(routes, r, s, name)`** (`r` and `s` are counted from `0`). It returns the timetable in which stop `s` of route `r` is `name`. Rules:
- The timetable you were given, and everything inside it, **stays as it was**.
- A route that does not change must be **the very same object** in the new timetable, not a copy.
- If that stop already has this name, return `routes` itself.

The program around your function starts each change from any earlier version. After each change it prints whether it got a new array, and how many routes are the same object as before. At the end it prints every version.
