## Samasya

**Hume `n` milta hai. `n` rows ki seedhi print karni hai: row `i` me `n - i` spaces aur phir `i` characters `#`, aur aakhri `#` ke baad koi space nahi. Function `staircase(n)` likho, jo poori tasveer ek string ki tarah lautaye.**

```text
Input     Output
4            #
            ##
           ###
          ####
```

Row 1 me 3 spaces aur 1 `#` hai. Row 4 me koi space nahi aur 4 `#` hain. Har row ek hi right edge par khatam hoti hai, jaise wall se tike dibbe.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Tasveer wali samasya me pehle sabse chhote cases kaagaz par banao aur har character gino. Formula ginti se hi nikalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek number** `n` milta hai, 1 se 900 tak.
- Hum **`n` rows** print karte hain, upar (row 1) se neeche (row `n`) tak.
- Row `i` me **`n - i` spaces** aur phir **`i` characters `#`** hain.
- Row ke **end me koi space nahi**. `#` hamesha aakhri characters hain.
- Function **ek badi string lautata hai**, aur program use **ek baar** print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string staircase(int n) {
    string out;
    // for each row i: add the spaces, the '#', and '\n'
    return out;
}
```

Theek loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek number), bahar kya aata hai (`n` rows wali ek string), aur ye ki har row "kuch spaces, phir kuch `#`" hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab tasveer bina spaces ke ek `#` hai.
- Kya `n` 0 ho sakta hai? **Nahi.**
- Sabse bada `n` kya hai? **900.**

### Output ke baare me sawaal

- Har row kitni chaudi hai? **`n` characters**: `n - i` spaces plus `i` characters `#`.
- `n = 900` par poora output kitna bada hai? Har row 900 characters aur ek new line hai, to lagbhag **810000 characters**.

> **Note:** 810000 characters bahut hai. Java me String par `s += "#"` har baar poori string copy karta hai, aur itni lambi string ke liye ye bahut dheema hai. `StringBuilder` use karo. C++ me `out += '#'` theek hai, par `out = out + '#'` sab kuch dobara copy karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  #
```

**Kyun ye example?** Sabse chhota case. Ye dikhata hai ki row `n` me bilkul spaces nahi hain, kyunki `n - n = 0`.

```text
n = 2   ->   #
            ##
```

**Kyun ye example?** Pehla case jahan spaces maayne rakhte hain. Left-aligned tasveer iski jagah `#` aur `##` print karegi, aur wo galat hai.

```text
n = 4   ->     #
              ##
             ###
            ####
```

**Kyun ye example?** Pattern dekhne layak bada: spaces 3, 2, 1, 0 jaate hain aur `#` 1, 2, 3, 4.

Hum `n = 4` ko haath se chalayenge. Isme chaar alag rows hain, aur ye dimaag me aa jaata hai.

Kuch observations:

- Har row par spaces plus `#` hai `(n - i) + i = n`. Isi wajah se right edge seedha hai.
- Row me `#` ki ginti row number hai. Isliye rows **1 se** ginni hain, 0 se nahi.
- Har row alag hai: use sirf `i` aur `n` se bana sakte hain.

### Brute force

Ek idea: `n` by `n` cells ka grid banao, sab spaces. Row `i` par har column `j` me jahan `j >= n - i` ho, `#` bharo. Phir har row print karo, uske right end ke spaces kaatkar.

```python
grid = [[" "] * n for _ in range(n)]
for i in range(1, n + 1):
    for j in range(n):
        if j >= n - i:
            grid[i - 1][j] = "#"
```

Ye sahi hai. Par ye poora grid memory me rakhta hai aur har cell par ek condition check karta hai. Hume pehle se theek pata hai ki har row me kitne spaces aur `#` hain, to grid ki zaroorat nahi.

### Optimal

Jawab row-dar-row banao. Row `i` ke liye: `n - i` spaces jodo, phir `i` characters `#`, phir ek new line. Sab ek hi string me jaata hai.

```python
def staircase(n):
    out = []
    for i in range(1, n + 1):
        gap = n - i
        row = " " * gap + "#" * i
        out.append(row)
    return "\n".join(out) + "\n"
```

C++ me `string row(gap, ' ')` `gap` spaces banata hai aur `row.append(i, '#')` `i` characters `#` jodta hai. Java me do chhote loops ek `StringBuilder` me `append` karte hain.

Chalo `n = 4` par haath se chalate hain, row 1 se shuru karke:

- `i = 1`: `gap = 3`. Row hai teen spaces aur `#`.
- `i = 2`: `gap = 2`. Row hai do spaces aur `##`.
- `i = 3`: `gap = 1`. Row hai ek space aur `###`.
- `i = 4`: `gap = 0`. Row hai `####`.

Har row 4 characters chaudi hai, to tasveer sahi hai. Chaaron rows new lines se judti hain aur ek baar print hoti hain.

Ek galat mod jo dekhne layak hai: loop `for (i = 0; i < n; i++)` aur row `i` par `i` characters `#`. `n = 4` ke liye ye pehli row khaali print karta hai aur neeche sirf `###`. **Seekh: jab ginti row number se aaye, to loop par bharosa karne se pehle pehli aur aakhri row check karo.**

## Code likho

Agar examples aur plan taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` 1 se `n` tak jaata hai, dono shaamil?
- Kya spaces ki ginti `n - i` hai, taaki aakhri row me koi na ho?
- Kya aakhri `#` ke baad new line ke siwa kuch nahi?
- Kya sab kuch `+=` ya `StringBuilder` se ek string me judta hai, aur ek baar print hota hai?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har row ka gap, aur usse bani row.

[[visual:staircase-dry-run]]

### Time complexity kya hai?

Output me `n` rows hain, har ek `n` characters ki, to lagbhag `n^2` characters, aur hum har ek ko ek baar likhte hain. Time complexity `O(n^2)` hai, jo khud output ka size hai. Koi program 810000 characters isse kam kaam me print nahi kar sakta.

### Space complexity kya hai?

Jawab ki string ke liye `O(n^2)`, kyunki hum print karne se pehle poori tasveer banate hain.

### Dilchasp observations

- Formula chhote cases ginne se aaya, andaaza lagane se nahi.
- "Spaces plus `#` barabar `n`" wo check hai ki har row ek hi edge par khatam ho.
- Ye samasya zyada output ke baare me hai: ek string, tez bani, ek baar print hui.

### Aam galtiyan

- Bilkul spaces nahi, jisse tasveer left-aligned ho jaati hai.
- Rows 0 se ginna, jisse pehli row khaali aati hai.
- Ginti ulat dena, jisse seedhi ulti ban jaati hai.
- Java me tasveer String `+=` se banana, jo har baar poori string copy karta hai.
- Har character apne alag print call se print karna, ya lines `endl` se khatam karna.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1`, 2 aur 3, odd aur even `n`, do digits wala `n`, beech ke size, aur sabse badi tasveerein, `n = 897` se `900` tak.

### Interview follow-ups

- "Ise ulta print karo." Row `i` ko `i - 1` spaces aur `n - i + 1` characters `#` milte hain.
- "Pyramid print karo." Row `i` ko `n - i` spaces aur `2i - 1` characters `#` milte hain.

**Reflection naye idea ko purane se jodta hai: har row "ek character k baar dohrao" hai, jo hum jaante hain, aur naya hissa bas itna hai ki saari rows ek string me banakar ek baar print karo.**
