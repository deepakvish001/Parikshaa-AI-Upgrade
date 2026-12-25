## Samasya

**`k` bachchon ki saari teams ko poore dinon me baanto, pehla din diya hua hai.**

```text
Input   Output
4 2     2
1 3     1 2 3 4
2 4     1 4 2 3
```

Chaar bachchon ke 6 pairs hain, yaani 3 din. Pehla din 1-3 aur 2-4 leta hai, aur chaar bachchon ko pairs me baantne ke sirf do tareeke bachte hain.

## Samasya samjho

- Har bachcha `C(n-1, k-1)` teams me hai, isliye itne hi din hain.
- Koi bhi perfect plan chalega: uske pehle din ke naam badal kar diya hua din bana do.

> **Note:** `k = 2` ke liye circle chalta hai. Bade `k` ke liye sab `n` par chalne wala koi aasan ghumane ka pattern nahi pata.

## Hal tak pahuncho

### Example 1: n = 4, k = 2 me bachcha 3

Do bachchon ke baad ek din me adhoori teams {1 2} aur {} hain, aur do dinon me {1} aur {2}. Bachche 3 ko {} me ek baar, {1} me ek baar aur {2} me ek baar judna hai. Pehla din {} leta hai, baaki {1} aur {2} lete hain.

**Kyun ye example?** Do ek jaise dinon ko alag chunna hai, aur ginti yahi karwati hai.

### Brute force

Din ke baad din bharo. Aakhri din atak jaate hain, aur peeche lautna kabhi khatam nahi hota.

### Optimal

Saare din ek saath banao. `c` bachchon ke baad adhoori team `S` ko `C(n-c, k-|S|)` jagah hona chahiye: use bharne ke har tareeke ke liye ek baar. Agle bachche ko usme `C(n-c-1, k-|S|-1)` dinon par judna hai. Har din bachche ko hisson me de, har adhoori team ko `(k-|S|) / (n-c)`. Ek din ke hisse milkar 1 hote hain, aur `S` ke hisse milkar zaroori ginti. Yaani fractions wala flow hota hai. Saari capacities poore numbers hain, isliye poore numbers ka flow bhi hota hai. Use dinon aur adhoori teams ke beech matching ki tarah dhoondho.

## Code likho

Input padho, `campPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:puzzle-camp-every-team-exactly-run]]

Time complexity O(n · E · sqrt(D)) or less for the matchings, D days and E = D · n / k teams hai aur extra space O(D · n) hai.

Aam galti: har din ke liye akele chunna aur purane choice na badalna. Tab kisi din ko koi khuli adhoori team nahi milti.

**Agar fractions se har ginti poori hoti hai, to poore numbers se bhi hoti hai: flow unhe dhoondh leta hai.**
