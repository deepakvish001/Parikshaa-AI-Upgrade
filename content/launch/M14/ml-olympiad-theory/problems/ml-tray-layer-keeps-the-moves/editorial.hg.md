## Samasya

**Diye hue har rearrangement ko maanne wali layers mein se trained layer ke sabse paas wali dhoondo, aur uske free numbers gino.**

```text
Input     Output
1         2 20.00000000
2 1 1 1   43.00000000
1 0       34.00000000
1 2
4 7
10 1
```

Swap 1 ko 7 se aur 2 ko 4 se baandhta hai. Koi bhi barabar jodi swap ko maanti hai, aur mean 4 aur 3 sabse paas hain.

## Samasya samjho

- Wahi move input trays par bhi lagta hai aur output trays par bhi.
- Block ke andar kuch nahi hilta; uske `a * b` numbers free rehte hain.
- Do moves ko maanna matlab unki har chain ko maanna.

> **Note:** Isi rule se jaani pehchaani layers milti hain. Ring ghumane par har kadam ka ek weight bachta hai: ghoom kar aane wala convolution. Saare orders par do weights bachte hain: ek tray ka apna, ek baaki sab ke sum ka.

## Hal tak pahuncho

### Example 1: teen trays, do swaps

Swap 0-1 pair (0,2) ko (1,2) se baandhta hai. Swap 1-2 pair (0,2) ko (0,1) se. Aage chalte jao to alag trays ke saare chhe pairs ek parivaar hain, aur teen apne pairs doosra. Do free numbers, jabki akela har swap paanch chhodta hai.

**Kyun ye example?** Koi ek swap akela ye parivaar nahi banata; sirf chain banati hai.

### Brute force

Moves jo bhi rearrangements bana sakte hain sab banao, aur table ka un par average lo. 12 trays par do moves hi 479 million bana sakte hain.

### Optimal

"Move ko maanna" kehta hai ki har pair ke liye $A_{m_i m_j} = A_{ij}$. Isliye layer theek tabhi hai jab wo jude hue pairs ke har parivaar par ek jaisi ho. Parivaar entries share nahi karte, isliye har ek alag solve hota hai, aur sabse kam squared distance wala constant mean hai. Parivaar pairs ke graph ke jude hisse hain; labels 1, 2, 4, ... kadam ki chhalaang se faelte hain.

## Code likho

Input padho, `keep_moves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 (g log n + a b)) a pass, few passes hai aur extra space O(n^2 a b) hai.

Aam galti: Ek move ke baad doosre ko theek karna. Doosri marammat pehli ko tod deti hai, jab tak moves apne aap mel na khaayein.

**Symmetry barabar entries ki list hai; sabse paas ki symmetric cheez unka average hai.**
