## Samasya

**Sabse lamba hissa batao jiska gcd uski length se kam na ho, aur aise saare hisse gino.**

```text
Input       Output
5           3 8
3 6 9 1 8
```

Paanch akele towers good hain. 3 6, 6 9 aur 3 6 9 bhi, kyunki 3 sabko divide karta hai. 1 wale hisse bad hain, jab tak wo akela na ho.

## Samasya samjho

- Sabse bada chalne wala bundle size hisse ka gcd hai.
- To hissa theek tab good hai jab gcd ≥ towers ki ginti.
- Akela tower hamesha good hai.

> **Note:** Ginti 2 * 10^9 se upar ja sakti hai, isliye 64 bits me rakho.

## Hal tak pahuncho

### Example 1: ek chhota tower window se bahar jaata hai

2 6 6 lo. Hisse 2 6 ka gcd 2 hai aur 2 towers: good. Aakhri 6 jodne par 3 towers ka gcd 2: bad. 2 hatao, to 6 6 ka gcd 6 hai: phir good.

**Kyun ye example?** Tower nikalne par gcd wapas badhta hai, isliye ek running gcd kaafi nahi.

### Brute force

Har start se ek ek tower badhao aur gcd rakho. 70000 towers me jab saare hisse good hon, to ye karib 2.4 billion steps hain.

### Optimal

Good hisse ke andar ke chhote hisse ka gcd utna ya bada hota hai aur towers kam, to wo bhi good hai. Isliye har right end ke liye good left ends ek block banate hain, aur uska start kabhi peeche nahi jaata. Window ka gcd jaldi padhne ke liye sparse table banao: length 1, 2, 4, 8 wale har block ka gcd. Do overlapping blocks kisi bhi window ko dhak lete hain. Jab tak gcd length se chhota hai left aage badhao, phir length ko ginti me jodo.

## Code likho

Input padho, `sharedGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:towers-sharing-one-controller-run]]

Time complexity O(n log n · log A) hai aur extra space O(n log n) hai.

Aam galti: gcd ki jagah sabse chhoti value lena, ya left badalne ke baad purana gcd rakhna.

**Agar property har chhote hisse me bhi rehti hai, to sirf aage chalne wali window use gin leti hai.**
