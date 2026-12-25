## Samasya

**`k` presses ke baad code kahan khada hai, aur wo kitni baar pehle code par wapas kooda?**

```text
Input   Output
1       cab 0
abc 4
```

Code `abc` se shuru hota hai, jo chhe mein pehla hai. Chaar presses paanchve code `cab` tak le jaate hain. Chhathe ke aage nahi gaye, isliye wrap zero rehta hai.

## Samasya samjho

- Agle code mein bilkul wahi characters hote hain, repeats samet.
- Digits letters se chhote hain, jo `char` ka normal order hai.
- Wrap wo ek press hai jo sabse bade code se sabse chhote par jaata hai.

> **Note:** jis code ke saare characters ek jaise hain uska ek hi arrangement hai, isliye har press wrap hai.

## Hal tak pahuncho

### Example 1: teen ka round

`aab` aur saat presses lo. Codes `aab`, `aba`, `baa` mein ghoomte hain, to ek round teen presses ka hai aur usme ek wrap hai. Saat presses matlab do poore rounds (do wraps) aur ek extra press `aba` tak. Extra press wrap nahi karta, to answer `aba 2` hai.

**Kyun ye example?** ye dikhata hai ki letters repeat hon to round 3! = 6 se chhota hota hai.

### Brute force

Har press par ek baar `next_permutation` call karo aur `false` results gino. Ye sahi hai, par `k` `10^18` tak ho sakta hai, jo kisi bhi time limit se bahut aage hai.

### Optimal

`next_permutation` range ko agle bade arrangement mein badalta hai. Sabse bade se wo `false` deta hai aur range ko sorted chhod deta hai, jo theek locker wala jump hai. Isliye codes ek circle banate hain. Use ek baar chalo jab tak shuru wala code wapas na aaye aur steps gino; aath characters par zyada se zyada 40320. Har poora circle sabse bade code se theek ek baar guzarta hai, to poore circles `k / round` wraps dete hain. Sirf `k % round` baar aur dabao aur `false` gino.

## Code likho

Input padho, `pressButton` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(8! * n) per locker hai aur extra space O(n) hai.

Aam galti: round ki length `n!` maan lena. Letters repeat hon to circle chhota hota hai aur wraps kam aate hain.

**`next_permutation` alag arrangements ke circle par chalta hai, isliye bade step counts ko uski length se chhota karo.**
