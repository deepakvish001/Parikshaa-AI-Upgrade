## Samasya

**Har stall ke liye hume uska rozana munafa milta hai, jo negative ho sakta hai. Ek function ko do jawab wapas dene hain, sabse kam aur sabse zyada munafa: C++ me `int& lo, int& hi` ke through, Java me array `{lo, hi}` ki tarah.**

```text
Input                Output
2                    -18 40
4                    -9 -2
31 -18 27 40
3
-5 -9 -2
```

Stall 1 ka sabse bura din `-18` aur sabse achha din `40` hai. Stall 2 har din nuksaan me raha, isliye uska sabse achha din bhi `-2` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya har value negative ho sakti hai?" tay karta hai ki jawab kahan se shuru ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` stalls milte hain. Har ek ke `n` din aur `n` **munafe** hain.
- Har stall ke **do jawab** chahiye, par function ka **ek hi return** hota hai. Yahi is problem ki asli paheli hai.
- Function ko list **nahi badalni**. C++ me ye hum `const vector<int>&` se dikhate hain.
- Munafa **negative** ho sakta hai, aur stall ka sirf **1 din** bhi ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void minMax(const vector<int>& a, int& lo, int& hi) {
    // write the smallest value into lo and the biggest into hi
}
```

Java me dhaancha `static int[] minMax(int[] a) { ... return new int[] {lo, hi}; }` hai. Loop abhi nahi pata, par ye pata hai ki har bhasha do jawab kaise wapas le jaati hai.

### Stalls ke baare me sawaal

- Kya stall ke 0 din ho sakte hain? **Nahi**. Kam se kam 1.
- Kul kitne numbers? **5·10^4 tak**, 10^4 tak stalls me.
- Kya do din barabar ho sakte hain? **Haan**. Value ek baar print karo.

### Munafe ke baare me sawaal

- Kya munafa negative ho sakta hai? **Haan**.
- Kya kisi stall ka har munafa negative ho sakta hai? **Haan**. Tab sabse achha din bhi negative hai.
- Kitna bada? **-10^9 se 10^9 tak.** Ye 32-bit `int` me samaata hai, aur hum numbers jodte nahi.

> **Note:** "Kya saari values negative ho sakti hain?" aur "Kya saari values positive ho sakti hain?" do alag sawaal hain. 0 wali shuruaat inme se ek par fail hoti hai, kisi bhi taraf se dekho.

### Output ke baare me sawaal

- Har stall ki ek line: sabse kam, ek space, sabse zyada.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
31 -18 27 40   ->  -18 40
```

**Kyun ye example?** Mile-jule signs, aur koi bhi jawab box 0 me nahi. Aankh se jaanch sakte hain.

```text
-5 -9 -2       ->  -9 -2
```

**Kyun ye example?** Har din nuksaan. Sabse achha din `-2` hai, aur jo code `hi` ko `0` se shuru karta hai wo `0` print karta hai.

```text
7              ->  7 7
```

**Kyun ye example?** Sirf ek din. Sabse kam aur sabse zyada ek hi box hai, aur baaki par chalne wala loop zero baar chalta hai.

Haath se chalane ke liye hum pehla sample lenge, dono stalls. Saath me ye mile-jule signs aur sab-negative dono dhak lete hain.

Kuch observations:

- Jawab **koi bhi** box ho sakta hai, isliye har box ek baar dekhna padega: kam se kam `O(n)`.
- Pehli value dono jawabon ke liye **hamesha ek asli ummeedwar** hai. Isliye shuru karne ki surakshit jagah wahi hai.
- Har agli value sirf `lo` ko **neeche** ya `hi` ko **upar** le ja sakti hai.

### Brute force

Sabse seedha idea: list ki ek copy sort karo. Pehla number sabse kam hai aur aakhri sabse zyada.

```python
days = sorted(profits)
print(days[0], days[-1])
```

Ye sahi hai. Par jab sirf do values chahiye tab sorting `O(n log n)` leti hai, aur poori copy banati hai. C++ me yahan khud `a` ko sort karna mana hai, kyunki function ko `const vector<int>&` milta hai aur list waisi hi chhodni hai.

### Optimal

Ek pass, dono jawab `a[0]` se shuru:

```python
def min_max(a):
    lo = a[0]
    hi = a[0]
    for i in range(1, len(a)):
        if a[i] < lo: lo = a[i]
        if a[i] > hi: hi = a[i]
    return lo, hi
```

