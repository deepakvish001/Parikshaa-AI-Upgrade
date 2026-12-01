Jab koi family fit na ho, problem ko chhota karo: n = 1, 2, 3, 4, 5 hal karo, table banao, aur niyam dhoondho.

Udaharan: positive integers ke kitne pairs (a, b) me a < b aur a + b = n hai?

| n | pairs | ginti |
|---|---|---|
| 3 | (1, 2) | 1 |
| 4 | (1, 3) | 1 |
| 5 | (1, 4), (2, 3) | 2 |
| 6 | (1, 5), (2, 4) | 2 |
| 7 | (1, 6), (2, 5), (3, 4) | 3 |

Guess: (n − 1) / 2, neeche round karke. **Proof**: a pair tay kar deta hai, kyunki b = n − a. Hame a ≥ 1 aur a < n − a chahiye, to 1 ≤ a < n / 2, aur aise a (n − 1) / 2 hain, neeche round karke. Ab guess ek tathya hai.

Table me 5 rows hain; tests 10^9 tak jaate hain. Proof aksar 2 lines ka hota hai, aur use likhte waqt aksar pata chalta hai ki guess kahan galat hai.

Tareeka:

1. Chhote jawab haath se ya 10-line ke brute force se nikaalo.
2. Fit hone wala niyam guess karo.
3. Use prove karo, ya kam se kam 1000 tak har n par brute force se tulna karo.
4. Tabhi tez version submit karo.

Kadam 3 optional nahi hai; galat-fehmi wala section dikhata hai kyun.
