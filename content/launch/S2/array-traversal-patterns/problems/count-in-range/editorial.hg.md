## Samasya

**Hume `n` ledger entries milti hain, jo negative ho sakti hain, aur `L` se `R` tak ek range. Hume wo entries `x` ginni hain jinke liye `L ≤ x ≤ R`, dono sire milakar, function `countInRange(a, lo, hi)` me.**

```text
Input                       Output
8                           4
45 12 60 75 30 60 18 90
30 60
```

`30` se `60` tak ki entries `45`, `60`, `30` aur `60` hain. To jawab `4` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi range ke liye pehla sawaal ye hai: sire andar hain ya bahar?

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **entries** milti hain, phir aakhri line par do sire **`L` aur `R`**.
- Hume **ek number print karna hai: kitni entries range me hain**.
- Range **closed** hai: `L` ya `R` ke barabar entry ginti hai.
- Har entry jitni baar aaye utni baar ginti hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countInRange(const vector<int>& a, int lo, int hi) {
    int count = 0;
    // add 1 for every entry from lo to hi
    return count;
}
```

Test abhi nahi pata. Par ye pata hai ki andar kya jaata hai (entries aur do sire), bahar kya aata hai (ek count), aur count 0 se shuru hota hai.

### Entries ke baare me sawaal

- Kya entry negative ho sakti hai? **Haan**, `-10^9` tak.
- Kya entries dohra sakti hain? **Haan**. Har ek ginti hai.
- Kya ye `int` me aati hain? **Haan**. Hum inhe sirf compare karte hain, kabhi jodte nahi.

### Range ke baare me sawaal

- Kya sire shaamil hain? **Haan**, dono.
- Kya `L` `R` se bada ho sakta hai? **Nahi**. Hamesha `L ≤ R`.
- Kya `L` aur `R` barabar ho sakte hain? **Haan**. Tab sirf `L` ke barabar entries ginti hain.
- Kya poori range negative ho sakti hai? **Haan**, jaise `-7` se `-3`.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jab koi entry range me na ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
45 12 60 75 30 60 18 90,  L = 30, R = 60   ->  4
```

**Kyun ye example?** Gini gayi chaar entries me se teen theek sire par baithi hain: `30` ek baar aur `60` do baar. Jo test sire chhod de, wo `1` print karega.

```text
3 3 4 2 3,  L = 3, R = 3                   ->  3
```

**Kyun ye example?** `L` aur `R` barabar hain. Range me sirf ek value hai, aur sirf dono taraf `<=` wala test hi kuch dhoondh paata hai.

```text
-5 -6 -7,  L = -10, R = -1                 ->  3
```

**Kyun ye example?** Sab kuch negative hai, `R` bhi. Ye example us test ko pakadta hai jo sirf positive numbers ke liye sahi lagta hai.

Haath se chalane ke liye hum pehla sample lenge.

Kuch observations:

- "`x` range me hai" asal me **do** tests hain: `x ≥ L` aur `x ≤ R`.
- Dono **ek saath** sach hone chahiye, isliye wo **and** se jude hain.
- Ginti lesson wala 1s ka jod hai: 0 se shuru karo aur har paas hone wali entry par 1 jodo.

### Brute force

Sabse seedha idea: range me aane wali har entry ko ek nayi list me copy karo, phir print karo ki list kitni lambi hai.

```python
kept = []
for x in a:
    if x >= lo:
        if x <= hi:
            kept.append(x)
print(len(kept))
```

Ye sahi hai, aur do nested `if` "and" ko bahut saaf dikhate hain. Par ye `10^5` tak entries sirf ginne ke liye store karta hai.

### Optimal

Ek counting walk. Test dono hisson ko `&&` (Python me `and`) se jodta hai, aur dono hisse `<=` lete hain, taaki sire gine jaayein.

```python
def count_in_range(a, lo, hi):
    count = 0
    for i in range(len(a)):
        if lo <= a[i] and a[i] <= hi:
            count += 1
    return count
```

Chalo ise `45 12 60 75 30 60 18 90` par `lo = 30` aur `hi = 60` ke saath haath se chalate hain, index 0 se shuru karke.

- `i = 0`: `30 <= 45` aur `45 <= 60`. Haan. `count = 1`.
- `i = 1`: `30 <= 12` false hai. Nahi.
- `i = 2`: `30 <= 60` aur `60 <= 60`. Haan, sira ginta hai. `count = 2`.
- `i = 3`: `75 <= 60` false hai. Nahi.
- `i = 4`: `30 <= 30` aur `30 <= 60`. Haan, doosra sira. `count = 3`.
- `i = 5`: phir se `60`. Haan. `count = 4`.
- `i = 6`: `30 <= 18` false hai. Nahi.
- `i = 7`: `90 <= 60` false hai. Nahi.

Jawab `4` hai.

Ek galat raasta jo dekhna chahiye: maths me hum `30 ≤ x ≤ 60` likhte hain, isliye bahut log `lo <= a[i] <= hi` type kar dete hain. Python ise waise hi padhta hai jaise hum chahte hain, par C++ nahi: wo pehle `lo <= a[i]` nikalta hai, jo `0` ya `1` deta hai, aur phir poochhta hai ki kya wo `0` ya `1` `<= 60` hai. Wo hamesha hota hai, isliye saari `8` entries gin li jaati hain. Java ise compile hi nahi karta. **Seekh: C++ aur Java me range ko `&&` se jude do comparisons ke roop me likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono comparisons `<=` hain, `<` nahi? Haan.
- Kya wo `&&` se jude hain, `||` se nahi? Haan.
- Kya `count` 0 se shuru hota hai? Haan.
- Kya range `-10` se `-1` `-5 -6 -7` ko ginti hai? Haan, `3`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har entry jaanchi jaati hai, aur har hit par count badhta hai.

[[visual:count-range-dry-run]]

### Time complexity kya hai?

Ek walk, har entry par do comparisons, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: count aur loop index.

### Dilchasp observations

- Closed range dono taraf `<=` leti hai. Jo problem "strictly between" kahe, wo dono taraf `<` legi; shabd dhyan se padho.
- `||` ke saath test hamesha sach hai jab `L ≤ R`: `L` se neeche wala har number `R` se bhi neeche hai. Isliye "or" wala version saari `n` entries gin leta hai.
- Dono hisson ka kram jawab nahi badalta: `a[i] <= hi && lo <= a[i]` wahi test hai.

### Aam galtiyan

- Siron par `<` lagana, jisse `L` ya `R` ke barabar entries chhoot jaati hain.
- `||` se jodna, jo sab kuch gin leta hai.
- C++ me `lo <= a[i] <= hi` likhna, jo `0` ya `1` ko `hi` se compare karta hai.

### Edge cases jo hamare tests jaanchte hain

Ek entry andar aur bahar, `L` aur `R` barabar, range me kuch nahi, har entry kisi sire par, negative numbers ki ranges, sabse chaudi range `-10^9` se `10^9`, aur lambe ledgers jinme bahut si entries theek `L` ya `R` par hain.

### Interview follow-ups

- "Usi ledger par `q` alag ranges ka jawab do." Har baar chalna `O(n·q)` hai; sorting ke baad (aage ka chapter) har range ka jawab binary search se jaldi milta hai.
- "Range ke bahar wali entries gino." Wo `n` me se hamara jawab ghataana hai, ya test `a[i] < lo || a[i] > hi`: yahan "or" sahi hai.

**Reflection: range do tests hain jo dono sach hone chahiye, isliye dono likho, shaamil siron ke liye `<=` lagao, aur unhe and se jodo.**
