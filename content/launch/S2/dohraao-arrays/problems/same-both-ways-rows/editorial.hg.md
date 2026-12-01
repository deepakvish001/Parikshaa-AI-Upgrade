## Samasya

**Hume colour numbers ka ek `n × m` grid milta hai. Wo rows ginni hain jo left se aur right se ek jaisi padhi jaati hain.**

```text
Input          Output
4 5            2
3 1 4 1 3
2 7 7 2 5
5 6 1 6 5
4 2 9 8 4
```

Rows 1 aur 3 dono taraf se ek jaisi padhi jaati hain. Row 2 ke sire alag hain. Row 4 ke sire barabar hain, par uski doosri value 2 aur aakhri se doosri value 8 alag hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me pattern shabdon me chhupa hota hai. "Rows aur columns" grid kehta hai; "left se aur right se ek jaisi" kehta hai ki box ko uske mirror se compare karo, reverse ke do pointers ki tarah; "rows gino" kehta hai ek counter aur ek `if`, har row ke liye ek baar.

Chalo statement ko uske **key parts** me todte hain:

- Hume `m` colour numbers ki `n` **rows** milti hain.
- Hum **rows** jaanchte hain, columns nahi. Ye zaroori hai.
- Row tabhi paas hoti hai jab **har** jodi mile: box `j` aur box `m - 1 - j`.
- Jawab **ek number** hai: kitni rows paas hui.
- **Ek square** wali row hamesha paas hoti hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int countSameRows(const vector<vector<int>>& g, int n, int m) {
    // for each row r:
    //     compare g[r][j] with g[r][m - 1 - j] for the first half of j
    //     if every pair matched, count the row
    // return the count
}
```

Grid `const&` ki tarah jaata hai: function use sirf padhta hai, aur koi copy nahi banti.

### Grid ke baare me sawaal

- Kya `m` 1 ho sakta hai? **Haan**. Tab har row paas hai.
- Kya `n` 1 ho sakta hai? **Haan**. Tab jawab 0 ya 1 hai.
- Kitna bada? **`n · m ≤ 10^5`**, kisi bhi shakal me.

### Rangon ke baare me sawaal

- Range? **1 se 1000.** Hum unhe sirf compare karte hain.
- Kya ek row me rang dohra sakta hai? **Haan**, aksar.

### Output ke baare me sawaal

- 0 se `n` tak ka ek number.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 1 4 1 3
2 7 7 2 5
5 6 1 6 5
4 2 9 8 4      ->  2
```

**Kyun ye example?** Isme do achhi rows hain, ek row jiske sire alag hain, aur ek row jiske sire milte hain par andar ka hissa nahi.

```text
1 2 2 1
6 6 6 6
9 4 9 4        ->  2
```

**Kyun ye example?** Rows ki length even hai, isliye koi beech ka box nahi hai. Aakhri row ek pattern dohraati hai, par dohraana mirror nahi hai.

```text
7
8
7              ->  3
```

**Kyun ye example?** Har row me ek square hai, isliye har row paas hai. Column `7 8 7` bhi dono taraf se ek jaisa hai, par yahan columns maayne nahi rakhte.

Kuch observations:

- Length `m` ki row me box `j` ko box `m - 1 - j` se milna chahiye.
- `j = 0 .. m / 2 - 1` jaanchna kaafi hai. Doosra aadha wahi jodiyan dohraata hai, aur beech ka box khud se milta hai.
- Row fail karne ke liye ek kharab jodi kaafi hai, isliye us row ko turant rok sakte hain.

### Brute force

Har row ki ulti copy banao aur use row se compare karo:

```python
for row in g:
    if row == row[::-1]:
        count += 1
```

Ye sahi hai. Par ye har row ki copy banata hai, kul `n · m` extra boxes, aur hamesha poori row par chalta hai, tab bhi jab pehli jodi hi fail ho jaaye.

### Optimal

