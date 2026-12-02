Player dry-run program chalata hai: udaharan 1 ka stress loop, buggy Kadane ke saath, itna chhota banaya hua ki dekh sako. Seed 161, n 1 se 3, values -4 se 6. Har test print hota hai, sirf failing wala nahi, aur loop pehle mismatch par rukta hai.

| test | a | brute | fast | nateeja |
|---|---|---|---|---|
| 1 | -1 6 | 6 | 6 | ok |
| 2 | 0 5 | 5 | 5 | ok |
| 3 | -3 0 -1 | 0 | 0 | ok |
| 4 | -3 3 | 3 | 3 | ok |
| 5 | 6 0 | 6 | 6 | ok |
| 6 | 2 | 2 | 2 | ok |
| 7 | -1 -3 | -1 | 0 | MISMATCH: ruko |

3 cheezein dekho:

- **Test 3 kareeb tha.** Uski saari values 0 ya usse neeche hain, par usme ek 0 hai, aur stretch `0` ka sum sach me 0 hai. To `best = 0` kismat se sahi jawab deta hai. Bug ko chahiye ki har value negative ho.
- **Loop pehle mismatch par rukta hai.** Tests 8, 9, ... kabhi bante hi nahi. Print hui line me sab kuch hai jo chahiye: input, sahi jawab aur galat jawab.
- **Failing test chhota hai.** 2 values ke saath stretches `-1`, `-3` aur `-1 -3` hain, sums -1, -3 aur -4. Sabse bada -1 hai, aur jo solution 0 print karta hai usne khaali stretch chun liya hai.

Player me cells abhi ke test ki values hain, variables test number aur 2 jawab dikhate hain, aur output har test par 1 line badhta hai. Play dabaane se pehle bolo ki test 7 ke liye tez solution kya print karta hai, aur kyun.
