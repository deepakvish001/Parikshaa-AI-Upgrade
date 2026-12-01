In a boys' hostel in Kota, the evening study hall is open to everyone. Each student comes once: student `i` is in the hall from minute `l` to minute `r`, and **both** minutes are included. So a student with `l = 4` and `r = 4` is there for exactly minute 4.

Sharma sir, the warden, must sign the register of every student who used the hall. He does this in **rounds**. A round happens at one minute `x`: Sharma sir walks in and signs for every student who is in the hall at minute `x`, that is, every student with `l ≤ x ≤ r`. A student who arrives exactly at minute `x`, or leaves exactly at minute `x`, is still signed.

Walking up to the third floor is tiring, so Sharma sir wants as few rounds as possible. **For each evening, print the fewest rounds so that every student is signed at least once.**

Write the function `fewestRounds(students)` (in Python and C: `fewest_rounds`) that returns this number for one evening. The students are given in any order. There is at least one student, so at least one round is always needed.
