## Samasya

**Exam hall ek `r × c` grid hai jisme `S` (student) aur `.` (khaali) hain. Risky joda matlab ek hi row me bagal-bagal do students. Risky jodon ki ginti aur sabse zyada jodon wali 1-based row print karni hai, tie par pehli.**

```text
Input        Output
4 6          5 2
S.SS.S
SSS...
......
.SS.SS
```

Row 1 me ek joda hai (seats 3 aur 4). Row 2 me `SSS` hai, jo do jode hain. Row 3 me koi nahi. Row 4 me do. Kul 5 hai, aur rows 2 aur 4 dono me 2 jode hain, yaani tie hai, isliye row 2 print hoti hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya kehte hain ek chitra banao; yahan input khud ek chitra hai, to chalo use dheere padhte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Input ek **grid** hai: `r` rows, har ek `c` characters ki string.
- Joda matlab **ek row me baayen aur daayen padosi**. Ek ke peeche ek baithe students **nahi** gine jaate.
- `SSS` **do** jode hain. Jode ek student share kar sakte hain.
- Hum **do numbers** print karte hain: poore hall ka kul, aur **sabse zyada jodon wali row**, tie par **pehli**.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int rowPairs(const string& row) {
    // count j where row[j] and row[j + 1] are both 'S'
}

int main() {
    // read r, c and the r rows
    // for each row: p = rowPairs(row); add p to total; keep the first row with the biggest p
    // print total and that row
    return 0;
}
```

### Input ke baare me sawaal

- Kya `c` 1 ho sakta hai? **Haan**. Tab kisi row me joda nahi.
- Kya hall khaali ho sakta hai? **Haan**, saare dots. Jawab `0 1` hai.
- Kya har seat bhari ho sakti hai? **Haan**. Tab har row me `c - 1` jode hain.
- Kitna bada? **500 × 500 tak**, to kul zyada se zyada `500 · 499` hai, jo `int` me aata hai.

### Output ke baare me sawaal

- Rows **1-based** hain, upar se.
- Agar har row me 0 jode hain, to pehli row, row 1, jawab hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
SSS...   ->  2 pairs
```

**Kyun ye example?** Ek row me teen. Ye jaanchta hai ki jode overlap karte hain, aur har joda ek baar gina jaata hai.

```text
S.
S.       ->  0 pairs
```

**Kyun ye example?** Do students ek ke peeche ek baithe hain. Ye risk nahi hai, to neeche wali row ka check yahan galat hoga.

```text
...
S.S
.S.      ->  0 1
```

**Kyun ye example?** Bilkul jode nahi, aur students paas hain par kabhi bagal-bagal nahi. Har row 0 par tie hai, aur pehli row print honi chahiye.

Kuch observations:

- Joda apni **baayi seat** `j` se poori tarah bataya jaata hai: seat `j` aur seat `j + 1`. Agar har jode ko sirf uski baayi seat par ginein, to wo kabhi do baar nahi ginta.
- To `j` 0 se `c - 2` tak chalta hai. Aakhri seat ka koi daayan padosi nahi.
- Rows ek doosre se alag hain. Ek row ginna ek chhota function hai, aur main loop arrays chapter ka **"max with index"** pattern hai, is chapter ke lesson ki "best row" jaisa, bas jod ki jagah jode.

### Brute force

Har row ke liye seats ka har joda `(a, b)` jisme `a < b` ho aazmao, aur wo gino jo bagal me hon aur dono bhari hon:

```python
for a in range(c):
    for b in range(a + 1, c):
        if b - a == 1 and hall[i][a] == "S" and hall[i][b] == "S":
            p += 1
```

Ye sahi hai, par inme se zyaadatar jode door hain aur kabhi gine nahi ja sakte. Ye har row me `c^2 / 2` leta hai: poore hall ke liye lagbhag `500 · 125000 = 6·10^7` kadam.

### Optimal

Har row ke liye ek walk: `for j in 0 .. c - 2`, agar `row[j] == 'S'` aur `row[j + 1] == 'S'`, to 1 jodo. Phir `total += p`, aur agar `p > best_pairs`, to `best_pairs = p` aur `best_row = i + 1`. Hum `best_pairs = -1` se shuru karte hain, taaki 0 jodon wali row bhi use hara de, aur kuch behtar na aaye to row 1 chuni jaaye.

Chalo sample par haath se chalate hain, row index 0 se shuru karke:

- Row 0, `S.SS.S`: sirf indices 2 aur 3 joda banate hain, `p = 1`. Kul 1. `1 > -1`, best row 1 hai.
- Row 1, `SSS...`: jode indices 0 aur 1 se shuru hote hain, `p = 2`. Kul 3. `2 > 1`, best row 2 hai.
- Row 2, `......`: `p = 0`. Kul 3.
- Row 3, `.SS.SS`: jode indices 1 aur 4 se shuru hote hain, `p = 2`. Kul 5. `2 > 2` false hai, to row 2 hi rehti hai.
- `5 2` print karo.

Ek galat mod jo dekhne layak hai: har student ke liye hum baayi **aur** daayi seat jaanchte hain. Tab har joda apne dono siron se milta hai, aur kul dugna hokar 10 ho jaata hai. **Seekh: har jode ka ek maalik tay karo, jaise uski baayi seat, aur use sirf wahin gino.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya andar wala loop `c - 2` par rukta hai, taaki `row[j + 1]` row ke andar rahe? Haan.
- Kya hum sirf row ke andar dekhte hain, neeche wali row ko kabhi nahi? Haan.
- Kya tulna strict `>` hai, taaki pehli best row jeete? Haan.
- Kya `best_pairs` `-1` se shuru hota hai, taaki poora khaali hall row 1 print kare? Haan.
- Kya row number `i + 1` hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har row ke jode kul me jaate hue, aur har baar jab best row badalti hai.

[[visual:exam-hall-seating-dry-run]]

### Time complexity kya hai?

Har seat ek ya do baar dekhi jaati hai, isliye Time complexity `O(r · c)` hai, zyada se zyada `2.5·10^5` kadam.

### Space complexity kya hai?

Map ke liye `O(r · c)`, ya `O(c)` agar har row padhte hi gin lein.

### Dilchasp observations

- "Har joda ek baar gino" ban jaata hai "use uski baayi seat par gino". Yahi trick kisi bhi list me barabar padosi ginti hai.
- Best ko `-1` se shuru karna yahan safe hai kyunki ginti kabhi negative nahi hoti.
- `rowPairs` ko alag function rakhne se main loop jaana-pehchaana max-with-index loop ban jaata hai.

### Aam galtiyan

- Aage-peeche wale students ko jode ginna.
- Har jode ko do baar ginna.
- `>=` likhna, jisse aakhri best row jeet jaati hai.
- Jab `j` aakhri seat ho tab `row[j + 1]` padhna.

### Hamare tests kin edge cases ko jaanchte hain

Ek column wala hall, khaali hall, bhara hall, sirf har doosre column me students, door-door do rows jinki best ginti barabar hai, `SSS` ki ladiyan, aur 500 × 500 ka hall.

### Interview follow-ups

- "Aage-peeche wale jode bhi gino." Ek doosra check jodo, `hall[i][j]` aur `hall[i + 1][j]`, jiska maalik upar wali seat ho.
- "Kam se kam students hatao taaki koi joda na bache." Ab row me `k` students ki har ladi me se `k / 2` ko hatna padega: jodon ki jagah ladiyan gino.

**Reflection naye idea ko purane se jodta hai: grid strings ka ek array hai, har row ek chhota traversal hai, aur saari rows milkar ek aur max-with-index hain.**
