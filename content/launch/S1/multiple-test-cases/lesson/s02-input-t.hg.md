Statement aksar ise aise kehta hai:

```text
The first line contains t (1 <= t <= 10^4), the number of test cases.
Each test case is one line with two integers a and b.
For each test case, print a + b on its own line.
```

To 3 cases ka input aisa dikhta hai, aur output me theek 3 lines hoti hain:

| input line | matlab | output line |
|---|---|---|
| `3` | t: aage teen cases hain | – |
| `2 5` | case 1 | `7` |
| `10 -4` | case 2 | `6` |
| `7 7` | case 3 | `14` |

Udaharan 1 pehle t padhta hai, phir loop t baar chalata hai. Andar wo ek case padhta hai aur uska jawab turant chhaap deta hai; judge poora output sirf ant me milaata hai.

**Sum-of-n wali line.** Jab har case ka apna size n ho, statements aisa vaada jodte hain:

```text
1 <= t <= 10^4, 1 <= n <= 2 * 10^5,
the sum of n over all test cases does not exceed 2 * 10^5.
```

Iska matlab **poore input** me kul milaakar zyada se zyada 2 * 10^5 numbers hain: ek bada case, ya 10^4 chhote. Har number ek baar padhna tez hai. Par **har** case ke andar 2 * 10^5 tak ka loop 10^4 * 2 * 10^5 = 2 * 10^9 steps chalega: TLE. Har case me usi case ke n ke saath kaam karo, sabse bade n ke saath kabhi nahi.
