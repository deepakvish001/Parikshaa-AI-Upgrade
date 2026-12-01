## Samasya

**Hume `n` rows aur `n` columns ka ek square grid milta hai. Hume main diagonal ke sum aur doosre diagonal ke sum ka fark, bina sign ke, function `diagonalDifference(g)` se lautana hai.**

```text
Input                Output
3                    13
4 1 7
2 5 3
8 6 -2
```

Main diagonal hai `4 + 5 + (-2) = 7`. Doosra diagonal hai `7 + 5 + 8 = 20`. Fark hai `7 - 20 = -13`, isliye hum `13` print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, phir `n` numbers ki `n` lines. Grid **hamesha square** hai, isliye dono diagonals me theek `n` cells hain.
- **Main diagonal** wo cells hain jahan row number aur column number barabar hain: `g[i][i]`.
- **Doosra diagonal** upar-daayen kone se shuru hota hai. Row `i` me ye cell `g[i][n - 1 - i]` hai, kyunki wahan row aur column ka jod hamesha `n - 1` hota hai.
- Hum **ek number** lautate hain, aur wo kabhi negative nahi hota: fark ka sign hata dete hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long diagonalDifference(const vector<vector<int>>& g) {
    int n = g.size();
    long long mainSum = 0;
    long long otherSum = 0;
    // add the two diagonal cells of every row
    return llabs(mainSum - otherSum);
}
```

Dhaanche se do baatein pehle hi pata hain: do chalte hue sums hain, aur wo **`long long`** hain, `int` nahi. Chalo dekhte hain kyun.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. `n` kam se kam 1 hai.
- Kitna bada ho sakta hai? **250 rows aur 250 columns tak.**
- Kya ye hamesha square hota hai? **Haan**. Isi se "kone se kone tak" mumkin hai.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**. Ghaata negative hai.
- Ek number kitna bada hai? **-10^9 se 10^9 tak.**
- Kya 64-bit sums chahiye? **Haan**. Ek diagonal me 250 tak cells hain, to sum 2.5·10^11 tak pahunch sakta hai, jo `int` ki seema lagbhag 2.1·10^9 se bahut upar hai. 10^9 ke do cells hi 2·10^9 bana dete hain, aur teen seema paar kar dete hain.

> **Note:** Grid ke cells `int` me aa jaate hain, par unka sum nahi. Sum ka type is par nirbhar hai ki hum kitni values jod rahe hain, sirf ek value kitni badi hai is par nahi.

### Output ke baare me sawaal

- Ek line par ek number. Agar `n` odd hai, to beech ka cell dono diagonals par hai aur fark me apne aap cancel ho jaata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3
4 1 7
2 5 3        ->  13
8 6 -2
```

**Kyun ye example?** Isme beech ka cell hai, ek negative number hai, aur doosra diagonal main se bada hai, to `main - other` negative aata hai aur sign hatana padta hai.

```text
2
1 2
3 4          ->  0
```

**Kyun ye example?** `n` even hai, to koi cell dono sadkon par nahi hai. Main sadak `1 + 4 = 5` hai aur doosri `2 + 3 = 5`.

```text
2
1000000000 -1000000000
-1000000000 1000000000   ->  4000000000
```

**Kyun ye example?** Jawab kisi bhi `int` se bada hai. Jo code apne sums `int` me rakhta hai, wo yahan galat number print karta hai.

Haath se chalane ke liye hum pehla example lenge: ye chhota hai aur idea ka har hissa dikhata hai.

Kuch observations:

- Har row me **har diagonal ka theek ek cell** hai. To rows par ek loop kaafi hai; columns par loop ki zaroorat nahi.
- Main diagonal par column `i` hai. Doosre diagonal par column `n - 1 - i` hai: row 0 aakhri column leti hai, aakhri row column 0 leti hai.
- Ghatane ka kram maayne nahi rakhta, kyunki aakhir me hum sign hata dete hain.

### Brute force

Sabse seedha idea: har cell par chalo aur poochho "kya ye kisi diagonal par hai?".

```python
for r in range(n):
    for c in range(n):
        if r == c:
            main_sum += g[r][c]
        if r + c == n - 1:
            other_sum += g[r][c]
```

