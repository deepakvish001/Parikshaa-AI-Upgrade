## Samasya

**Har width ke liye batao ki us width ki patti ki sabse chhoti value zyada se zyada kitni ho sakti hai.**

```text
Input       Output
5           6 5 4 3 2
3 6 5 4 2
```

Width 4 ke liye patti 3 6 5 4 ka sabse sookha plot 3 hai, aur doosri patti 6 5 4 2 ka sirf 2. To score 3 hai.

## Samasya samjho

- Patti saath saath wale plots ka ek tukda hai.
- Uska score uska sabse sookha plot hai.
- Jawab me har width ka ek number hai, yaani `n` numbers.

> **Note:** Width badhne par score kabhi nahi badhta, kyunki chaudi patti ke andar patli patti hoti hi hai.

## Hal tak pahuncho

### Example 1: do geele sire

1, 7, 7, 2 lo. 1 wala plot saare 4 plots me sabse sookha hai, to width 4 ko 1 milta hai. 2 wala plot 7 7 2 me sabse sookha hai, to width 3 ko 2. Ek 7 patti 7 7 me sabse sookha hai, to width 2 ko 7. Width 1 ko pehle kuch nahi milta, aur wo width 2 se 7 leti hai.

**Kyun ye example?** Isme ek width ko koi plot khud nahi bharta, isliye aakhri pass zaroori dikhta hai.

### Brute force

Har start aur har end lo, raaste me sabse chhoti value rakhte hue. 100000 plots par ye karib 5 billion pattiyan hain, bahut slow.

### Optimal

Har plot se poocho: wo sabse chaudi patti kaunsi hai jisme main sabse sookha hoon? Wo dono taraf ke sabse paas wale zyada sookhe plot tak jaati hai. Badhti nami wale plots ka stack rakho. Jab aisa plot aaye jo zyada geela nahi hai, to top ko pop karo: uski right deewar naya plot hai aur left deewar naya top. Uski nami us width par likho. Phir width n se 1 tak chalo aur har width ko apni aur agli value me se badi do.

## Code likho

Input padho, `bestStrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-weakest-plot-in-strip-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Aakhri pass bhool jaana, ya sirf khali widths bharna. Kisi width ki apni chhoti value ho sakti hai jabki chaudi patti behtar ho.

**"Har window ka best minimum" ko "har minimum ki sabse chaudi window" bana do.**
