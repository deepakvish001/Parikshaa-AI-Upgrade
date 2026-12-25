A district has `n` police stations and `m` two-way roads, and you can travel from any station to any other. Road `j` joins `a[j]` and `b[j]` and has a **heat** of `w[j]`. Two stations may have several roads between them, and a road may even lead back to where it started.

The government will open forensic labs inside `k` of the stations. Every station sends one blood sample to a lab by any route it likes. A sample is damaged by the **hottest single road** on its route, not by the length of the route. So each station picks the lab and the route that make this hottest road as cool as possible. A station with its own lab has damage `0`.

**For every `k` from `1` to `n`, choose the `k` stations so that the total damage over all stations is as small as possible, and report that total.** Each `k` is chosen on its own.

Write the function `labDamage(n, a, b, w)` (in Python and C: `lab_damage`) that returns the `n` totals.
