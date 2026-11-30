A hostel mess writes down its profit or loss for each of `n` days. A positive number is a profit, and a negative number is a loss. The warden wants the **best stretch of consecutive days**: the one with the biggest total.

Read `n` (1 ≤ n ≤ 2 · 10^5). Then read `n` integers `a[1..n]`, each with |a[i]| ≤ 10^9. Print 3 numbers on 1 line: the best total, the first day `l` and the last day `r` of the stretch. Days are numbered from 1. The stretch has at least 1 day.

If several stretches give the same best total, print the one that **ends first**. If there is still a tie, print the one that **starts first**.

Watch 3 things: every day can be a loss, the total can pass 2^31, and the tie rule decides `>` against `>=` and `cur < 0` against `cur <= 0`.

For `8` days with `-120 300 -50 200 -400 150 100 -30`, print `450 2 4`. For `4` days with `4 -4 1 3`, the stretches `1..1`, `3..4` and `1..4` all give 4, and `1..1` ends first, so print `4 1 1`.
