## Samasya

**Ek sleeper coach me 8 ke blocks me 72 berths hain, aur har block me types `LB, MB, UB, LB, MB, UB, SL, SU` hain. Block ke andar 1st 4th ke saamne hai, 2nd 5th ke, 3rd 6th ke aur 7th 8th ke. Har poochhi gayi berth ka type aur uske saamne wali berth print karo.**

```text
Input          Output
4              LB 4
1 8 12 70      SU 7
               LB 9
               UB 67
```

Berth 12 block 9 se 16 me hai. Wahan ye 4th berth hai, to ye `LB` hai aur **usi** block ki 1st berth, berth 9, ke saamne hai, berth 1 ke nahi.

## Samasya samjho

Turant code par mat koodo. Story ek dohraata hua pattern deti hai, aur ek niyam jo pattern ki sirf ek copy ke andar chalta hai. Hamara kaam hai "kaunsi copy" aur "copy me kaunsi jagah" dhoondhna.

> **Note:** Interview me jab data tay blocks me dohraaye, to do sawaal bol kar poochho: "kaunsa block?" aur "block me kaunsi jagah?". Lagbhag har repeating-pattern problem yahi do sawaal hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `q`, phir ek line me `q` berth numbers, har ek 1 se 72.
- **Output:** `q` lines, har ek me ek type aur ek berth number.
- **Niyam 1:** coach **8 ke 9 blocks** hai: 1 se 8, 9 se 16, ..., 65 se 72.
- **Niyam 2:** type sirf **block me jagah** par nirbhar hai, list `LB, MB, UB, LB, MB, UB, SL, SU` ke hisaab se.
- **Niyam 3:** saamne wali berth **usi block** me hai: 1st ke saath 4th, 2nd ke saath 5th, 3rd ke saath 6th, 7th ke saath 8th. Ye zaroori hai: saamne wali berth kabhi doosre block me nahi hoti.

Farhan aur Nagpur sajawat hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
const string TYPES[8] = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
const int PARTNER[8] = {3, 4, 5, 0, 1, 2, 7, 6};

string berthType(int b) {
    // the type of berth b
}

int facingBerth(int b) {
    // the berth that faces b, in the same block
}
```

Ye do arrays story ke niyamon ko data ki tarah likhte hain. `PARTNER` 0 se gini jagahon ke saath saamne wala niyam hai: box 0 box 3 ke saamne hai, box 6 box 7 ke saamne.

### Berths ke baare me sawaal

- Kya berth number 0 ya 72 se zyada ho sakta hai? **Nahi**. Ye hamesha 1 se 72 hai.
- Kya ek hi berth do baar poochhi ja sakti hai? **Haan**. Hum har baar jawab dete hain.
- Kya numbers bade hain? **Nahi**. Yahan `int` kaafi hai; jaal ginti me hai, size me nahi.

### Output ke baare me sawaal

- Har sawaal ki ek line: type, ek space, saamne wali berth.
- Saamne wali berth hamesha 1 se 72 ka number hai.

## Hal tak pahuncho

Chalo pehle chhote examples haath se hal karte hain.

```text
1   ->  LB 4
```

**Kyun ye example?** Ye sabse aasan case hai: pehle block ki pehli berth. Story ka niyam seedha lagta hai.

```text
8   ->  SU 7
```

**Kyun ye example?** Ye block ki aakhri berth hai, ek side berth. Ye 7↔8 niyam aur blocks ke beech ki seema jaanchta hai.

```text
12  ->  LB 9
```

**Kyun ye example?** Ye doosre block me hai, to ye jaanchta hai ki hum block dhoondhte hain aur usi me rehte hain. Pehle block se copy kiya niyam berth 1 kahega.

Chalo doosre block ke liye ek table banate hain, har berth ki jagah 0 se gin kar:

| berth | b - 1 | box (b - 1) % 8 | type | facing box | facing berth |
|---|---|---|---|---|---|
| 9 | 8 | 0 | LB | 3 | 12 |
| 12 | 11 | 3 | LB | 0 | 9 |
| 15 | 14 | 6 | SL | 7 | 16 |
| 16 | 15 | 7 | SU | 6 | 15 |

Box `(b - 1) % 8` se aata hai, wahi "minus 1, phir remainder" wala shift jo hum tab lagate hain jab log 1 se ginte hain. Block ki pehli berth `b - box` hai: chaaron rows ke liye 9.

Kuch observations:

- Type ko sirf box chahiye. Saamne wali berth ko box **aur** block ki shuruaat dono chahiye.
- `b - box` block ki pehli berth hai, isliye `b - box + PARTNER[box]` apne aap block ke andar rehta hai.
- `- 1` ke bina, berth 8 `8 % 8 = 0` deti hai, jo block ki pehli berth ka box hai, aur har type ek se khisak jaata hai.

### Brute force

Sabse seedha idea: poora coach likh do. Berth 1 se 72 ki ek list banao, use block-dar-block type aur saamne wali berth se bharo, aur phir har sawaal bas dekh lo.

```python
for block in range(9):
    first = 8 * block + 1
    for p in range(8):
        b = first + p
