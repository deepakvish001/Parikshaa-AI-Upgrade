## Samasya

**Hume `m` characters ki `n` rows ka ek map milta hai, har character `#` (ped) ya `.` (khaali). Hume `countHash(g)` se `#` cells ki ginti lautani hai, aur `bestRow(g)` se sabse zyada `#` cells wali row, 1 se ginkar aur tie me pehli row lekar.**

```text
Input                Output
3 5                  7 2
#.#..
.###.
#...#
```

Rows me 2, 3 aur 2 ped hain, to kul 7 ped hain, aur row 2 me sabse zyada hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `n` lines. **Har line `m` characters ki ek string hai**, bina spaces ke. To har row ek shabd ki tarah padhi jaati hai, aur `g[r][c]` ek character hai.
- Hume do functions se **do numbers lautane hain**: poore grid me `#` ki ginti, aur best row.
- Best row **1 se** gini jaati hai, par hamare loops 0 se ginte hain. Isliye hum `best + 1` lautayenge.
- **Tie me pehli row jeetti hai**. Agar ek bhi ped nahi hai, to har row 0 ke saath barabar hai, isliye jawab row 1 hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countHash(const vector<string>& g) {
    int total = 0;
    // add 1 for every '#'
    return total;
}

int bestRow(const vector<string>& g) {
    int best = 0;
    int bestCount = -1;
    // count each row and keep the best one
    return best + 1;
}
```

Dhaancha pehle hi do faisle dikhata hai: jawab `best + 1` hai, aur `bestCount` `-1` se shuru hota hai. Chalo dekhte hain kyun.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 plot hota hai.
- Kitna bada ho sakta hai? **500 rows tak aur ek row me 500 plots tak.**
- Kaunse characters aa sakte hain? **Sirf `#` aur `.`.**

### Counts ke baare me sawaal

- Total kitna bada ho sakta hai? **Zyada se zyada 500 · 500 = 250000.** `int` kaafi hai.
- Kya kisi row me ek bhi ped na ho, aisa ho sakta hai? **Haan**. Row ka count 0 ho sakta hai.
- `bestCount` ko `-1` se kyun shuru karein? **Har asli count kam se kam 0 hai, to row 0 hamesha `-1` ko harati hai aur pehla best ban jaati hai.**

### Output ke baare me sawaal

- Ek line par do numbers: pehle total, phir row number. Harness inhe print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 5
#.#..
.###.        ->  7 2
#...#
```

**Kyun ye example?** Ek row saaf taur par best hai, aur wo beech me hai. Jo program sirf pehli ya aakhri row dekhta hai, wo yahan fail hota hai.

```text
4 3
#.#
.#.
##.          ->  5 1
...
```

**Kyun ye example?** Rows 1 aur 3 dono me 2 ped hain, tie hai. Jawab unme se pehli hai, to jo program baad wali barabar row ko pehli ki jagah rakh deta hai, wo 3 print karta hai aur galat hai.

```text
3 4
....
....         ->  0 1
....
```

**Kyun ye example?** Ek bhi ped nahi hai. Total 0 hai, aur saari rows 0 ke saath barabar hain, isliye jawab row 1 hai. Isi wajah se `bestCount` 0 se neeche shuru hona chahiye.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- `g[r][c] == '#'` hi poora test hai. Grid me padhne ke liye koi number nahi hai.
- Total aur row counts ek hi double loop use karte hain; sirf ye badalta hai ki count ke saath kya karte hain.
- "Tie me pehli" ka matlab: **best tabhi badlo jab naya count strictly bada ho**.

### Brute force

Best row ke liye sabse seedha idea: har row ka count ek list me gino, phir har row ko aazmao aur baaki sab se milao.

```python
for r in range(n):
    ok = True
    for s in range(n):
        if counts[s] > counts[r] or (s < r and counts[s] == counts[r]):
            ok = False
    if ok:
        answer = r + 1
        break
