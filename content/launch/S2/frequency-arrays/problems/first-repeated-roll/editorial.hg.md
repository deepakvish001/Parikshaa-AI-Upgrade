## Samasya

**`1` se `10^6` tak ke `n` roll numbers kram se scan hote hain. Pehla roll number print karo jo doosri baar scan hota hai, ya `-1` agar koi nahi dohrata. `firstRepeated(rolls)` likho.**

```text
Input                      Output
8                          41
52 41 23 17 9 41 23 17
```

Chhatha scan phir se `41` hai, aur usse pehle koi dohraav nahi hota. `17` aur `23` bhi dohrate hain, par baad me.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** "Pehla" ek fisalne wala shabd hai. Interview me poochho: pehla **input me**, ya pehla **size se**? Yahan iska matlab sabse pehla doosra scan hai, aur statement ka example `3 8 5 8 3` ye saabit karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **scans** milte hain, samay ke kram me.
- Ek roll number usi pal **dohraav** banta hai jab wo **doosri** baar scan hota hai.
- Hume wo dohraav chahiye jo **input me sabse pehle** hota hai. Ye zaroori hai: ye sabse chhota dohraya number nahi hai.
- Agar kuch nahi dohrata, to **`-1`** print karo.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int firstRepeated(const vector<int>& rolls) {
    // return the first roll number seen for the second time, or -1
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (scans), aur bahar kya aata hai (ek roll number ya `-1`).

### Scans ke baare me sawaal

- Kya sirf ek scan ho sakta hai? **Haan**, aur tab jawab `-1` hai.
- Roll number kitna bada ho sakta hai? **`10^6` tak.** Yahi hamare array ka size tay karta hai.
- Kya roll number `0` ho sakta hai? **Nahi**, ye `1` se shuru hota hai.
- Kya ek roll teen ya zyada baar scan ho sakta hai? **Haan**, par sirf doosra scan maayne rakhta hai.

### Output ke baare me sawaal

- Kya hamesha dohraav hota hai? **Nahi**, isliye `-1` ek asli jawab hai.
- Kya `-1` kisi roll number se mil sakta hai? **Nahi**, roll numbers positive hain.

> **Note:** `10^6` ki value range count array ke liye theek hai: `int` ke lagbhag `4` MB. `10^9` ki range theek nahi hoti, aur tab hashing chahiye, jo aage ke stage me aayegi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7 7          ->  7
```

**Kyun ye example?** Dohraav wala sabse chhota case: doosra scan hi jawab hai.

```text
3 8 5 8 3    ->  8
```

**Kyun ye example?** `3` aur `8` dono dohrate hain. Doosra `8` (position 4) doosre `3` (position 5) se pehle aata hai. Sabse chhoti dohrai value `3` hoti, jo galat hai.

```text
1000000 1 999999 2   ->  -1
```

**Kyun ye example?** Kuch nahi dohrata, aur isme sabse bada roll number hai. Ye `-1` aur array ke size ko ek saath jaanchta hai.

Haath se chalane ke liye hum pehla sample, `52 41 23 17 9 41 23 17`, lenge: isme teen dohraye numbers hain, aur jo pehle dohrata hai wo sabse chhota nahi.

Kuch observations:

- Scan `j` par bas ek sawaal hai: **kya ye number pehle scan ho chuka hai?**
- Jawab **pehle** us scan par tay hota hai jahan ye sawaal haan kehta hai. Uske baad hum **ruk** sakte hain.
- Roll numbers zyada se zyada `10^6` hain, isliye har roll number ka ek box memory me aa jaata hai.

### Brute force

Har scan `j` ke liye, har pehle wale scan `i` ko peeche dekho. Agar koi `rolls[i] == rolls[j]` ho, to `rolls[j]` jawab hai.

```python
for j in range(n):
    for i in range(j):
        if rolls[i] == rolls[j]:
            return rolls[j]
return -1
```

Ye sahi hai, aur input ka kram maanta hai. Par jab kuch nahi dohrata, to ye har jodi ki tulna karta hai: `10^5` scans par lagbhag `5·10^9` checks. Bahut dheema.

### Optimal

Peeche dekhne wala loop sirf "pehle dekha?" ka jawab deta hai. Count array ye ek kadam me bata deta hai. `cnt` rakho, har roll number ka ek box, sab `0`. Har scan `x` par `cnt[x]++` karo. **Agar box abhi `2` bana, to yahi scan pehla dohraav hai. Turant `x` lautao.**

Kitne boxes? Roll numbers `10^6` tak hain, aur roll `x` box `x` me rehta hai. To box `10^6` maujood hona chahiye: **`10^6 + 1` boxes**. Ye bada array hai, isliye C++ me hum ise **global** banate hain (kisi function ke bahar ye `0` se shuru hota hai aur chhoti stack memory nahi khaata), aur Java me **static** field.

```python
cnt = [0] * (MAXV + 1)

def first_repeated(rolls):
    for i in range(len(rolls)):
        x = rolls[i]
        cnt[x] += 1
        if cnt[x] == 2:
            return x
    return -1
```

Chalo `52 41 23 17 9 41 23 17` par index 0 se haath se chalate hain:

- `i = 0`: `x = 52`, `cnt[52] = 1`. `2` nahi, aage chalo.
- `i = 1`: `x = 41`, `cnt[41] = 1`.
- `i = 2`: `x = 23`, `cnt[23] = 1`.
- `i = 3`: `x = 17`, `cnt[17] = 1`.
- `i = 4`: `x = 9`, `cnt[9] = 1`.
- `i = 5`: `x = 41`, `cnt[41] = 2`. `41` lautao.

Aakhri do scans ko hum dekhte tak nahi.

Ek galat raasta jo dekhna chahiye: pehle sab gin lo, phir boxes `1, 2, 3, ...` par chalo aur pehla box print karo jisme `cnt >= 2` ho. Hamare sample par ye `17` print karta hai, kyunki boxes par walk **size ke kram** me chalti hai, samay ke kram me nahi. **Seekh: input ke kram ka sawaal ho, to input par chalo, count array par nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cnt` me `10^6 + 1` boxes hain, taaki `cnt[1000000]` sahi ho? Haan.
- Kya bada array global (C++) ya static (Java) hai? Haan.
- Kya hum `cnt[x] == 2` jodne ke **baad** jaanchte hain? Haan; jodne se pehle `== 1` jaanchna bhi wahi idea hai.
- Kya loop ke baad `-1` lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har scan ek box bharta hai, jab tak koi box `2` tak na pahunche.

[[visual:first-repeated-roll-dry-run]]

### Time complexity kya hai?

Har scan ek `cnt[x]++` aur ek check karta hai, aur hum jaldi ruk bhi sakte hain. Time complexity `O(n)` hai. Global array muft me `0` se shuru hota hai; Python me list banane ka kharcha ek baar `O(10^6)` hai.

### Space complexity kya hai?

Count array ke liye `O(10^6)`, C++ aur Java me lagbhag `4` MB.

### Dilchasp observations

- Brute force har scan par purana sab phir se dhoondhta tha. Count array purana **yaad rakhta** hai, isliye har check ek kadam hai.
- Jaldi rukna surakshit hai, kyunki pehle dohraav ke baad ka koi scan usse pehle nahi aa sakta.
- Yahan sirf "dekha ya nahi" maayne rakhta hai, isliye `bool` array bhi chalega.

### Aam galtiyan

- Input ki jagah boxes par chalna, jo sabse chhota dohraav deta hai.
- `10^6 + 1` ki jagah `10^6` boxes banana. Roll `1000000` range ke bahar jaata hai.
- C++ `main` me `10^6` ints ka local array, jo stack overflow kar sakta hai.
- `-1` wala case bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Ek scan, do barabar scans, dohraav sirf bilkul aakhir me, har scan barabar, koi dohraav nahi, roll number `1000000` pehle aur dohraya hua, aur aise inputs jahan pehla dohraav apne se pehle ke numbers me sabse bada hai jabki ek chhota number baad me dohrata hai.

### Interview follow-ups

- "Dohraav ki position bhi print karo." `x` ke saath `i` bhi lautao.
- "Agar roll numbers `10^9` tak hote?" Array bahut bada hai; hash set lo, wahi idea kam memory me.

**Reflection naye idea ko purane se jodta hai: ye wahi early-exit search hai jo tum jaante ho, aur count array har peeche dekhne ko ek kadam bana deta hai.**
