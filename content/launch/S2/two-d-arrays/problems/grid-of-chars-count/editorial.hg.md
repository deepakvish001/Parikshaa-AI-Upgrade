## Samasya

**`n` rows aur `m` columns ke board ke har cell me ek lowercase letter hai. Wo letter print karo jo poore grid me sabse zyada baar aata hai, aur uska count. Tie par wo letter print karo jo alphabet me pehle aata hai.**

```text
Input          Output
2 3            d 3
dad
bad
```

Row 0 me `d`, `a`, `d` hain. Row 1 me `b`, `a`, `d`. To `d` 3 baar aata hai, `a` 2 baar aur `b` ek baar. Jawab `d 3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Sabse zyada" wale sawaal me do sawaal hamesha zaroori hain: tie par kya hota hai, aur ginti sab cheezon par hai ya sirf ek hisse par?

Chalo statement ko uske **key hisson** me todte hain:

- Input ek **characters ka grid** hai. Har row ek string hai, to `g[r][c]` ek akela letter hai.
- Hum **poore grid** par ginte hain, har row aur har column. Sirf pehli row nahi.
- Hum **do cheezein** print karte hain: letter aur uska count, beech me ek space.
- Tie par hum alphabet me **pehle wala letter** print karte hain. Ye zaroori hai: tie ka niyam hamare code me ek comparison sign tay karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> letterCounts(const vector<string>& g) {
    // box k = how many times letter number k appears
}

int bestLetter(const vector<int>& counts) {
    // the letter number with the biggest count, earlier on a tie
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai, bahar kya aata hai, aur ki kaam do chhote hisson me bant jaata hai: pehle gino, phir chuno.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column.
- Kitna bada ho sakta hai? **500 × 500 tak**, yaani 250000 cells.
- Kaunse characters? **Sirf `a` se `z`**, lowercase.
- Kya ek hi letter poora grid bhar sakta hai? **Haan**. Tab uska count `n · m` hai.

### Output ke baare me sawaal

- Kya jawab hamesha hota hai? **Haan**. Koi na koi letter kam se kam ek baar aata hai.
- Kya count bada ho sakta hai? **250000 tak**. Ye `int` me aaram se aata hai.
- Format: letter, ek space, number. Jaise `k 3`.

> **Note:** "Tie par pehla letter" chhoti baat lagti hai. Zyadatar galat jawab isi line se aate hain, isliye `>` ya `>=` chunte waqt hum ise yaad rakhenge.

Ab hume input aur output samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
dad
bad            ->  d 3
```

**Kyun ye example?** Ye chhota hai, jawab saaf hai, aur top letter `d` dono rows me faila hai. Jo code sirf row 0 padhta hai, wo `d 2` bolega.

```text
kite
tick
kept           ->  k 3
```

**Kyun ye example?** `k` aur `t` dono 3 baar aate hain. Ye tie ka niyam jaanchta hai: `k`, `t` se pehle aata hai, isliye `k` jeetta hai.

```text
zz
aa
aa             ->  a 4
```

**Kyun ye example?** Row 0 poori `z` hai, par poore grid me `a` zyada hai. Ye sirf pehli row ginne wali galti pakadta hai.

Haath se chalane ke liye hum pehla example lenge. Isme do rows aur teen alag letters hain, jo counters ko badhte hue dekhne ke liye kaafi hai.

Kuch observations:

- Hume **har cell** dekhna padega. Jawab wala letter kahin bhi ho sakta hai.
- Sirf **26 letters** ho sakte hain. To hum har letter ke liye ek counter rakh sakte hain.
- Letter ko box number me badla ja sakta hai: `ch - 'a'` se `a` ke liye 0, `b` ke liye 1, aur `z` ke liye 25 milta hai.

### Brute force

Sabse seedha idea: `a` se `z` tak har letter aazmao. Har ek ke liye poora grid chalo aur use gino. Sabse bade count wala letter rakho.

```python
best_letter, best_count = "a", -1
for k in range(26):
    letter = chr(ord("a") + k)
    total = 0
    for row in g:
        for ch in row:
            if ch == letter:
                total += 1
    if total > best_count:
        best_letter, best_count = letter, total
```

Ye sahi hai. Letters alphabet ke kram me aazmaaye jaate hain, aur baad wala letter best ko tabhi badalta hai jab wo strictly bada ho, isliye tie par pehla letter bacha rehta hai. Par ye grid ko 26 baar chalta hai: 250000 cells ke liye ye 6500000 kadam hain. Kaam karta hai, par hum har cell ko 26 baar padh rahe hain sirf uske baare me ek baat jaanne ke liye.

### Optimal

Har cell ek letter hai, aur us letter ko sirf apne counter me 1 jodna hai. To hum grid ko **ek baar** chalte hain aur ek array me **26 counters** rakhte hain:

