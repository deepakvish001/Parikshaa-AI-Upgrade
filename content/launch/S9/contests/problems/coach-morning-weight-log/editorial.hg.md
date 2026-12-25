## Samasya

**a se b tak n vajanon ki list banao jo har raat theek 1 badle aur band ke bahar na jaye, ya batao ki aisi list nahi hai.**

```text
Input           Output
5 60 62 58 65   60 61 62 63 62
```

60 se 62 jaane me do raatein lagti hain. Chaar raatein hain, to do bachti hain aur 63 tak jaakar wapas aane me kharch hoti hain.

## Samasya samjho

- `n` dinon ke beech sirf `n - 1` raatein hoti hain.
- Vajan har raat badalna zaroori hai, rukna allowed nahi.
- Koi bhi sahi register chalega.

> **Note:** Har raat vajan odd aur even ke beech palatta hai, isse poore raaste ki parity tay ho jati hai.

## Hal tak pahuncho

### Example 1: ek chadhai aur ek extra chakkar

7 din me 50 se 52 lo, band 49 se 52 hai. Chadhai 6 me se 2 raatein leti hai aur 50, 51, 52 likhti hai. Chaar raatein bachti hain. Band ka top 52 hai, to do baar 51 par utro aur wapas aao.

**Kyun ye example?** Aakhri vajan band ke kinare par hai, isliye extra chakkar ko neeche ki taraf jaana padta hai.

### Brute force

Har din pahunch sakne wale vajanon ka set rakho aur b se peeche chalo. Sahi hai, par har set me lagbhag n values ho sakti hain, yaani arbon entries.

### Optimal

`spare` ko `n - 1 - |a - b|` maano. Negative ho to raasta chhota hai, aur odd ho to parity galat hai. Positive ho aur `lo`, `hi` ke barabar ho to koi move hi nahi. Baaki har case me `a` se seedha `b` tak chalo, jo band ke andar rehta hai. Phir band ke andar `b` ka ek padosi lo, ho sake to `b + 1`, aur padosi, `b` ki jodi tab tak dohrao jab tak register bhar na jaye.

## Code likho

Input padho, `weightLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-morning-weight-log-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: hamesha `b + 1` par jaana, jo `b` ke `hi` hone par band tod deta hai.

**Pehle parity pakki karo, phir bachi moves ko jodiyon me kharch karo.**
