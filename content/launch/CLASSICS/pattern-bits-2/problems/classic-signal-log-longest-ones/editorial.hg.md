## Samasya

**Har 32-bit log ke liye, ek zero tak sudhaar kar ones ki sabse lambi run batao.**

```text
Input   Output
1       5
29
```

29 yaani 11101 hai. Sabse neeche ek 1, phir ek 0, phir teen 1 hain. Us 0 ko on karne se wo jud kar 5 ki run banate hain.

## Samasya samjho

- Log hamesha 32 bits chauda hai, isliye left ke zero bhi badle ja sakte hain.
- Sirf ek bit badalta hai, isliye poora bhara log 32 hi rehta hai.
- Har log ka jawab alag nikalta hai.

> **Note:** Badlaav se kabhi nuksaan nahi hota, bas ye tay karna hai ki kaunsa zero badle.

## Hal tak pahuncho

### Example 1: beech me ek zero wali do runs

110111 lo, right se padho. Teen ones ke baad clean 3 aur changed 3 hai. Zero aane par changed 4 aur clean 0 ho jata hai. Agle do ones se changed 6 aur clean 2 banta hai. Jawab 6 hai.

**Kyun ye example?** Ek akela zero do runs ke beech hai, isliye badlaav unhe jodta hai, aur do counters dikhate hain kaise.

### Brute force

32 bits me se har ek ko baari se on karke sabse lambi run naapo. Ye sahi aur yahan sasta hai, par word ko 32 baar scan karta hai aur lambi stream par nahi chalta.

### Optimal

Bits ek baar padho. Saaf run aur badlaav use kar chuki run rakho. 1 dono ko badhata hai. 0 par badlaav wali run saaf run plus 1 se dobara shuru hoti hai, aur saaf run reset hoti hai. Badlaav wali run ki sabse badi value jawab hai.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-signal-log-longest-one-run]]

Time complexity O(32 · t) hai aur extra space O(1) hai.

Aam galti: sabse upar wale 1 bit par ruk jana, jisse left ka zero badalna bhool jata hai, ya do zero door wali runs ko jod dena.

**Do counters kaafi hain: ek badlaav ke saath, ek bina badlaav ke.**