`r` se rows par chalo. Har row ke liye ek flag `same = True` shuru karo, phir pehle aadhe boxes ko unke mirror se compare karo. Pehli kharab jodi par `same = False` karo aur ruk jao. Andar wale loop ke baad, agar `same` ab bhi true hai, to count me 1 jodo.

```python
count = 0
for r in range(n):
    same = True
    for j in range(m // 2):
        if g[r][j] != g[r][m - 1 - j]:
            same = False
            break
    if same:
        count += 1
```

Chalo pehle sample par haath se chalate hain, box row 0 (plan ki row 1) se shuru karke. Yahan `m = 5` hai, to `j` 0, 1 chalta hai aur beech ka box 2 jaancha nahi jaata:

- Box row 0: `3 == 3`, `1 == 1`. Ek jaisi, to `count = 1`.
- Box row 1: `j = 0` par `2 != 5`. Ruko: ek jaisi nahi.
- Box row 2: `5 == 5`, `6 == 6`. Ek jaisi, to `count = 2`.
- Box row 3: `4 == 4`, phir `j = 1` par `2 != 8`. Ek jaisi nahi.

Jawab 2 hai, expected output.

Ek galat mod jo dekhne layak hai: "pehla aakhri ke barabar" poora niyam lagta hai, to hum sirf `g[r][0] == g[r][m - 1]` jaanchte hain. Pehle sample par ye box row 3 ko bhi gin leta hai aur 3 print karta hai. Doosri fisalan hai `same = True` ko ek hi baar, row loop se pehle, likhna. Box row 1 fail hone ke baad `same` hamesha ke liye false reh jaata hai, aur box row 2 kabhi nahi gini jaati, to ye 1 print karta hai. **Seekh: har jodi jaancho, sirf sire nahi, aur har row ka flag row loop ke andar reset karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `r` bahar wala loop hai, rows par? Haan.
- Kya `same = True` row loop ke andar set hota hai? Haan.
- Kya `j` `m / 2` se pehle rukta hai? Haan, isliye koi jodi do baar nahi jaanchi jaati.
- Kya box `j` ka mirror box `m - 1 - j` hai? Haan; `j = 0` ke liye wo aakhri box hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har row apni jodiyan bahar se andar ki taraf compare karti hai, aur achhi rows par count badhta hai.

[[visual:same-rows-dry-run]]

### Time complexity kya hai?

Har row zyada se zyada `m / 2` comparisons karti hai, isliye Time complexity `O(n · m)` hai, input ke size jitni.

### Space complexity kya hai?

Grid rakhne ke liye `O(n · m)`, aur extra `O(1)`: `count`, `same`, `r` aur `j`.

### Dilchasp observations

- Ye array modification wala do-pointer reverse hai, par hum swap ki jagah compare karte hain.
- `break` sirf andar wala loop rokta hai. Bahar wala loop agli row par chala jaata hai.
- Ek square wali row ke liye `m / 2 = 0` hai, to andar wala loop kabhi chalta hi nahi aur row paas ho jaati hai. Koi alag case nahi chahiye.

### Aam galtiyan

- Sirf pehli aur aakhri value compare karna.
- Flag ko ek hi baar, row loop ke bahar, set karna.
- Rows ki jagah columns par chalna.
- Box `j` ko box `m - j` se compare karna, ek box zyada door.

### Hamare tests kin edge cases ko jaanchte hain

Ek square, `10^5` squares ki ek row, `10^5` rows ka ek column, har row achhi, koi row achhi nahi, barabar siron aur kharab andar wali rows, kharab row ke baad achhi rows, aur aise grids jinke columns dono taraf se ek jaise hain par rows nahi.

### Interview follow-ups

- "Wo columns bhi gino jo dono taraf se ek jaise hain." Wahi loop, `r` aur `c` badal kar, aur `m` ki jagah `n`.
- "Achhi rows ke number print karo." Count me jodne ki jagah `r + 1` ko ek list me daalo.

**Reflection naye idea ko purane se jodta hai: ye do pointers wala reverse hai, check ki tarah use kiya hua, grid ki har row ke liye ek baar.**
