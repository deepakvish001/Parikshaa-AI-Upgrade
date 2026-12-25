## Samasya

**Thaliyon ke wo hisse gino jinme pehla khiladi jeetta hai, jab aakhri laddoo khaane wala haarta hai.**

```text
Input     Output
4         7
1 1 2 1
```

Sirf 1 laddoo wale teen akele din haare jaate hain, to 10 - 3 = 7.

## Samasya samjho

- Har hissa apna alag game hai, thaliyan bhari hui.
- Hisse ka aakhri laddoo khaane wala haarta hai.
- Ginti karib 5 billion tak ja sakti hai.

> **Note:** Ye usual "aakhri move wala jeete" game ka ulta hai.

## Hal tak pahuncho

### Example 1: teen thaliyan

Thaliyan 1, 2, 2 lo. Akela 1 haara jaata hai. Har akela 2 jeeta jaata hai. `1 2` ka XOR 3 hai, jeet. `2 2` ka XOR 0 hai, haar. `1 2 2` ka XOR 1 hai aur badi thali hai, to jeet. Gauri 4 hisse jeetti hai.

**Kyun ye example?** Isme dono tarah ki haar hai: akela 1 aur do barabar thaliyan.

### Brute force

Har hisse ki har game position memory ke saath search karo. 100000 thaliyon par ye namumkin hai, aur har hisse ka sirf XOR dekhna bhi karib 5 billion steps hai.

### Optimal

Agar hisse me 2 ya zyada wali thali hai, to normal Nim ki tarah khelo jab tak theek ek badi thali na bache, phir odd ginti me 1 wali thaliyan chhodo. To faisla XOR 0 na hone se hota hai. Sirf 1 wala hissa fix game hai: length even ho to jeet, yaani tab jab XOR 0 hai. Pehle non-zero XOR wale hisse gino: har aakhri din par saari shuruaat minus pehle ke wo prefix jo abhi wale ke barabar hain. Phir 1 wale hisse theek karo. Yahan c ones ki run ho, to odd length (XOR 1) wale gine gaye par haare hain, aur even length (XOR 0) wale chhoot gaye par jeete hain. Even ginti minus odd ginti -(c mod 2) hai.

## Code likho

Input padho, `goodStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calendar-laddoo-last-one-loses-run]]

Time complexity O(n + A) hai aur extra space O(A), A is the largest possible XOR hai.

Aam galti: 1 wale hisson par bhi seedha XOR niyam lagana.

**Misere Nim sirf tab alag hai jab har heap me ek hi cheez ho.**
