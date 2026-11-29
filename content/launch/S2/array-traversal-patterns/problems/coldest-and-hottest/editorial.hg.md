## Samasya

**Hume `n` sensor readings milti hain. Ek walk me, ek function ko sabse chhoti aur sabse badi reading dhoondhni hai aur dono waapas deni hain: C++ me do reference parameters ke zariye, ya Java me ek chhote array ki tarah.**

```text
Input                      Output
7                          -40 50
12 -3 25 -40 31 8 50
```

Sabse thandi reading `-40` hai aur sabse garam `50`, jo bilkul aakhri reading hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan values ka sign tay karta hai ki dono jawab kaise shuru hon.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **readings ki ginti**, aur phir `n` **readings**.
- Hume **do jawab** chahiye: **sabse chhoti** aur **sabse badi**.
- Dono **ek function** aur **ek walk** se aane chahiye. Function sirf ek value lautata hai, isliye ye zaroori hai: C++ me hum do `long long&` parameters me likhte hain, Java me do box wala `long[]` lautate hain.
- Readings **negative, zero ya positive** ho sakti hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void coldestAndHottest(const vector<long long>& a, long long& lo, long long& hi) {
    // set lo and hi to a safe start
    // walk the array and update both
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (`lo` aur `hi` ke zariye do numbers), aur jo bhi hum unme assign karein, wo `main` ko dikhta hai.

### Readings ke baare me sawaal

- Kya ek bhi reading na ho, aisa ho sakta hai? **Nahi**. Kam se kam 1.
- Kitni? **10^5 tak.**
- Kya readings dohra sakti hain? **Haan**.

### Values ke baare me sawaal

- Kya reading negative ho sakti hai? **Haan**, `-10^9` tak.
- Kya har reading positive ho sakti hai? **Haan**. Ise yaad rakhna.
- Kya 64 bits chahiye? Values ke liye **Nahi**, wo `int` me aa jaati hain, par yahan `long long` ka koi kharcha nahi aur ye starter se milta hai.

> **Note:** Upar ka har "haan" ek test case hai jo tumhara intezaar kar raha hai. "Saari positive" us minimum ko todta hai jo 0 se shuru ho; "saari negative" us maximum ko jo 0 se shuru ho.

### Output ke baare me sawaal

- Ek line: sabse chhoti, ek space, sabse badi. Ek reading ho to wahi number do baar.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 -3 25 -40 31 8 50   ->  -40 50
```

**Kyun ye example?** Signs ka mel hai, aur walk ke dauraan dono jawab badalte rehte hain. Sabse garam reading aakhri hai, to ye bhi jaanchta hai ki loop aakhir tak pahunche.

```text
700000000 1000000000 650000000   ->  650000000 1000000000
```

**Kyun ye example?** Har reading positive aur badi hai. Sabse thanda jawab phir bhi readings me se hi ek hona chahiye, `0` nahi.

```text
5                      ->  5 5
```

**Kyun ye example?** Ek reading. Wahi dono jawab hai, aur baaki boxes par loop zero baar chalta hai.

Haath se chalane ke liye hum pehla example lenge. Isme saat readings hain, aur `lo` aur `hi` dono ek se zyada baar badalte hain.

Kuch observations:

- Har jawab akela lesson ka max/min pattern hai. Hum bas do ko saath-saath chalate hain.
- Box 0 ek asli reading hai, isliye **dono** jawab ke liye safe shuruaat hai.
- Ek reading `lo` badal sakti hai, `hi` badal sakti hai, ya kuch nahi. Dono nahi badal sakti, kyunki hamesha `lo <= hi`.

### Brute force

Seedha idea: do walk. Ek sabse chhoti dhoondhta hai, ek sabse badi.

```python
lo = a[0]
for x in a:
    if x < lo:
        lo = x
hi = a[0]
for x in a:
    if x > hi:
        hi = x
```

Ye sahi hai. Par ye har box do baar padhta hai aur loop dohraata hai. Task ek walk maangta hai, aur ek walk kaafi hai.

### Optimal

Ek loop, **do variables**. `lo = a[0]` aur `hi = a[0]` se shuru karo. `1` se `n - 1` tak har `i` ke liye `a[i]` ko dono se compare karo.

```python
def coldest_and_hottest(a):
    lo = a[0]
    hi = a[0]
    for i in range(1, len(a)):
        if a[i] < lo:
            lo = a[i]
        if a[i] > hi:
            hi = a[i]
    return lo, hi
```

C++ me function `void` hai aur aakhri line ki zaroorat nahi: `lo` aur `hi` me assign karna hi caller ke variables badal deta hai, kyunki wo references hain. Java me hum `return new long[] {lo, hi};` se khatam karte hain.

Chalo `12 -3 25 -40 31 8 50` par haath se chalate hain, index 0 se:

- Shuru: `lo = 12`, `hi = 12`.
- `i = 1`, `-3`: `-3 < 12`, to `lo = -3`.
- `i = 2`, `25`: `25 > 12`, to `hi = 25`.
- `i = 3`, `-40`: `-40 < -3`, to `lo = -40`.
- `i = 4`, `31`: `31 > 25`, to `hi = 31`.
- `i = 5`, `8`: na `-40` se chhota, na `31` se bada. Koi badlav nahi.
- `i = 6`, `50`: `50 > 31`, to `hi = 50`. Loop khatam.

Jawab `-40 50` hai.

Ek galat raasta jo dekhna chahiye: hum `lo = 0` se shuru karte hain kyunki "0 chhota hai". `700000000 1000000000 650000000` par koi reading 0 se neeche nahi, to `lo` kabhi nahi hilta aur hum `0 1000000000` print karte hain. Number 0 to input me hai hi nahi. **Seekh: dono jawab ek asli box, `a[0]`, se shuru karo.**

Doosra galat raasta: loop `i < n - 1` tak chalta hai. Pehle example par ye `i = 5` ke baad ruk jaata hai, to `50` kabhi nahi dikhta aur hum `-40 31` print karte hain. **Seekh: har loop ka aakhri kadam haath se jaancho: yahan use `a[n - 1]` padhna hi chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `lo` aur `hi` dono `a[0]` se shuru hote hain? Haan.
- Kya loop `i < n` tak chalta hai, taaki aakhri box padha jaaye? Haan.
- Kya hum do alag `if` likhte hain, taaki har jawab ki apni jaanch ho? Haan.
- C++: kya `lo` aur `hi` `long long&` hain, taaki `main` ko badlav dikhe? Haan. Java: kya hum dono ek array me lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam shuruaat chunne aur siron ko jaanchne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: kaunsi reading `lo` ko hilaati hai aur kaunsi `hi` ko.

[[visual:coldest-hottest-dry-run]]

### Time complexity kya hai?

Ek walk, har box par do comparisons, isliye Time complexity `O(n)` hai. Do walk bhi `O(n)` hote, bas zyada kaam ke saath.

### Space complexity kya hai?

`O(1)` extra: do variables, aur Java me do box ka ek array.

### Dilchasp observations

- Ek walk me do jawab bas do patterns hain jo ek loop share karte hain.
- Function ek se zyada value waapas de sakta hai: C++ me references se, Java me lautaye array se, Python me tuple se.
- Fark `hi - lo` test ki range hai, aur ye `2 · 10^9` tak ja sakta hai, jo `int` me nahi aata. Achha hua humne `long long` liya.

### Aam galtiyan

- `lo` (ya `hi`) ko 0 se shuru karna.
- Loop ko `n - 1` par rokna aur aakhri reading chhod dena.
- `<` aur `>` ki jagah `<=` aur `>=` lena. Yahan isse nuksaan nahi, kyunki hum sirf values print karte hain, par jaise hi tum indexes bhi rakhoge, ye badal deta hai ki kaunsa tie report hota hai.
- C++ me `lo` aur `hi` ko value se lena (`long long lo`), to `main` ko jawab kabhi nahi dikhte.

### Hamare tests kaunse edge cases jaanchte hain

Ek reading, sab barabar, sab positive aur minimum aakhir me, sab negative aur maximum aakhir me, saare zero, badhti aur ghatti readings, dono sire `-10^9` aur `10^9`, aur lambe inputs.

### Interview follow-ups

- "Ye bhi lautao ki sabse thandi aur sabse garam readings kahan hain." Do values ki jagah do indexes rakho.
- "Range `hi - lo` lautao." Walk ke baad 64 bits me nikalo.

**Reflection se seekh purane idea se judti hai: ek walk me do jawab do purane patterns hain jo ek loop share karte hain, aur function dono waapas de sakta hai.**
