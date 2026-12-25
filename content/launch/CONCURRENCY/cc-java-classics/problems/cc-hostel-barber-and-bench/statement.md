On Sunday one barber sits in the hostel corridor. He has **one cutting chair** and a bench with room for `k` waiting students. When nobody is there, he sleeps.

**Write the class `BarberShop`**, made with `new BarberShop(k)`.

- `boolean visit(int id)` is called by a student's thread. If `k` students already sit on the bench, it returns `false` at once. Otherwise he sits down, and the call returns `true` **only after his own haircut is done**. The one in the cutting chair is not on the bench.
- `int call()` is called by the barber's thread. It sleeps while the bench is empty, then moves the student who has waited **longest** into the chair and returns his `id`.
- `void done()` is called by the barber when the haircut is over. It lets that student, and only him, go.
- `void close()` is called once, at the end of the day. After it, `call()` serves those still waiting and then returns `-1`.
