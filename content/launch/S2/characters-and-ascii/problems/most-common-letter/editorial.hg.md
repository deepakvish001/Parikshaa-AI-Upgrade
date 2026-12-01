## Samasya

**Hume text ki ek line milti hai. Case ko aur har us character ko chhod kar jo letter nahi hai, hume sabse zyada aane wala letter (chhote letter ki tarah) aur uski ginti print karni hai. Tie par pehla letter jeetta hai, aur letters na hon to `NONE` print karte hain. Hum `letterCounts(s)` aur `bestIndex(cnt)` likhte hain.**

```text
Input            Output
Dhoni, Dhoni!    d 2
```

Paanch letters, `d`, `h`, `o`, `n` aur `i`, har ek do baar aata hai. Ye tie hai, aur alphabet me `d` pehle aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is problem me teen niyam chhupe hain: case, tie aur khaali case. Har ek ke baare me poochho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume spaces wali **ek line** milti hai, to hum **poori line padhte hain**.
- **`M` aur `m` ek hi letter hain.** Hum unhe saath ginte hain.
- Digits, spaces aur signs **chhod diye jaate hain**.
- Hum **letter chhote roop me** aur uski **ginti** print karte hain.
- **Tie:** jo letter **alphabet me pehle** aata hai wo jeetta hai. **Koi letter nahi:** **`NONE`** print karo.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> letterCounts(const string& s) {
    vector<int> cnt(26, 0);
    // box c - 'a' for every letter, capitals made small first
    return cnt;
}

int bestIndex(const vector<int>& cnt) {
    // the box with the biggest count, the earlier one on a tie; -1 if all are 0
}
```

Loops abhi nahi pata. Par do kaam dikhte hain: **gino**, phir **chuno**. Har kaam ka apna function hai, aur `-1` `NONE` ka ishaara hai.

### Line ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 character.
- Kitni lambi ho sakti hai? **10^5 characters tak.**
- Kya isme koi letter na ho, aisa ho sakta hai? **Haan**. Tab hum `NONE` print karte hain.

### Gintiyon ke baare me sawaal

- Ek ginti kitni badi ho sakti hai? **10^5 tak.** `int` kaafi hai.
- Kya do letters barabar ho sakte hain? **Haan**. Pehla letter jeetta hai.

> **Note:** "Pehla letter jeetta hai" jaisa tie ka niyam aksar tay karta hai ki code me `>` likhna hai ya `>=`. Comparison likhne se pehle niyam likh lo.

### Output ke baare me sawaal

- Ek line: ek chhota letter, ek space aur ek number, ya word `NONE`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Mumbai Mumbai MUMBAI 2026   ->  m 6
```

**Kyun ye example?** Letter `m` `M` aur `m` dono roop me aata hai. Case alag ginne par `M` ko sirf 4 milte hain, aur jawab galat ho jaata.

```text
2026 ?! 42   ->  NONE
```

**Kyun ye example?** Yahan koi letter nahi hai. Jo code best box `0` se shuru karta hai, wo yahan `a 0` print karta hai.

```text
Dhoni, Dhoni!   ->  d 2
```

**Kyun ye example?** Ye paanch letters ka tie hai, capitals, ek comma, ek space aur ek `!` ke saath. Ye tie ka niyam aur chhodna dono jaanchta hai, aur chhota hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Capitals ko chhota karne ke baad sirf **26 letters** bachte hain, to index `c − 'a'` wala **26-box count array** har ginti rakh leta hai.
- Box index **hi** alphabet ka kram hai. Agar boxes ko 0 se 25 tak dekhein, to top ginti wala pehla box sabse pehla letter hai.
- To tie ka niyam muft me mil jaata hai agar hum best ko **sirf strictly badi ginti par badlein**.

### Brute force

Sabse seedha idea: `a` se `z` tak har letter ke liye poori line padho aur use dono case me gino, aur sabse badi ginti wala pehla letter rakho.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    count = 0
    for c in s:
        if c == letter or c == letter.upper():
            count += 1
    if count > best_count:
        best_letter = letter
        best_count = count