```

Ye sahi hai: pehli row jise koi doosri row nahi harati, aur jiske barabar koi pehle wali row nahi, wahi jawab hai. Par har row ke liye ye baaki har row dekhta hai, jo ginti ke upar `n · n` checks hain. Hum chalte-chalte best rakh sakte hain.

### Optimal

Rows par ek baar chalo. Row `r` ke ped gino. Agar wo count ab tak ke best se strictly bada hai, to count aur row yaad rakho.

```python
def best_row(g):
    best = 0
    best_count = -1
    for r in range(len(g)):
        cnt = 0
        for c in range(len(g[r])):
            if g[r][c] == "#":
                cnt += 1
        if cnt > best_count:
            best_count = cnt
            best = r
    return best + 1
```

`count_hash` wahi double loop hai, poore grid ke liye ek counter ke saath.

Chalo `best_row` ko pehle example par haath se chalate hain, row 0 se shuru karke:

- `r = 0`: row hai `#.#..`, to `cnt = 2`. `2 > -1`, to `best = 0` aur `best_count = 2`.
- `r = 1`: row hai `.###.`, to `cnt = 3`. `3 > 2`, to `best = 1` aur `best_count = 3`.
- `r = 2`: row hai `#...#`, to `cnt = 2`. `2 > 3` jhooth hai, to kuch nahi badalta.

Hum `best + 1 = 2` lautate hain. Total 7 ke saath output `7 2` hai, jo mel khaata hai.

Ek galat mod jo dekhne laayak hai: `cnt >= best_count` likhna safe lagta hai, "bada ya barabar bhi to best hai". Doosre example par row 0 me 2 ped hain aur wo best banti hai. Phir row 2 me bhi 2 hain, aur `2 >= 2` sach hai, to row 2 row 0 ki jagah le leti hai, aur hum 1 ki jagah 3 print karte hain. **Seekh: comparison tay karta hai ki tie kaun jeetega. Strict `>` pehli rakhta hai; `>=` aakhri.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum `'#'`, yaani ped, se milate hain, `'.'` se nahi? Haan.
- Kya `bestCount` `-1` se shuru hota hai, taaki poora khaali map bhi row 1 de? Haan.
- Kya update `cnt > bestCount` hai, strict? Haan.
- Kya hum `best + 1` lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo `bestRow` ko pehle sample par chalte dekhte hain: har row ka count, aur best kab badalta hai.

[[visual:count-hash-dry-run]]

### Time complexity kya hai?

Har function `n · m` me se har cell ek baar dekhta hai, isliye Time complexity `O(n · m)` hai, map padhne jitni hi.

### Space complexity kya hai?

`O(1)` extra: grid ke alawa kuch counters.

### Dilchasp observations

- Dono jawab ek hi pass se aa sakte hain: jis loop me best row milti hai, usi me `cnt` ko total me jod do. Do functions har kaam ko padhne me simple rakhte hain.
- `bestCount` ko `-1` se shuru karna wahi trick hai jo maximum ko kisi bhi asli value se chhoti value se shuru karna. Pehli row ke count se shuru karna bhi chalta hai.
- C++ aur Python me row ek string hai, aur `g[r][c]` ek character. Java me hum har row ko `toCharArray()` se `char[]` bana dete hain.

### Aam galtiyan

- `>=` use karna, jo tie me aakhri row chun leta hai.
- `best + 1` ki jagah `best` print karna.
- `'#'` ki jagah `'.'` ginna.
- `bestCount` ko 0 se `>=` ke saath shuru karna, ya poore khaali map ko bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Ek plot, bina ped ka map, pedon se bhara map, saari rows me tie, bilkul aakhir me best row, ek row, ek column, aur bade maps jahan kai rows barabar hain.

### Interview follow-ups

- "Sabse zyada pedon wala column bhi dhoondho." Har row ki jagah har column me neeche gino, usi strict `>` ke saath.
- "Tie me har barabar row print karo." Pehle `bestCount` dhoondho, phir rows par dobara chalo aur har wo row print karo jiska count uske barabar ho.

**Reflection naye idea ko purane se jodta hai: characters ka grid bas strings ka ek array hai, aur best row dhoondhna wahi running maximum hai jo humne simple array par use kiya tha.**
