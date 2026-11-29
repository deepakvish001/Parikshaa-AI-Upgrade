## Samasya

**Hume `n` roll numbers ki ek row aur `q` requests "i j" milti hain. Har request seat `i` aur seat `j` ke students ko badalti hai, diye gaye kram me. Aakhri request ke baad ki row print karni hai.**

```text
Input                  Output
6 4                    68 35 52 47 24 11
11 24 35 47 52 68
1 6
2 3
4 4
3 5
```

Pehle seats 1 aur 6 badalti hain, to 68 aage aa jaata hai. Phir 2 aur 3, phir `4 4` par kuch nahi, phir 3 aur 5.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me koi pattern nahi batata. Yahan "swap" aur "seat `i`" shabd hi ishaare hain: ek array, wahin badla hua, aur numbers jo 1 se shuru hote hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `n` **roll numbers** milte hain, har seat ka ek, seat 1 se seat `n` tak.
- Har request **do seats** batati hai. Dono students **jagah badalte** hain.
- Requests **kram se** chalti hain. Baad wali request pehle walon ke baad ki row dekhti hai.
- Seats **1 se** gini jaati hain. Array ke boxes **0 se**. Ye zaroori hai.
- Row hum **ek baar** print karte hain, aakhir me.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
void swapSeats(vector<int>& a, int i, int j) {
    // trade the students in seats i and j
}

int main() {
    // read n and q, read the row
    // for each request: read i and j, call swapSeats
    // print the row
    return 0;
}
```

Function vector ko **reference se** (`&`) leta hai, isliye swap `main` ki row badalta hai, kisi copy ko nahi.

### Row ke baare me sawaal

- Kya row me ek hi seat ho sakti hai? **Haan**. Tab har request `1 1` hai.
- Kya do roll numbers barabar ho sakte hain? **Haan**. Hum numbers hilaate hain, unhe kabhi dhoondhte nahi.
- Row kitni lambi ho sakti hai? **5·10^4 seats tak.**

### Requests ke baare me sawaal

- Kya `i`, `j` se bada ho sakta hai? **Haan**. Swap ko kram se fark nahi padta.
- Kya `i` aur `j` barabar ho sakte hain? **Haan**. Tab kuch nahi badalta.
- Kya seat `n` ho sakti hai? **Haan**. Wo aakhri box hai, `a[n - 1]`.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Roll numbers `int` me aa jaate hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
11 24 35 47 52 68 with 1 6, 2 3, 4 4, 3 5   ->  68 35 52 47 24 11
```

**Kyun ye example?** Isme dono siron ka swap hai, padosiyon ka swap hai, ek self swap hai, aur ek student (24) jo do baar hilta hai.

```text
101 102 103 104 with 4 1, 4 2, 4 3          ->  104 101 102 103
```

**Kyun ye example?** Har request seat 4 use karti hai, jo aakhri seat hai. Ye us code ko pakadta hai jo seat number ko box number maan leta hai, aur dikhata hai ki kram maayne rakhta hai.

```text
4 5 6 with 1 3, 1 3                         ->  4 5 6
```

**Kyun ye example?** Ek hi swap do baar shuruaat wapas deni chahiye. Toota hua swap khud ko undo nahi karta.

Kuch observations:

- Seat `i` box `i - 1` me rehti hai. Swap ke upar ek hi jagah badlo.
- Swap sirf do boxes chhoota hai, isliye har request `O(1)` kaam hai.
- Row ko **badalna** hai, dobara banana nahi.

### Brute force

Sabse seedha idea: har request ke liye seat-dar-seat nayi row banao. Seat `i` ko seat `j` ka purana student milta hai, seat `j` ko seat `i` wala, aur baaki har seat apna student rakhti hai.

```python
new_row = []
for seat in range(1, n + 1):
    if seat == i:
        new_row.append(row[j - 1])
    elif seat == j:
        new_row.append(row[i - 1])
    else:
        new_row.append(row[seat - 1])
row = new_row
```

