## Samasya

**Har word ke liye `YES` print karo agar wo dono taraf se ek jaisa padha jaata hai, warna `NO`, ek recursive function `isPal(s, i, j)` se jo bahar ki jodi compare karta hai aur phir andar ka hissa jaanchta hai.**

```text
Input     Output
3         YES
level     NO
abca      YES
z
```

`level` har jodi par milta hai. `abca` bahar (`a` aur `a`) milta hai par andar (`b` aur `c`) nahi. Ek letter wala word `z` palindrome hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Palindrome ke liye poochho "kya capital aur small letters mile-jule hain?", "kya spaces hain?" aur "kya word me ek letter ho sakta hai?". Yahan jawab nahi, nahi aur haan hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, har line me ek, sirf small letters.
- Har word ke liye hum **`YES` ya `NO`** print karte hain.
- `isPal(s, i, j)` sirf hissa `s[i .. j]` dekhta hai. Pehli call `isPal(s, 0, n - 1)` hai.
- Word **reference se** jaata hai. Hum kabhi ulti copy ya substring nahi banate.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
bool isPal(const string& s, int i, int j) {
    // base case: zero or one letter left
    // recursive case: compare s[i] and s[j], then the inside
}
```

Do indexes us hisse ko batate hain jo abhi jaanchna baaki hai. Har call dono ko ek kadam andar le jaati hai.

### Words ke baare me sawaal

- Kya word me ek letter ho sakta hai? **Haan.** Wo palindrome hai.
- Kya lambai even ho sakti hai? **Haan**, aur odd bhi.
- Capital letters, digits, spaces? **Nahi.** Sirf `a` se `z`.
- Kitna lamba? **5000 letters tak**, to 2501 calls tak gehra. Saare words ka total zyada se zyada `2·10^5` hai.

### Output ke baare me sawaal

- Har word ke liye ek line, `YES` ya `NO`, capitals me.

> **Note:** Hissa `s[i .. j]` khaali bhi ho sakta hai. `noon` me jodiyon `(0, 3)` aur `(1, 2)` ke baad hum `isPal(s, 2, 1)` bulate hain: `i` pehle hi `j` ke paar hai. Isiliye base case `i >= j` hai, `i == j` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
z      ->  YES
```

**Kyun ye example?** Ek letter. `i = j = 0`, base case, aur koi comparison nahi.

```text
noon   ->  YES
```

**Kyun ye example?** Even lambai. Do milti jodiyan, aur phir indexes **paar** ho jaate hain (`i = 2, j = 1`). Base case `i == j` yahan kabhi nahi chalta.

```text
abca   ->  NO
```

**Kyun ye example?** Bahar ki jodi milti hai, to jo check ek achhi jodi ke baad ruk jaata hai wo `YES` kehta hai. Mismatch ek kadam andar hai. Recursive case ke liye ye sabse achha chhota test hai.

Hum `level` aur `abca` ko haath se chalayenge, pehle sample ke pehle do words.

Kuch observations:

- Word palindrome **theek tab** hai jab uske bahar ke letters barabar hon **aur** andar ka hissa palindrome ho.
- `NO` kehne ke liye ek mismatch kaafi hai. Hum turant ruk sakte hain.
- Har call ek jodi jaanchti hai, to `n` lambai ke word ko lagbhag `n / 2` calls chahiye.

### Brute force

Ulta word banao aur compare karo:

```python
answer = "YES" if w == w[::-1] else "NO"
```

Ye sahi aur chhota hai. Par `w[::-1]` word ki poori copy banata hai, aur hamesha har letter padhta hai, chahe pehli jodi hi alag ho. Hume lesson wala check chahiye, do indexes par recursion se.

### Optimal

Hum **leap of faith** lagate hain. Maan lo `isPal(s, i + 1, j - 1)` andar ke liye sahi jawab deta hai. To `isPal(s, i, j)` ko bas bahar ki jodi jaanchni hai:

```python
def is_pal(s, i, j):
    if i >= j:
        return True
    if s[i] != s[j]:
        return False
    return is_pal(s, i + 1, j - 1)
```

**Rukne ke do raaste** hain. Base case `i >= j` matlab zyada se zyada ek letter bacha: `True`. Mismatch matlab word fail: `False`. Sirf jab jodi milti hai tab hum recurse karte hain, aur tab andar ka jawab **hi** hamara jawab hai.

