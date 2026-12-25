## Samasya

**Probability nikalo ki do random alag students ke paas milkar bat aur ball dono hon.**

```text
Input   Output
4       2 3
1100
1010
```

6 jodiyan hain. Jodi tab fail hai jab dono ke paas bat na ho (students 3 aur 4) ya dono ke paas ball na ho (students 2 aur 4). Yaani 2 jodiyan fail, to 6 me se 4 chalti hain, matlab 2/3.

## Samasya samjho

- Dono students alag hain aur order maayne nahi rakhta: `n(n-1)/2` jodiyan hain.
- Bat aur ball ek hi student se ya do students se aa sakte hain.
- Kisi student ke paas kuch bhi na ho, ye ho sakta hai.

> **Note:** C(k,2) = k(k−1)/2 matlab k students se banne wali jodiyon ki ginti.

## Hal tak pahuncho

### Example 1: paanch students

n = 5 lo, 3 ke paas bat nahi, 2 ke paas ball nahi aur 1 khaali haath hai. Bina bat wali jodiyan 3, bina ball wali 1, aur dono me wali 0. To 10 me se 4 jodiyan fail, probability 6/10 yaani 3/5.

**Kyun ye example?** Yahan do fail groups me koi jodi common nahi, par do khaali haath students hon to hoti.

### Brute force

Har jodi try karo. 100000 students me karib 5 billion jodiyan hain, bahut slow.

### Optimal

Ulta gino. Game theek tab shuru nahi hota jab dono me kisi ke paas bat na ho, **ya** dono me kisi ke paas ball na ho. Pehli tarah ki C(x,2) jodiyan hain, jahan x students ke paas bat nahi. Doosri tarah ki C(y,2). Dono tarah wali jodi do khaali haath students ki hai, C(z,2), aur wo do baar gini gayi, to ek baar ghatao. Phir good = C(n,2) − C(x,2) − C(y,2) + C(z,2). C(n,2) se divide karke chhota karo. C(n,2) karib 5·10^9 hai, to 64 bit lo.

## Code likho

Input padho, `playChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-pair-brings-bat-and-ball-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: dono wajah se fail hone wali jodiyon ko wapas jodna bhool jaana.

**Jab "and" ginna mushkil ho, to "ye nahi ya wo nahi" gino aur total se ghatao.**
