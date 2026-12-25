## Samasya

**Har gali ko one-way banao taaki chakkar na ban sake, aur yards ke daam ka jod sabse kam ho.**

```text
Input   Output
3 3     15
1 2
2 3
3 1
7 1 8
6 2 9
5 1 9
```

Bina chakkar wale triangle me ek basti ko 0 aati galiyan milti hain, ek ko 1 aur ek ko 2. Aise chhe plans me sabse accha 15 ka hai.

## Samasya samjho

- `yard[v][k]` `v` ke liye ek baar diya jaata hai, `k` uski aati galiyon ki ginti hai.
- Saari bastiyon ki aati galiyon ka jod hamesha `m` hota hai.
- Chakkar lamba bhi ho sakta hai, sirf teen galiyon ka nahi.

> **Note:** Price lists kisi bhi tarah upar-neeche ho sakti hain, isliye badi ya chhoti ginti wala koi greedy niyam kaam nahi karta.

## Hal tak pahuncho

### Example 1: teen bastiyon ka ek path

Galiyan 1-2 aur 2-3 lo, aur basti 2 sirf ek aati gali par sasti ho. Line 1, 2, 3 se ginti 0, 1, 1 aati hai. Line 2, 1, 3 me basti 2 ko 0 aur dono siron ko 1 milta hai. Line 1, 3, 2 me basti 2 ko do aati galiyan milti hain. Dono galiyon ki har disha kisi na kisi line me aa jaati hai.

**Kyun ye example?** Isse dikhta hai ki disha chunna aur line chunna ek hi baat hai.

### Brute force

Saari galiyon ki dono dishayen aazmao aur chakkar wale hata do. 153 galiyon par ye 2^153 choices hain.

### Optimal

Agar chakkar nahi hai, to kisi basti me koi gali aati nahi; use pehle rakho, hata do, aur dohrao. Isse aisi line milti hai jisme har teer aage ki taraf hai. Aur har line se ek sahi disha banti hai. Isliye line chuno. Jab v rakhi jaati hai, to uski aati galiyan theek uske pehle se rakhe padosi hain, jo sirf set aur v par depend karta hai. To `best[set + v] = best[set] + yard[v][placed neighbours]`.

## Code likho

Input padho, `cheapestYards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-lanes-turning-yard-bil-run]]

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: agli basti wo rakhna jo abhi sabse sasti hai. Isse baad me aane wale har padosi ka daam badal jaata hai.

**Bina cycle wali dishaon ka sawal aksar order ka sawal hota hai.**