Ye sahi hai, aur `i == j` bhi sambhal leta hai. Par ye har request par saari `n` seats copy karta hai: seemaon par `5·10^4 · 5·10^4 = 2.5·10^9` copies. Bahut dheema.

### Optimal

Do boxes ko wahin badlo. Jaal ye hai ki ek box likhne se uski purani value mit jaati hai, isliye pehle use ek alag variable me rakhte hain:

```python
def swap_seats(a, i, j):
    x = i - 1
    y = j - 1
    tmp = a[x]
    a[x] = a[y]
    a[y] = tmp
```

Chalo pehle sample par haath se chalate hain, request 0 se shuru karke:

- `1 6`: `x = 0`, `y = 5`. `tmp = 11`, `a[0] = 68`, `a[5] = 11`. Row: `68 24 35 47 52 11`.
- `2 3`: `x = 1`, `y = 2`. `tmp = 24`, `a[1] = 35`, `a[2] = 24`. Row: `68 35 24 47 52 11`.
- `4 4`: `x = y = 3`. `tmp = 47`, `a[3] = 47`, `a[3] = 47`. Koi badlav nahi.
- `3 5`: `x = 2`, `y = 4`. `tmp = 24`, `a[2] = 52`, `a[4] = 24`. Row: `68 35 52 47 24 11`.

Yahi expected output hai.

Do galat mod jo dekhne layak hain. Pehla, `- 1` chhod dena: tab request `1 6` boxes 1 aur 6 ko badalti hai, aur chhe ki row me box 6 hai hi nahi. Java `ArrayIndexOutOfBoundsException` deta hai; C++ chupchaap kachra padhta hai. Doosra, `tmp` hata dena: `a[x] = a[y]; a[y] = a[x];`. Pehli line ke baad dono boxes me 68 hai, to doosri line 68 hi wapas copy karti hai. Request `1 6` se `68 24 35 47 52 68` milta hai, aur roll 11 hamesha ke liye kho jaata hai. **Seekh: swap ek alag box ke zariye teen kadam hai, aur 1-based number `- 1` se box banta hai, ek hi jagah likha hua.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `x` aur `y` dono `- 1` hain? Haan.
- Kya purani value `a[x]` likhne se **pehle** `tmp` me rakhi gayi? Haan.
- Kya C++ me vector reference se bheja gaya? Haan, `vector<int>&`.
- Kya hum saari requests ke baad ek baar print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: `tmp` ek roll sambhalta hai, phir dono boxes jagah badalte hain.

[[visual:seat-swap-dry-run]]

### Time complexity kya hai?

Har request teen assignments hai, isliye Time complexity `O(n + q)` hai: row padhna aur print karna, aur har request ka `O(1)`.

### Space complexity kya hai?

Row ke liye `O(n)`. Swap ek extra variable leta hai.

### Dilchasp observations

- Self swap (`i == j`) `tmp` ke saath safe hai: box ko apni hi value wapas milti hai.
- Ek seat share karne wale kai swaps poore group ko hila dete hain, jaise doosre sample me.
- Java me method ko **reference** ki copy milti hai, isliye `a[x] = ...` phir bhi caller ka array badalta hai.

### Aam galtiyan

- Seat numbers par `- 1` bhoolna.
- Bina `tmp` ke swap karna.
- C++ me vector value se bhejna, jisse `main` ko swaps kabhi dikhte hi nahi.

### Hamare tests kin edge cases ko jaanchte hain

Ek seat, sirf self swaps, ek hi swap do baar, badi seat pehle, barabar roll numbers, padosi swaps jo ek student ko aakhir tak le jaate hain, har request me aakhri seat, aur `5·10^4` seats ki rows.

### Interview follow-ups

- "Saari requests ke baad roll 24 kahan hai?" Row par ek baar chalo, linear search.
- "Aakhri `k` requests undo karo." Unhe ulte kram me dobara lagao; har swap khud apna undo hai.

**Reflection naye idea ko purane se jodta hai: ye reverse lesson ka swap hai, kinhi bhi do seats par, aur saath me pehle array chapter ka 1-based se 0-based wala kadam.**
