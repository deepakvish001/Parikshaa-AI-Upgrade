## Samasya

**Har ghanti ya khamoshi ke baad batao ki cable ghisi hone ka chance kitna hai.**

```text
Input          Output
1              0.083333 0.266667 0.038835
0.010000 2 3
0.900 0.800
0.100 0.200
0 1 0
1 1 0
```

Ghisi aur theek ka ratio 1/99 se 9/99, 36/99 aur 4/99 hota hai, yaani chances 1/12, 4/15 aur 4/103.

## Samasya samjho

- Har jawab ab tak ki saari readings leta hai, sirf nayi wali nahi.
- Khamoshi bhi khabar hai: wo `1 - hit` aur `1 - false` leti hai.
- Start chance ek hi baar gina jaata hai, pehli reading se pehle.

> **Note:** Kharabi kam hoti ho to achha alarm bhi zyada baar galat hota hai. Sample 1 mein ek ghanti chance ko sirf 1 se 8 percent tak le jaati hai.

## Hal tak pahuncho

### Example 1: ek kamzor alarm

Start 0.2, yaani ghisi aur theek 1 aur 4. Alarm ka hit 0.6 aur false 0.2 hai. Ghanti ratio ko 3 se guna karti hai: 3 aur 4, chance 3/7. Khamoshi 0.4/0.8, yaani aadha karti hai: 3 aur 8, chance 3/11.

**Kyun ye example?** Ghanti 3 guna karti hai par khamoshi sirf 2 se divide, isliye wo ek doosre ko nahi kaatti.

### Brute force

Har reading ke liye shuru se sab kuch bilkul sahi poore numbers mein guna karo. 20,000 readings par ye bahut bade numbers ke 200 million guna hain.

### Optimal

Chance ghisi / (ghisi + theek) hai, isliye sirf unka ratio kaam ka hai. Har reading use ek number se guna karti hai jo alarm aur ghanti ya khamoshi par nirbhar hai. Logarithm mein ye jodna hai, isliye running sum har pal ka jawab ek saath deta hai. Phir chance 1 / (1 + exp(-sum)) hai, `logaddexp` se likha taaki `exp` overflow na ho.

## Code likho

Input padho, `fault_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + s) hai aur extra space O(n) hai.

Aam galti: Chance ko hi aage le jaana. Kaafi ghantiyon ke baad wo theek 1 save hota hai, theek ka hissa 0 ho jaata hai, aur baad ki koi khamoshi use wapas nahi la sakti.

**Saboot jodte jao, aur chance tabhi bolo jab poocha jaye.**
