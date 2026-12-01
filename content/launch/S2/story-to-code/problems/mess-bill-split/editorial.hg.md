## Samasya

**`T` rupaye ka mess bill `n` dost baant'te hain. Har dost `T / n` deta hai, aur roll number se pehle `T % n` dost 1 rupaya zyada dete hain. Print karo ki kitne dost kaunsi rakam dete hain: bill barabar bate to ek line me, warna do lines me.**

```text
Input          Output
1000 6         4 friends pay 167
               2 friends pay 166
```

`1000 / 6` ka jawab `166` hai aur `4` rupaye bachte hain. Ye 4 rupaye pehle 4 doston ko ek-ek milte hain, to 4 dost 167 dete hain aur baaki 2 dost 166.

## Samasya samjho

Turant code par mat koodo. Paise wali story me aksar do cheezein chhupi hoti hain: round karne ka ek niyam, aur ek number jo dikhne se bada hai.

> **Note:** Interview me type chunne se pehle har number ka size poochho. "Bill kitna bada ho sakta hai?" paanch second leta hai, aur yahan iska jawab (`10^12`) tay karta hai ki program chalega ya crash hoga.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** ek line me do numbers, bill `T` aur doston ki ginti `n`.
- **Output:** ek ya do lines, har ek `count friends pay amount` ke roop me.
- **Niyam 1:** har dost **base share** `T / n` deta hai, neeche round karke.
- **Niyam 2:** **bache hue** `T % n` rupaye pehle doston ko ek-ek milte hain, to `r = T % n` dost `T / n + 1` dete hain.
- **Niyam 3 (output ka niyam):** jab `r = 0` ho, to **sirf ek line** print karo. Ye zaroori hai: `0 friends pay 167` jaisi line galat output hai.

Hostel, mess aur roll numbers sajawat hain. Roll ka kram sirf ye batata hai ki **kaun** zyada deta hai; hum sirf **kitne** print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
vector<string> splitBill(long long T, long long n) {
    // return one or two lines, for example "4 friends pay 167"
}
```

Andar ka code abhi nahi pata, par ye pata hai ki andar kya jaata hai (do numbers) aur bahar kya aata hai (lines ka ek chhota array).

### Numbers ke baare me sawaal

- `T` kitna bada ho sakta hai? **10^12 tak.** Ye `2147483647` se zyada hai, isliye `int` kaafi nahi. C++ me `long long` aur Java me `long` chahiye.
- `n` kitna bada ho sakta hai? **10^6 tak.** Ye `int` me aa jaata hai, par `T` ke saath use hota hai, isliye ise bhi 64-bit rakhte hain.
- Kya `T`, `n` se chhota ho sakta hai? **Nahi**, constraints kehte hain `n ≤ T`, to har dost kam se kam 1 deta hai.
- Kya `n` 1 ho sakta hai? **Haan**. Tab `r = 0` aur ek dost poora bill deta hai.

> **Note:** Ye lesson ka constraint check hai: sabse badi values ko `int` ki seema se milao. `10^12` `int` ki seema ka lagbhag 500 guna hai.

### Output ke baare me sawaal

- Kitni lines? **Do** jab `r > 0`, **ek** jab `r = 0`.
- Pehle kaunsi line? Jo dost **zyada** dete hain (`r` dost), phir baaki.

## Hal tak pahuncho

Chalo pehle chhote examples haath se hal karte hain.

```text
10 4    ->  2 friends pay 3
            2 friends pay 2
```

**Kyun ye example?** Ye itna chhota hai ki ungliyon par jaanch sakte hain: 4 dost me har ek 2 deta hai (8 rupaye), 2 rupaye bachte hain, aur pehle 2 dost ek-ek lete hain.

```text
13 7    ->  6 friends pay 2
            1 friends pay 1
