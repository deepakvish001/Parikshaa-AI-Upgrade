## Samasya

**Kam se kam L lagataar gates chuno, chaaho to ek skip karo, aur challan per minute sabse zyada karo.**

```text
Input     Output
4 3       5 1
5 5 0 1
1 1 4 1
```

Gates 1 se 3 ki length 3 hai. Gate 3 ko skip karne par, jo 4 minutes leta hai aur kuch nahi deta, 2 minutes me 10 challan bachte hain.

## Samasya samjho

- `L` skip se pehle wali stretch ki length hai.
- Skip optional hai aur koi bhi gate ho sakta hai, pehla ya aakhri bhi.
- Jawab reduced fraction hai.

> **Note:** Rate, rates ka average nahi hota; pehle challan aur minutes jodne padte hain.

## Hal tak pahuncho

### Example 1: beech me gadda

`L = 3`, gates `7/1, 0/8, 7/1`. Sab rakhne par `14/10`. Beech wala skip karne par `14/2 = 7`.

**Kyun ye example?** Kharab gate theek `L` wale stretch ke andar hai, jo case purani choices badhane se nahi banta.

### Brute force

Har stretch aur har skip try karo. 50000 gates par ye 10^13 ya zyada choices hain.

### Optimal

Rate `p/q` tab milta hai jab kisi choice ka `sum(a*q - b*p) >= 0` ho. 0 se shuru karo, sabse bade sum wali choice nikaalo, uska rate lo, dohrao. Ek round me `c = a*q - b*p` lo aur right end scan karo. Skip wali choice teen me se ek hai: pichhli choice plus naya gate; aakhri `L` gates bina sabse chhoti value ke, jo deque se milti hai; ya naya gate skip, kam se kam `L - 1` gates ke stretch ke baad, jo sabse chhote prefix se milta hai. Bina skip ke liye bhi sabse chhota prefix lagta hai.

## Code likho

Input padho, `bestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:patrol-stretch-that-may-pass-o-run]]

Time complexity O(n · I), I is the few rounds of the method hai aur extra space O(n) hai.

Aam galti: window wala case bhool jaana, to chhote stretch ke andar skip kabhi nahi hota.

**Ratio ek sum test ban jaata hai, aur skip teen chhote cases.**
