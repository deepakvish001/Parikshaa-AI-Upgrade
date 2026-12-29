There are `n` rides; ride `i` was driven by driver `d` during the time `[s, e)`. **Rides of the same driver may overlap.** A driver is **busy** at a moment if at least one of their rides covers it. The city is **crowded** at a moment if **at least `k` different drivers** are busy.

**Find the total number of crowded minutes, and the length of the longest unbroken crowded stretch.** A stretch stays unbroken if, at the minute where some rides end and others start, the city is crowded both just before and just after.

Write the function `busyMinutes(n, k, driver, start, end)` (in Python and C: `busy_minutes`) that returns both numbers.