```python
def letter_counts(g):
    counts = [0] * 26
    for r in range(len(g)):
        for c in range(len(g[r])):
            ch = g[r][c]
            k = ord(ch) - ord("a")
            counts[k] += 1
    return counts
```

Phir hum chunte hain. `best = 0` se shuru karo, yaani letter `a`. Boxes 1 se 25 tak chalo, aur `best` ko tabhi badlo jab koi box **strictly bada** ho:

```python
def best_letter(counts):
    best = 0
    for k in range(1, 26):
        if counts[k] > counts[best]:
            best = k
    return best
```

Chalo `dad` aur `bad` par haath se chalate hain, row 0, column 0 se shuru karke:

- `r = 0, c = 0`: `d`, box 3. `counts[3] = 1`.
- `r = 0, c = 1`: `a`, box 0. `counts[0] = 1`.
- `r = 0, c = 2`: `d`, box 3. `counts[3] = 2`.
- `r = 1, c = 0`: `b`, box 1. `counts[1] = 1`.
- `r = 1, c = 1`: `a`, box 0. `counts[0] = 2`.
- `r = 1, c = 2`: `d`, box 3. `counts[3] = 3`.

Ab chuno. `best = 0`, count 2 ke saath. Box 1 me 1 hai: bada nahi. Box 2 me 0. Box 3 me 3 hai: bada, to `best = 3`. Iske baad koi box 3 se bada nahi. Letter number 3 `d` hai, to hum `d 3` print karte hain.

Ek galat raasta jo dekhna chahiye: `counts[k] >= counts[best]` likhna natural lagta hai, kyunki "barabar bhi to sabse bada hai". `kite`, `tick`, `kept` par `k` ka box (number 10) 3 paata hai aur `best` 10 ban jaata hai. Baad me `t` ka box (number 19) bhi 3 hai, aur `>=` `best` ko 19 par le jaata hai. Hum `t 3` print karte hain, jo galat hai. **Seekh: jab kram me chal rahe ho aur pehla jeetne wala chahiye, to sirf strictly bade par hi badlo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `counts` 26 zeros se shuru hota hai? Haan.
- Kya dono loops poora grid dhakte hain: `r` 0 se `n - 1` tak aur `c` 0 se `m - 1` tak? Haan.
- Kya box number `ch - 'a'` hai, 0 aur 25 ke beech? Haan, kyunki har cell `a` se `z` hai.
- Kya `bestLetter` me comparison strict hai? Haan, isliye tie par pehla letter bachta hai.
- Kya hum letter ko character ki tarah print karte hain, number ki tarah nahi? Haan: `'a' + best`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: har cell apne box me 1 jodta hai, aur phir `best` sabse bade box par jaata hai.

[[visual:letter-count-dry-run]]

### Time complexity kya hai?

Saare `n · m` cells par ek walk, phir chunne ke liye 26 kadam. To Time complexity `O(n · m)` hai. Brute force `O(26 · n · m)` hai: wahi order, par 26 guna kaam.

### Space complexity kya hai?

Counters ke liye `O(26)` extra, jo `O(1)` hai: ye grid ke saath nahi badhta. Grid khud `O(n · m)` leta hai.

### Dilchasp observations

- `ch - 'a'` ke baad character ko array index ki tarah use kar sakte hain. Ye "letter se box number" wala trick bahut se string aur grid problems me aata hai.
- Kaam ko "gino" aur "chuno" me baantne se har hissa chhota aur jaanchne me aasan ho gaya.
- Tie ka niyam code me ek character ban gaya: `>=` ki jagah `>`.

### Aam galtiyan

- Sirf row 0 ginna, ya sirf pehla column.
- Chunne wale kadam me `>=` lagana, jisse tie par baad wala letter jeet jaata hai.
- Letter (`d`) ki jagah letter number (jaise `3`) print karna.
- `best` ko kisi aise box se shuru karna jiska count 0 ho sakta hai aur box 0 ko kabhi compare na karna. `best = 0` se shuru karke box 1 se chalna isse bachata hai.

### Edge cases jo hamare tests jaanchte hain

Ek cell, har cell me ek hi letter, saare 26 letters ek-ek baar, paanch letters ka tie, `y` aur `z` ka tie, aisi pehli row jo galat letter ki taraf ishaara karti hai, ek row, ek column, aur poora 500 × 500 grid.

### Interview follow-ups

- "Har letter ko uske count ke saath, alphabet ke kram me print karo." 26 boxes par chalo aur 0 se bade wale print karo.
- "Har row ka sabse zyada aane wala letter dhoondho." Har row ki shuruaat me counters ko reset karo.
- "Agar grid me koi bhi character ho sakta hai, sirf `a` se `z` nahi?" 256 boxes lo, har byte value ke liye ek.

**Reflection se seekh purane idea se judti hai: sabse zyada aane wala letter chunna pichhle chapters ka running maximum hi hai, bas 26 counters par, jinhe grid ke ek walk ne bhara hai.**