```

**Kyun ye example?** Bachat sabse badi hai jo ho sakti hai, `n - 1 = 6`. Sirf ek dost kam wala share deta hai, aur line phir bhi `friends` kehti hai.

```text
7 7     ->  7 friends pay 1
```

**Kyun ye example?** Bill poora barabar bat jaata hai, to `r = 0`. Yahi wo case hai jisme output me sirf ek line hoti hai.

Chalo haath ke jawab ek table me rakhte hain:

| T | n | T / n | T % n | lines |
|---|---|---|---|---|
| 10 | 4 | 2 | 2 | 2 |
| 13 | 7 | 1 | 6 | 2 |
| 7 | 7 | 1 | 0 | 1 |

Kuch observations:

- Base share theek `T / n` hai aur bachat theek `T % n`. Lesson ke bus rows example me bhi yahi jodi thi: bhari rows aur aakhri row.
- Bachat hamesha `n` se kam hoti hai, isliye koi dost kabhi 2 rupaye zyada nahi deta.
- Jawab khud ko jaanchta hai: `r · (base + 1) + (n - r) · base` ko `T` ke barabar hona chahiye.

### Brute force

Sabse seedha idea: `n` boxes ka ek array `share` banao, har box me `T / n` rakho, phir pehle `T % n` boxes me 1 jodo. Ab gino ki kitne boxes me badi rakam hai aur kitno me chhoti.

```python
share = [T // n] * n
for i in range(T % n):
    share[i] += 1
```

Ye sahi hai aur story ko saaf dikhata hai: har dost ka ek box. Isme `n` boxes aur `n` kadam lagte hain, jo `n ≤ 10^6` ke liye theek hai, par ye wo kaam karta hai jiski jawab ko zaroorat nahi. Ginti pehle se pata hai: `r` boxes ko extra rupaya mila.

### Optimal

Ginti seedhe bhaag se padho:

```python
base = T // n
r = T % n
if r > 0:
    lines = [f"{r} friends pay {base + 1}", f"{n - r} friends pay {base}"]
else:
    lines = [f"{n} friends pay {base}"]
```

Chalo `1000 6` par haath se chalate hain, pehli line se:

- `base = 1000 // 6 = 166`.
- `r = 1000 % 6 = 4`.
- `r > 0`, to pehli line `4 friends pay 167` hai aur doosri `2 friends pay 166`.
- Jaanch: `4 · 167 + 2 · 166 = 668 + 332 = 1000`. Jod kar bill wapas aata hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar har baar dono lines print karte hain. `7 7` par ye `0 friends pay 2` aur phir `7 friends pay 1` print karta hai. Maths sahi hai, par output galat. **Seekh: output ka format bhi ek niyam hai. Story se niyam nikaalte waqt special case (`r = 0`) likh lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `T` 64-bit type (`long long`, `long`) me padha? Haan.
- Kya `r = 0` wala case theek ek line print karta hai? Haan.
- Kya badi rakam `base + 1` hai aur uski ginti `r`, `n - r` nahi? Haan.
- Kya dono ginti jod kar `n` banti hain? `r + (n - r) = n`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam niyam aur constraints padhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: base share, bachat, har line, aur jaanch.

[[visual:mess-bill-dry-run]]

### Time complexity kya hai?

Ek bhaag, ek remainder aur zyada se zyada do lines: time complexity `O(1)` hai.

### Space complexity kya hai?

`O(1)`: text ki do chhoti lines. Brute force ko apne array ke liye `O(n)` chahiye tha.

### Dilchasp observations

- Bhaag aur remainder hamesha jodi me aate hain: `T = n · (T / n) + T % n`. Har "barabar baanto, bachat pehle kuch logon ko" wali story yahi use karti hai.
- Pólya ke tareeke ka jaanch wala kadam yahan maths ki ek line hai, aur ye ulti ginti turant pakad leta hai.
- Type constraints se tay hota hai, sample se nahi. Chhota sample `int` ke saath chal jaata hai; hidden tests nahi.

### Aam galtiyan

- `T` ko `int` ya `Integer.parseInt` se padhna, jo `2147483647` se bade bill par fail hota hai.
- Bill barabar bate tab bhi `0 friends pay ...` line print karna.
- Badi rakam `r` ki jagah `n - r` doston ko dena.
- Chhote share wali line pehle print karna.

### Edge cases jo hamare tests jaanchte hain

Ek dost; har dost ka 1 dena; bachat 1 aur bachat `n - 1`; `int` ki seema se theek upar ke bill; sabse bada bill sabse zyada doston ke saath; ek jaise size ke do group.

### Interview follow-ups

- "Ab roll ke kram me har dost ka share print karo." Brute force ki tarah ek array bharo: pehle `r` boxes ko `base + 1` milta hai.
- "Agar bachat aakhri doston ko mile to?" Sirf dono lines ka kram badlega.

**Reflection naye idea ko purane se jodta hai: bill baantna phir se bus rows wali table hai, `T / n` poore share aur `T % n` bache rupaye ke saath.**