```

Loop ke andar hum type `pattern[p]` rakhte hain aur saamne wali berth chaar cases se (`p < 3`, `p < 6`, `p == 6`, warna). Ye sahi hai, aur sirf 72 berths ke saath tez bhi. Par ye niyam ko 72 rows ki table me chhupa deta hai, aur sirf isliye chalta hai kyunki coach chhota hai. Das lakh berths wale coach ko das lakh rows chahiye hongi.

### Optimal

Box dhoondho, phir do arrays use karo:

```python
pos = (b - 1) % 8
kind = TYPES[pos]
start = b - pos
facing = start + PARTNER[pos]
```

Chalo berth 70 par haath se chalate hain, pehli line se:

- `pos = (70 - 1) % 8 = 69 % 8 = 5`.
- `kind = TYPES[5] = "UB"`.
- `start = 70 - 5 = 65`, aakhri block ki pehli berth.
- `facing = 65 + PARTNER[5] = 65 + 2 = 67`.

Story se jaancho: block 65 se 72 hai, berth 70 uski 6th berth hai, 6th `UB` hai, aur 6th 3rd ke saamne hai, berth 67. Mel khaata hai.

> **Note:** `TYPES` ya `PARTNER` jaisi lookup table `if` ki lambi chain ko ek line bana deti hai. Jab story tumhe ek tay list de, to list ko array me rakho aur index ko kaam karne do.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `pos = b % 8` likhte hain. Berth 1 `pos = 1` deti hai, jo `MB` hai, aur berth 8 `pos = 0` deti hai, jaise wo naye block ki shuruaat ho. Ek aur pehli koshish saamne wala box sahi dhoondhti hai par `PARTNER[pos] + 1` print karti hai, jo **pehle** block ki berth hai: berth 12 berth 1 ke saamne ho jaayegi. **Seekh: block me jagah ko block bhi chahiye. Pehle block ki shuruaat dhoondho, phir jagah jodo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya box `(b - 1) % 8` hai, `- 1` ke saath? Haan.
- Kya saamne wali berth `start + PARTNER[pos]` hai, sirf `PARTNER[pos]` nahi? Haan.
- Kya side berths `PARTNER[6] = 7` aur `PARTNER[7] = 6` use karti hain? Haan.
- Kya har sawaal ka jawab kram me diya? Loop `q` baar chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam block aur box dhoondhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek berth ke saath chalte dekhte hain: box, block ki shuruaat, aur saamne wali berth.

[[visual:berth-dry-run]]

### Time complexity kya hai?

Har sawaal ek remainder, do array reads aur do jod hai: `O(1)`, to kul time complexity `O(q)` hai.

### Space complexity kya hai?

Har array me 8 boxes hain, `O(1)`. Berths aur output `O(q)` lete hain.

### Dilchasp observations

- Wahi "minus 1, phir bhaag ya remainder" wala shift phir aata hai, jaise exam hall seats me. Ye 1 se ginne aur 0 se boxes ke beech ka pul hai.
- Niyam ko data (`PARTNER`) ki tarah rakhne se use badalna aasan hai: alag layout wale coach ko sirf naye arrays chahiye.
- Saamne wala niyam do-tarfa hai: agar `a` `b` ke saamne hai, to `b` `a` ke saamne hai. Hamare tests kai jodiyon ki dono berths poochhte hain.

### Aam galtiyan

- `- 1` ke bina `b % 8`, jo har type ko ek se khisaka deta hai.
- Block ki shuruaat bhoolna, jisse saamne wali berth pehle block me chali jaati hai.
- Side berths ko main bay ki tarah (+3 / -3) lena, jisse berth 7 berth 4 ke saamne ho jaati hai.
- 0-based array ke saath 1-based jagah lena, jo `TYPES` ke ant ke paar padhta hai.

### Edge cases jo hamare tests jaanchte hain

Poora pehla block aur poora aakhri block; side jodiyan; block ki seemaon ke aas-paas ki berths (8, 9, 16, 17); ek hi berth do baar; coach ki har berth ek baar.

### Interview follow-ups

- "Coach ki har LB ka number do." Blocks par loop chalao aur wo boxes jodo jahan `TYPES[p]` `LB` hai.
- "AC coach me 6 ke blocks hain aur middle berth nahi." Block ka size aur dono arrays badlo; code wahi rehta hai.

**Reflection naye idea ko purane se jodta hai: dohraata pattern phir se bhaag aur remainder hai, bhaag se block aur remainder se jagah.**
