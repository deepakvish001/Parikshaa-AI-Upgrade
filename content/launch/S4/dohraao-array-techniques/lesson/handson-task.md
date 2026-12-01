A hostel study room in Kota has a light that runs on mains power. The warden logs n hours as a string: `1` means the power was on, `0` means a power cut. An inverter can cover at most k power-cut hours in one stretch. **Print the length of the longest stretch of hours in which the room stays lit**, that is, the longest stretch with at most k zeros.

The first line has `n` and `k` (1 ≤ n ≤ 2·10^5, 0 ≤ k ≤ n). The second line is the string of `n` characters, each `0` or `1`. Print 1 number. If every hour is a cut and k = 0, print 0.

For `n = 10`, `k = 2` and `1101001110`, hours 4 to 9 hold `100111`: 2 cuts, length 6. No longer stretch has 2 cuts or fewer, so print 6. For `n = 8`, `k = 0` and `11011110`, the longest stretch with no cut is hours 4 to 7, so print 4.

The brute force tries every start and end: O(n²), too slow for 2·10^5. The starter reads the input and prints `best`; fill in the window.