Ye sahi hai, aur beech ke cell ko bhi sambhaal leta hai: wahan dono test sach hain, to wo dono sums me jaata hai. Par ye saare `n · n` cells dekhta hai jabki kaam ke sirf `2 · n` hain. Hume theek pata hai ki har row ka kaunsa cell chahiye, to seedha wahin chalte hain.

### Optimal

`i` par ek loop. Row `i` me `g[i][i]` ko main sum me jodo aur `g[i][n - 1 - i]` ko doosre sum me.

```python
def diagonal_difference(g):
    n = len(g)
    main_sum = 0
    other_sum = 0
    for i in range(n):
        main_sum += g[i][i]
        other_sum += g[i][n - 1 - i]
    return abs(main_sum - other_sum)
```

Chalo ise pehle example par haath se chalate hain, jahan `n = 3`, row 0 se shuru karke:

- `i = 0`: main `g[0][0] = 4` leta hai, to `main_sum = 4`. Doosra `g[0][2] = 7` leta hai, to `other_sum = 7`.
- `i = 1`: main `g[1][1] = 5` leta hai, to `main_sum = 9`. Doosra bhi `g[1][1] = 5` leta hai, to `other_sum = 12`.
- `i = 2`: main `g[2][2] = -2` leta hai, to `main_sum = 7`. Doosra `g[2][0] = 8` leta hai, to `other_sum = 20`.

`7 - 20 = -13`, aur bina sign ke jawab `13` hai. Mel khaata hai.

Ek galat mod jo dekhne laayak hai: bahut log pehle doosra diagonal `g[i][n - i]` likhte hain, kyunki "ye `n` se neeche aata hai". `i = 0` par ye `g[0][3]` maangta hai, par row 0 me sirf columns 0, 1 aur 2 hain. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ aisi memory padhta hai jo hamari nahi hai. **Seekh: formula ko pehli row aur aakhri row par jaancho. `n - 1 - i` row 0 ke liye column 2 deta hai aur row 2 ke liye column 0, dono grid ke andar.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya dono sums 64-bit hain (C++ me `long long`, Java me `long`)? Haan.
- Kya doosra cell `g[i][n - 1 - i]` hai, `- 1` ke saath? Haan.
- Kya aakhir me 64-bit fark par `llabs` ya `Math.abs` se sign hataate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har row me har sadak kaunsa cell leti hai aur dono sums kaise badhte hain.

[[visual:diagonal-difference-dry-run]]

### Time complexity kya hai?

Loop `n` baar chalta hai aur har baar do jod karta hai, isliye Time complexity `O(n)` hai. Grid padhne me phir bhi `O(n · n)` lagta hai, jo program ka bada hissa hai.

### Space complexity kya hai?

`O(1)` extra: do sums aur ek loop variable.

### Dilchasp observations

- Cell `(r, c)` main diagonal par hai jab `r == c`, aur doosre diagonal par jab `r + c == n - 1`. Ye do test yaad rakhne laayak hain; bahut se grid problems inhe use karte hain.
- Odd `n` me beech ka cell dono sums me hai, isliye wo jawab kabhi nahi badalta.
- Python me `int` kabhi overflow nahi hota, isliye wahan type ka jaal nahi dikhta. Phir bhi jawab ka size jaanna achchha hai.

### Aam galtiyan

- `g[i][n - i]` likhna aur pehli hi row me grid ke bahar chale jaana.
- Sums ko `int` me rakhna, jo badi values par chupchaap wrap ho jaata hai.
- Absolute value bhool jaana aur negative number print karna.
- `int` fark ka `abs` lena jab wo pehle hi overflow ho chuka ho.

### Edge cases jo hamare tests jaanchte hain

Ek cell, even aur odd `n`, ek bada beech ka cell jo cancel ho jaata hai, har cell 0 ya 10^9, dono sums negative, ek magic square jahan jawab 0 hai, aur aise grids jahan jawab arabon me hai.

### Interview follow-ups

- "Dono sums bhi print karo." Wo hamare paas pehle se hain; dono lauta do.
- "Grid `n × m` hai, square nahi." Tab ek diagonal me sirf `min(n, m)` cells hote hain, aur tumhe tay karna hoga ki har ek kis kone se shuru hota hai.

**Reflection naye idea ko purane se jodta hai: diagonal grid ke andar chhupa ek array hai, aur uske column ka ek formula use phir se ek simple loop bana deta hai.**