```

Ye sahi hai, aur strict `>` tie pehle se sambhaal leta hai. Par ye line **26 baar** padhta hai. Count array ke saath hum use ek baar padhte hain.

### Optimal

**Gino** (`letterCounts`):

1. `cnt[0..25] = 0` se shuru karo.
2. Har `c` ke liye: agar wo capital hai, use `c − 'A' + 'a'` se chhota karo.
3. Agar ab wo chhota letter hai, to `cnt[c − 'a']++` karo. Baaki sab chhod do.

**Chuno** (`bestIndex`):

1. `best = -1`, `bestCount = 0` se shuru karo.
2. `i` ke liye 0 se 25 tak: agar `cnt[i] > bestCount`, to `best = i` aur `bestCount = cnt[i]` karo.
3. `best` lautao. Ye `-1` sirf tab rehta hai jab har box 0 ho.

Chalo `Dhoni, Dhoni!` par haath se chalate hain, index 0 se shuru karke:

- `D` `d` banta hai, box 3: `cnt[3] = 1`. Phir `h` (box 7), `o` (box 14), `n` (box 13), `i` (box 8): har ek 1 banta hai.
- `,` aur space chhod diye.
- Doosra `Dhoni` boxes 3, 7, 14, 13 aur 8 me 1 jodta hai, to har ek 2 ban jaata hai. `!` chhod diya.

Ab chunna, box 0 se:

- Boxes 0, 1, 2 me 0 hai. `0` se bade nahi.
- Box 3 me 2 hai, `0` se bada: `best = 3`, `bestCount = 2`.
- Boxes 7, 8, 13 aur 14 me bhi 2 hai, par 2 se **bade nahi**, to `best` 3 hi rehta hai.

Jawab box 3 hai, yaani `'a' + 3 = 'd'`, ginti 2 ke saath: `d 2`.

Ek galat raasta jo dekhna chahiye: agar hum `cnt[i] >= bestCount` likhein, to barabar ginti wala har baad ka box best ko badal deta hai. Hamare sample par `best` 7 par jaata hai, phir 8, 13 aur 14 par, aur hum `o 2` print karte hain. Ek aur galti hai `best = 0` se shuru karna: bina letters wali line par ye box 0 lautata hai, aur hum `NONE` ki jagah `a 0` print karte hain. **Seekh: shuru ki value aur comparison ka sign milkar khaali case aur tie ka niyam likhte hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya capitals usi box me jaate hain jisme chhote letters? Haan, hum pehle chhota karte hain.
- Kya digits, spaces aur signs chhod diye jaate hain? Haan, sirf `'a'..'z'` `cnt` tak pahunchta hai.
- Kya comparison strict `>` hai? Haan.
- Kya `best` `-1` se shuru hota hai, taaki `NONE` mumkin ho? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har letter apna box bharta hai, phir wo ek pal jab best box badalta hai.

[[visual:common-letter-dry-run]]

### Time complexity kya hai?

Ginna har character par ek kadam hai, aur chunna hamesha 26 kadam hai, to time complexity `O(n + 26)` hai, yaani `O(n)`.

### Space complexity kya hai?

`O(1)` extra: 26 boxes aur do variables.

### Dilchasp observations

- Pehle chhota karne se 52 mumkin letters 26 boxes me aa jaate hain.
- Boxes ko index ke kram me dekhne ka matlab hai ki "tie par pehla letter" bas ek strict `>` hai.
- Kaam ko "gino" aur "chuno" me baantne se har function ko akele test karna aasan hai.

### Aam galtiyan

- `M` aur `m` ko alag boxes me ginna.
- `>=` use karna, jisse tie par baad wala letter jeetta hai.
- `best` ko `0` se shuru karna, jisse bina letters wali line `a 0` print karti hai.
- Letter ka chhota roop ki jagah capital roop print karna.

### Edge cases jo hamare tests jaanchte hain

Bina letters ki line, ek akela capital, 26 letters ka tie, `a` aur `z` ke beech tie, `Z` aur `a` ke beech ke signs, dono case me mile letters, ek letter jo baaki sabse bahut zyada aata hai, aur 10^5 characters ki lines.

### Interview follow-ups

- "Sabse kam aane wala letter print karo jo kam se kam ek baar aata hai." `cnt[i] > 0 && cnt[i] < bestCount` se chuno, aur `bestCount` ko kisi bhi mumkin ginti se upar se shuru karo.
- "Top ginti wala har letter print karo." Pehle `bestCount` dhoondho, phir boxes par dobara chalo aur har wo `i` print karo jahan `cnt[i] == bestCount`.

**Reflection naye idea ko purane se jodta hai: "sabse zyada aane wala letter" ek count array ka maximum hai, aur tie ka niyam wahi strict `>` hai jo tumne array ka pehla maximum dhoondhte waqt dekha tha.**
