## Samasya

**Wo stalls gino jinka koi chakkar spool ka nishan badal deta hai.**

```text
Input   Output
5 6 4   3
1 2 1
2 3 1
3 1 1
3 4 2
4 5 3
5 4 1
```

Stall 1, 2 aur 3 ka loop spool ko 4 me se 3 nishan ghumata hai. Stall 4 aur 5 ke loop ka total 4 hai, jo modulo 4 me 0 hai. Gali 3 se 4 se wapsi nahi hai. Isliye jawab 3 hai.

## Samasya samjho

- Chakkar kabhi us group se bahar nahi jaata jisme stalls ek dusre tak pahunchte hain.
- Sirf total turn modulo `k` matter karta hai.
- Ek gali kai chakkaron me aa sakti hai.

> **Note:** Chakkar me galiyan dobara aa sakti hain, isliye saare chakkar gin nahi sakte. Aisa test chahiye jo har gali ek baar dekhe.

## Hal tak pahuncho

### Example 1: ek loop aur ek shortcut

`k` = 10 lo aur loop 1, 2, 3, 1 jiske turns 4, 6 aur 0 hain: total 10 hai, to theek hai. Stalls ko nishan 0, 4 aur 0 do. 1 se 3 ka shortcut turn 0 ke saath milta hai, par turn 1 wala nahi milta.

**Kyun ye example?** Akela loop safe hai. Ek extra gali teeno stalls ka jawab badal deti hai.

### Brute force

Har stall se stall aur nishan ke jode search karo. `k` ek billion tak aur 30000 stalls ke saath ye bahut slow hai.

### Optimal

Strongly connected components nikalo. Ek component ke andar koi bhi tree lo aur har stall ko aisa nishan do ki tree ki har gali mile. Agar baaki andar ki galiyan bhi milti hain, to har closed walk modulo `k` me 0 jodta hai, kyunki differences cancel ho jaate hain. Agar ek gali na mile, to us gali aur tree se do closed walks bante hain jinka farak non-zero hai, to unme se ek non-zero hai, aur component ka har stall use apne chakkar me jod sakta hai. Isliye poora component gino.

## Code likho

Input padho, `countStalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:embroidery-cart-round-trip-spo-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf na milne wali gali ke stalls ginna, ya bhoolna ki do components ke beech ki gali kisi chakkar me nahi aati.

**Strongly connected graph me ek clash wali edge har vertex ko risky bana deti hai.**
