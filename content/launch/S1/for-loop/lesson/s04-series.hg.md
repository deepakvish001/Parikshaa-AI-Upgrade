**Series** aise terms ka jod ya guna hai jo ek niyam maante hain. Loop variable aksar term ka number hota hai:

- 1 + 2 + … + n: `sum += i` (0 se shuru).
- 1 × 2 × … × n (ise **n factorial** kehte hain, n! likhte hain): `product *= i` (1 se shuru).
- 1² + 2² + … + n²: `sum += i * i`.

Udaharan 3 10! = 3628800 aur 1² + … + 10² = 385 nikaalta hai. Factorial bahut tezi se badhte hain: 13! hi 2^31 − 1 paar kar jaata hai aur 20! lagbhag 2.4·10^18 hai, jitna sabse zyada `long long` / `long` rakh sakta hai. 64 bits use karo aur seemaayein jaancho.

Jab har term pichhle par tika ho, to term ko apne variable me rakho aur har round update karo, jaise neeche ka dry run dugne hote term ke saath karta hai. Ye har baar shuru se nikaalne se tez aur zyada safe hai.
