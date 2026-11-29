## Samasya

**Har word `w` aur tukde `p` ke liye `BOTH` print karo agar `w`, `p` se shuru bhi hota hai aur khatam bhi, `START` ya `END` agar sirf ek sach ho, aur warna `NONE`. `startsWith(w, p)` aur `endsWith(w, p)` likho.**

```text
Input              Output
4                  START
basket bas         END
basket ket         BOTH
magma ma           NONE
car cart
```

`basket`, `bas` se shuru hota hai aur `ket` par khatam. `magma`, `ma` se shuru hota hai aur `ma` par hi khatam bhi. `cart`, `car` se lamba hai, isliye kahin fit nahi ho sakta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Do strings hon to hamesha poochho ki unki lengths kaisi hain. Kya ek doosri se lambi ho sakti hai? Yahan ye jawab code badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **rounds** milte hain. Har round me ek word `w` aur ek tukda `p` hai.
- "Shuru hota hai" ka matlab: `w` ke **pehle `m` characters** theek `p` hain, jahan `m`, `p` ki length hai.
- "Khatam hota hai" ka matlab: `w` ke **aakhri `m` characters** theek `p` hain.
- Hum **chaar me se ek shabd** print karte hain, aur `BOTH`, `START` aur `END` par bhaari hai.
- `p`, **`w` se lamba** ho sakta hai. Yahi is samasya ka jaal hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool startsWith(const string& w, const string& p) {
    // true if the first |p| characters of w are p
}

