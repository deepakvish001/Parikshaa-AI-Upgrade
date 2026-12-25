The hostel gate register has `n` entries. Each entry is a student's name and the number of minutes after 9 pm at which the student came in. A negative number means before 9 pm.

The warden allows `limit` minutes. A student is **late** when the minutes are **more than** `limit`.

**Write `static List<String> lateNames(List<Entry> register, int limit)`.** `Entry` is `record Entry(String name, int minutes)`. Return the names of the late students **in capital letters**, in register order. A student who came late twice appears twice. If nobody is late, return an empty list; the program then prints `NONE`.

Try to do it with one stream: keep some entries, then change each one into a name.
