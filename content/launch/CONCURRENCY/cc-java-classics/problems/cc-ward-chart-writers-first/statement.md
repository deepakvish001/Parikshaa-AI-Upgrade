A hospital ward has one patient chart on a screen. Nurses only **read** it, and many may read at once. Doctors **write** on it, and a writer must be completely alone.

**Write the class `ChartLock`** with `void startRead() throws InterruptedException`, `void endRead()`, `void startWrite() throws InterruptedException` and `void endWrite()`.

The rules:

- A reader gets in at once if no writer is inside **and no writer is waiting**. Otherwise the reader waits.
- A writer gets in when nobody is inside and every writer who called earlier has gone in or given up.
- So when the chart becomes free, a waiting writer goes before all waiting readers. Writers go **in the order they called**. When no writer is inside or waiting, all waiting readers get in together.
- A waiting writer may be **called away**: the thread is interrupted, `startWrite` throws `InterruptedException`, and from then on that writer counts for nothing. Readers or writers who waited only because of this writer must move on at once.

Do not busy-wait: a waiting thread must be blocked. The program around your class is written for you. It sends one thread per person, and after every event waits until all threads are quiet and prints who is inside.