bool endsWith(const string& w, const string& p) {
    // true if the last |p| characters of w are p
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (true ya false), aur ye ki main program do jawabon ko chaar me se ek shabd me badalta hai.

### Words ke baare me sawaal

- Kya word ya tukda khaali ho sakta hai? **Nahi**. Dono me kam se kam 1 letter hai.
- Kitne lambe ho sakte hain? **Har ek 50 letters tak.**
- Kaunse characters? **Sirf small letters.** To `a` aur `A` kabhi nahi milte.
- Kya `p`, `w` se lamba ho sakta hai? **Haan.** Tab jawab `NONE` hai.
- Kya `p` poora `w` ho sakta hai? **Haan.** Tab wo dono ends par hai: `BOTH`.

> **Note:** "Kya `p` lamba ho sakta hai?" chhoti baat lagti hai. Hai nahi. Java me `m > n` ke saath `w.substring(0, m)` exception deta hai, aur C++ me unsigned sizes ke saath `n − m` ghoom kar bahut bada number ban jaata hai. Ek sawaal tumhe crash se bachata hai.

### Output ke baare me sawaal

- Har round ka ek shabd: `BOTH`, `START`, `END` ya `NONE`, capitals me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
basket bas   ->  START
```

**Kyun ye example?** Sabse aasan case: ek chhota tukda jo sirf aage milta hai.

```text
magma ma     ->  BOTH
```

**Kyun ye example?** Tukda dono ends par hai. Ye jaanchta hai ki hum dono taraf dekhte hain aur `BOTH` aata hai, sirf `START` nahi.

```text
car cart     ->  NONE
```

**Kyun ye example?** Tukda word se lamba hai. Dhyan do ki `car`, `cart` ki shuruaat hai, ulti taraf se, jo laaparwaah check ko dhokha de sakta hai.

Haath se hum `basket bas` chalayenge, aur phir `car cart` par dhyan se sochenge.

Kuch observations:

- `w` ki length `m` wali shuruaat, index `0` se shuru hone wala `m` characters ka substring hai.
- `w` ka length `m` wala end index `n − m` se shuru hota hai. `basket` ke liye `n = 6`; `ket` ke liye `m = 3`; to end index `3` se shuru hota hai, aur `basket[3..5]` hai `ket`.
- Agar `m > n`, to `n − m` negative hai. Aisa koi index nahi. Isliye pehle `m <= n` check karna zaroori hai.

### Brute force

Sabse seedha idea: letter-dar-letter milao.

```python
def starts_with(w, p):
    n, m = len(w), len(p)
    if m > n:
        return False
    for i in range(m):
        if w[i] != p[i]:
            return False
    return True
```

`ends_with` bhi waisa hi hai, bas `w[i]` ki jagah `w[n - m + i]`. Ye sahi hai aur tez bhi. Bas code zyada hai jahan koi index phisal sakta hai.

### Optimal

Lesson ne hume "`w` ka yahan se, itna lamba tukda" ke liye ek auzaar diya tha: **substring**. Aur do strings ko C++ me `==` se aur Java me `equals` se milaya ja sakta hai.

```python
def starts_with(w, p):
    n, m = len(w), len(p)
    if m > n:
        return False
    return w[0:m] == p


def ends_with(w, p):
    n, m = len(w), len(p)
    if m > n:
        return False
    return w[n - m:] == p
```

C++ me calls hain `w.substr(0, m)` aur `w.substr(n - m)` (start, phir **length**). Java me `w.substring(0, m)` aur `w.substring(n - m)` (start, phir **end, shaamil nahi**). Ek number ke saath dono ka matlab hai "yahan se end tak".

Chalo ise `basket bas` par haath se chalate hain, `n = 6`, `m = 3`:

- `startsWith`: `3 > 6`? Nahi. `0` se length `3` ka substring hai `bas`. `bas` ke barabar: **true**.
- `endsWith`: `3 > 6`? Nahi. `6 − 3 = 3` se substring hai `ket`. Kya `bas` ke barabar? **False**.
- Ek true, ek false, aur true wala start hai: `START` print karo.

Ab `car cart`, `n = 3`, `m = 4`: `4 > 3`, to dono functions turant false lautate hain, aur hum `NONE` print karte hain.

Ek galat raasta jo dekhne layak hai: jawab `if start: START elif end: END elif ...` se print karna. `magma ma` par pehla test true hai, to code `START` print kar deta hai aur aage dekhta hi nahi. **Seekh: jab do shartein ek saath true ho sakti hain, to "dono" wala case pehle jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya length check **dono** functions me hai? Sirf `endsWith` me bhoolna aam galti hai.
- C++ me kya hum `n` aur `m` ko `int` rakhte hain? Unsigned sizes par `w.size() − p.size()` kabhi negative nahi hota; ghoom jaata hai.
- Java me kya hum `equals` se milate hain, `==` se nahi?
- Kya `BOTH`, `START` aur `END` se pehle jaancha gaya hai?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: do lengths, do jawab, aur print hua shabd.

[[visual:starts-ends-dry-run]]

### Time complexity kya hai?

Har substring `m` characters copy karta hai aur har compare `m` characters tak padhta hai, isliye ek round `O(m)` hai. Saare rounds par Time complexity `O(tukdon ki total length)` hai.

### Space complexity kya hai?

Ek round ki substring copies ke liye `O(m)`. Letter-dar-letter wale version ko sirf `O(1)` extra chahiye.

### Dilchasp observations

- Length `n` ki string ka `m` lamba end hamesha `n − m` se shuru hota hai. Ye index tum baar-baar use karoge.
- Length check do kaam karta hai: sahi jawab (`NONE`) deta hai aur substring call ko surakshit rakhta hai.
- `BOTH` ke liye teesra function nahi chahiye. Ye bas "start aur end dono true" hai.

### Aam galtiyan

- Length check nahi, to `p` lamba hone par Java `StringIndexOutOfBoundsException` deta hai.
- C++ me `p` lamba ho to `w.size() − p.size()`: unsigned result bahut bada hai aur `substr` `out_of_range` deta hai.
- C++ ke `substr(start, length)` aur Java ke `substring(start, end)` me gadbad.
- Java strings ko `==` se milana.
- `BOTH` se pehle `START` jaanchna.

### Hamare tests kaunse edge cases jaanchte hain

`p` barabar `w`, `p` jo `w` se ek letter ya 49 letters lamba ho, ek letter wale words, aise tukde jo word ke andar hain par kisi end par nahi, aise words jahan tukda khud par chadhta hai (`aaaa aa`), aur 50 letters wale words ke 5,000 rounds.

### Interview follow-ups

- "Kya `p`, `w` me kahin bhi aata hai?" Har start index `i` ko `0` se `n − m` tak aazmao aur wahan length `m` ka substring milao.
- "`p` kitni baar aata hai?" Un matches ko gino. Aage ke chapters ise tez banate hain.

**Reflection naye idea ko purane se jodta hai: string ka end jaanchna bas sahi start index chunna hai, `0` ya `n − m`, aur arrays wala niyam "index karne se pehle size jaancho" yahan bhi lagta hai.**
