## Samasya

**Words ko theek di hui width ki lines me kaato aur spacing barabar karo.**

```text
Input                            Output
7 12                             fresh...milk
fresh milk and hot tea for all   and..hot.tea
                                 for.all.....
```

`fresh milk` 12 me se 10 leta hai aur `and` fit nahi hota. `and hot tea` 11 leta hai. Aakhri line `for all` me ek dot hai aur ant bhara jaata hai.

## Samasya samjho

- Packing greedy hai: line har wo word leti hai jo ab bhi fit ho.
- Word tab fit hota hai jab letters aur har gap ka ek dot width ke andar rahe.
- Sirf aakhri line aur ek word wali lines left-aligned hoti hain.

> **Note:** Dot yahan space ki jagah hai, taaki output me har space dikhe.

## Hal tak pahuncho

### Example 1: dots ka remainder

`go`, `to`, `the` ko width 12 ki beech wali line me rakho. Letters 7 hain, to 5 dots 2 gaps me jaate hain: har ek ko 2, aur pehle ko ek zyada. Line hai `go...to..the`.

**Kyun ye example?** Dots barabar nahi bantte, to left gaps wala niyam faisla karta hai.

### Brute force

Jab tak judi line fit ho words jodo, phir dots ek-ek karke gap dar gap baanto. Sahi hai, par bahut chaudi lines me har word par dobara jodna slow hai.

### Optimal

Current line ke `letters` rakho. Naya word tab fit hai jab `letters + length + words` `width` se zyada na ho, jahan `words` pehle se rakhe words ki ginti hai. Warna line poori karo: `g` gaps aur `s = width - letters` dots ho to har gap ko `s / g` aur pehle `s % g` ko ek zyada. Har word ek baar dekha jaata hai, aur kaam output ke size jitna hai.

## Code likho

Input padho, `justify` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shop-poster-even-lines-run]]

Time complexity O(total output) hai aur extra space O(total output) hai.

Aam galti: bhool jaana ki ek word wali line me gap nahi hota, aur zero se divide karna.

**Do kaam alag rakho: line ke words chuno, phir unhe space karo.**