Chalo ise `level` (`n = 5`) par haath se chalate hain:

- `isPal(s, 0, 4)`: `s[0] = l`, `s[4] = l`. Barabar, andar jao.
- `isPal(s, 1, 3)`: `s[1] = e`, `s[3] = e`. Barabar, andar jao.
- `isPal(s, 2, 2)`: `i >= j`. Base case, `True`. Har frame `True` upar bhejta hai. `YES` print karo.

Aur `abca` (`n = 4`) par:

- `isPal(s, 0, 3)`: `s[0] = a`, `s[3] = a`. Barabar, andar jao.
- `isPal(s, 1, 2)`: `s[1] = b`, `s[2] = c`. Alag. `False` lautao. `NO` print karo.

> **Note:** `abca` me hum teesri jodi kabhi nahi dekhte. Jaldi `return False` wala recursion pehle mismatch par search rok deta hai, bilkul loop ke `break` jaisa.

Ek galat raasta jo dekhna chahiye: aam pehli koshish `if s[i] == s[j]: return True` likhti hai. Ye padhne me theek lagta hai ("ends milte hain, to haan"), aur `level`, `noon` aur `z` pass kar leta hai. Par `abca` par ye pehli jodi ke baad hi `YES` keh deta hai. **Seekh: milti jodi jawab nahi hai, wo aage dekhne ki ijaazat hai. Sirf base case `True` keh sakta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i >= j` hai, taaki odd aur even dono lambai ruk jaayein? Haan.
- Kya pehli call `isPal(s, 0, n - 1)` hai, `n - 1` ke saath, `n` nahi? Haan.
- Kya hum andar ka jawab lautate hain, `return isPal(s, i + 1, j - 1)`, use chhodte nahi? Haan.
- Kya C++ me word `const string&` se jaata hai? Haan, har call me koi copy nahi.
- Kya gehraai surakshit hai? 5000 letters ke liye lagbhag 2501 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam rukne ke do raaston me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har jodi ka comparison, base case, aur ek mismatch.

[[visual:string-palindrome-recursive-dry-run]]

### Time complexity kya hai?

`n` lambai ka word zyada se zyada lagbhag `n / 2` calls karta hai, har ek `O(1)`. Saare words par ye `O(total length)` hai, zyada se zyada `2·10^5` letters, to time complexity linear hai.

### Space complexity kya hai?

Ek word ke liye call stack me lagbhag `n / 2` frames tak, to `O(n)`. Do indexes wale loop version ko `O(1)` chahiye.

### Dilchasp observations

- Ye recursion `bool` lautata hai, aur sabse gehre frame ka jawab **bina badle** upar jaata hai. Wapas aate waqt koi frame kuch nahi jodta.
- Function mismatch par jaldi ruk jaata hai. `w[::-1]` wala brute force kabhi nahi rukta.
- Yahi do-index shakal pichhli problem me array ulatne me thi. Wahan har frame apni jodi **swap** karta tha; yahan har frame use **compare** karta hai.

### Aam galtiyan

- Mirror ke liye `s[n - i]` lena: end se ek aage padhta hai.
- Ek jodi milte hi `True` lautana.
- Sirf `i == j` wala base case: even lambai me indexes ek doosre ke paar nikal jaate hain aur range ke bahar chale jaate hain.
- Har baar `s.substr(1, n - 2)` bhejna: sahi hai, par `O(n²)` copying.

### Edge cases jo hamare tests jaanchte hain

Ek letter, do letters, odd aur even palindromes, mismatch sirf bahar ki jodi par, sirf beech ke paas, sirf ek kadam andar, 5000 letters wale words, aur ek letter wale 1000 words.

### Interview follow-ups

- "Case ignore karo aur spaces chhodo, jaise `Never odd or even`." Compare karne se pehle `i` aur `j` ko spaces ke paar le jao, aur small letters compare karo.
- "Kya zyada se zyada ek letter hata kar ise palindrome bana sakte ho?" Pehle mismatch par `s[i]` chhod kar ya `s[j]` chhod kar dekho.

**Reflection naye idea ko purane se jodta hai: strings chapter ka palindrome loop, jisme `i` aur `j` andar chalte hain, isi recursion jaisa check hai; loop indexes ko `while` me badhata hai, recursion unhe agli call me.**
