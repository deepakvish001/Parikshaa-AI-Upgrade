## Samasya

**List ko zyada se zyada L ke blocks me kaato taaki points minus block ka kharcha sabse zyada ho, aur blocks sabse kam.**

```text
Input     Output
3 1 3 2   9 3
1
5
1 1 1
```

L = 3 aur ek kind jise ek sighting chahiye: teen akele din 3 · (5 - 2) = 9 dete hain.

## Samasya samjho

- Kind tabhi score deti hai jab ek din me theek zaroori ginti ho.
- Har din C leta hai, bina points wala bhi.
- Score barabar ho to kam din jeette hain.

> **Note:** Score negative ho sakta hai, kyunki poori notebook kaatni hai.

## Hal tak pahuncho

### Example 1: ek kind jise do sightings chahiye

Sightings 1 1 1 lo, need 2 aur worth 5. Doosri aane par 0 se shuru hone wala block 5 paata hai. Teesri aane par start 1 ke paas do hain aur wo 5 paata hai, jabki start 0 ke paas teen hain aur wo 5 khota hai.

**Kyun ye example?** Isse dikhta hai ki ek naye element par kaunsi do ranges badalti hain.

### Brute force

Har end ke liye har start aazmane me n · L steps lagte hain, yahan lagbhag 5 billion.

### Optimal

Aakhri din ke start j par ek segment tree rakho, jisme best[j] - C + block j+1..i ke points hon. Kind s jab i par aati hai to ginti sirf i se pehle wale starts ke liye badalti hai. Jin starts me ab theek need_s hai wo s ki do pichhli jagahon ke beech ki range hain: worth_s jodo. Jin me ab need_s + 1 hai wo usse theek pehle ki range hain: worth_s ghatao. Agla best starts i-L..i-1 ka maximum hai. Score · 2^18 - days ko ek number rakho, to wahi maximum sabse kam din bhi chun leta hai.

## Code likho

Input padho, `bestDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bird-notebook-full-study-days-run]]

Time complexity O(n log n) hai aur extra space O(n + m) hai.

Aam galti: ginti need tak pahunchne par points jodna aur ek sighting baad unhe hataana bhool jaana.

**Right end badhe to poochho ki kaunse left ends badalte hain.**