C++ me yahi loop `lo` aur `hi` me likhta hai, jo **`main` ke variables ke references** hain, isliye kuch return karne ki zaroorat nahi. Java me aakhri line `return new int[] {lo, hi};` hai aur `main` `r[0]` aur `r[1]` padhta hai.

Chalo stall 1, `31 -18 27 40`, par haath se chalate hain, index 0 se shuru karke:

- Shuruaat: `lo = hi = a[0] = 31`.
- `i = 1`: `-18 < 31`, to `lo = -18`. `-18 > 31` false hai.
- `i = 2`: `27 < -18` false hai. `27 > 31` false hai. Kuch nahi badalta.
- `i = 3`: `40 < -18` false hai. `40 > 31`, to `hi = 40`.

Jawab `-18 40` hai. Stall 2, `-5 -9 -2`, ke liye: shuruaat `lo = hi = -5`; `-9` `lo` ko `-9` par le jaata hai; `-2` `hi` ko `-2` par. Jawab `-9 -2` hai.

Ek galat raasta jo dekhna chahiye: bahut log `lo = 0` aur `hi = 0` se shuru karte hain. Stall 2 par koi din `0` se upar nahi, to `hi` `0` hi reh jaata hai aur output `-9 0` aata hai, ek aisa achha din jo stall ka kabhi tha hi nahi. `1000000` jaise kisi "bade" man-chahe number se shuru karne me bhi yahi dikkat hai jab har value usse upar ho. C++ me ek aur chupa jaal hai: `&` ke bina `int lo, int hi` likho, to function sahi jawab apni **copies** me dhoondh leta hai, aur `main` wahi `0 0` print karta hai jisse usne shuru kiya tha. **Seekh: ek asli value, `a[0]`, se shuru karo, aur C++ me out-parameters ko `&` do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `lo` aur `hi` `a[0]` se shuru hote hain, `0` se nahi? Haan.
- Kya loop `1` se shuru hota hai, kyunki box `0` pehle hi gin liya? Haan.
- Kya C++ out-parameters `int& lo, int& hi` hain? Haan.
- Kya `a` sirf padha jaata hai, kabhi badla nahi jaata? Haan, wo `const` hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `lo` aur `hi` har stall ke pehle din se shuru hote hain, phir har agla din inme se ek ko hila sakta hai.

[[visual:min-max-dry-run]]

### Time complexity kya hai?

Har value ek baar do tulnaon ke saath dekhi jaati hai, to time complexity har stall ke liye `O(n)` aur saare stalls par `O(total)` hai.

### Space complexity kya hai?

`O(1)` extra: bas `lo` aur `hi`. Brute force ko ek sorted copy chahiye thi, `O(n)`.

### Dilchasp observations

- Do jawab, teen tareeke: C++ reference parameters, Java ka chhota array, Python ya JavaScript ki jodi. Naam wale fields ki chhoti class agla chapter hai.
- `const vector<int>&` ek vaada hai: koi copy nahi banti, aur compiler `a` me koi badlaav nahi hone deta.
- Pehli value hi wo shuruaat hai jo signs kuch bhi hon, hamesha sahi hai.

### Aam galtiyan

- `lo` aur `hi` ko `0` se shuru karna.
- Kisi man-chahe "bade" number se shuru karna jo kaafi bada nahi.
- C++ me `&` ke bina out-parameters, to `main` ko jawab kabhi nahi dikhte.

### Edge cases jo hamare tests jaanchte hain

Ek din, saare din barabar, sab negative, sab positive, har value `1000000` se upar ya `-1000000` se neeche, dono sire `-1000000000` aur `1000000000`, aur ek test me `10000` stalls.

### Interview follow-ups

- "Ye bhi lautao ki minimum kis din aaya." Ek teesra out-parameter (C++) ya array ka teesra slot (Java) jodo, aur use `lo` ke saath update karo.
- "Kya kam tulnaon me kar sakte ho?" Pehle values ko jodiyon me tulna karo, phir chhoti ko `lo` se aur badi ko `hi` se: `2n` ki jagah lagbhag `3n/2` tulna.

**Reflection naye idea ko purane se jodta hai: min aur max wala scan jo tum pehle se jaante the waisa hi rehta hai, naya hissa sirf ye hai ki do jawab caller tak kaise pahunchte hain.**
