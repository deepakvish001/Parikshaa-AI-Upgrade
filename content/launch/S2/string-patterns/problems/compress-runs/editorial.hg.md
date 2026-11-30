## Samasya

**Har word me barabar letters ke har run ko letter aur run ki length se badlo, left se right. `compress(s)` likho.**

```text
Input           Output
3               d4f2s1
ddddffs         w1
w               d12
dddddddddddd
```

`ddddffs` me runs `dddd`, `ff` aur `s` hain. Akela `w` length 1 ka run hai, aur use bhi apna `1` milta hai. Baarah `d` se `d12` banta hai: length apne saare digits ke saath likhi jaati hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me poochho ki length 1 ke run ka kya hota hai aur 10 ya zyada ke run ka kya. Dono jawab code badalte hain: ek tay karta hai ki `1` print hoga ya nahi, doosra ki number text kaise banta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, sirf small letters.
- **Run** same letter ka group hai jo **ek doosre ke paas** ho. `hhhyhh` me teen runs hain: `hhh`, `y`, `hh`.
- Har run **letter, phir uski length** ban jaata hai, normal number ki tarah likhi hui.
- Length 1 ka run letter + `1` likha jaata hai, isliye output input se **lamba** ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string compress(const string& s) {
    // for each run: find where it ends, add the letter and the length
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki kaam hai "ek run dhoondho, likho, agle par jao".

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Kam se kam 1 letter.
- Kya ek run bahut lamba ho sakta hai? **Haan**, 10^5 letters tak, to length me 6 digits ho sakte hain.
- Kya ek hi letter do runs bana sakta hai? **Haan**, agar beech me koi doosra letter ho.
- Sirf small letters? **Haan.**

> **Note:** Ginti ek number hai, character nahi. C++ me ise `to_string(len)` se text banao; Java me `StringBuilder.append(int)` ye khud karta hai; Python me `str(len)`.

### Output ke baare me sawaal

- Har word ke liye ek line. `abc` bhi `a1b1c1` banta hai, `abc` se lamba.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
aab          ->  a2b1
```

**Kyun ye example?** Do runs wala sabse aasan case. **Aakhri** run ki length 1 hai, jo us code ko pakadta hai jo aakhri run bhool jaata hai ya `1` chhod deta hai.

```text
aaaaaaaaaa   ->  a10
```

**Kyun ye example?** Theek 10 ka run. Jo code length ko ek character, `'0' + 10`, ki tarah likhta hai wo `a:` print karta hai.

```text
hhhyhh       ->  h3y1h2
```

**Kyun ye example?** Letter `h` do runs banata hai. Hume inhe jodkar `h5` nahi banana: runs **paas-paas** wale letters ke baare me hain.

Haath se hum `hhhyhh` chalayenge.

Kuch observations:

- Run theek wahan khatam hota hai jahan letter **badalta** hai, ya jahan word khatam hota hai.
- Har letter **theek ek** run me hai, to runs bina gap ke poora word dhak lete hain.
- Agar pata ho ki run kahan shuru hota hai, to aage chalkar pata kar sakte hain ki kahan khatam hota hai.

### Brute force

Ek index `k` aur ek counter ke saath chalo. Agar `s[k]` `s[k - 1]` ke barabar hai, ginti badhao. Warna pichhla run band karo aur nayi ginti shuru karo.

```python
r = []
count = 1
for k in range(1, len(s) + 1):
    if k < len(s) and s[k] == s[k - 1]:
        count += 1
    else:
        r.append(s[k - 1] + str(count))
        count = 1
```

Ye sahi hai, par loop dekho: ye `len(s)` tak chalta hai, aakhri letter se ek kadam aage, sirf isliye ki **aakhri run band ho sake**. Zyaadatar log pehle `range(1, len(s))` likhte hain, aur tab aakhri run chupchaap kho jaata hai.

### Optimal

**Ek run ke liye do indices** lo. `i` wahan hai jahan run shuru hota hai. Jab tak `s[j]` `s[i]` ke barabar hai, `j` ko `i` se aage badhao. Jab `j` rukta hai, run `s[i..j-1]` hai, uski length `j - i` hai, aur agla run `j` par shuru hota hai.

```python
def compress(s):
    n = len(s)
    r = ""
    i = 0
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        r += s[i] + str(j - i)
        i = j
    return r
```

Chalo `hhhyhh` (`n = 6`) par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `j` `h`, `h`, `h` par chalta hai aur 3 par rukta hai, jahan `y` hai. Length `3 - 0 = 3`. `r = h3`. `i = 3`.
- `i = 3`: `j` `y` par chalta hai aur 4 par rukta hai. Length 1. `r = h3y1`. `i = 4`.
- `i = 4`: `j` `h`, `h` par chalta hai aur 6 par rukta hai kyunki `j < n` false hai. Length 2. `r = h3y1h2`. `i = 6`.
- `i = 6`, `n` se chhota nahi. Ho gaya: `h3y1h2`.

Aakhri run ko koi extra kadam nahi chahiye tha. Wo isliye khatam hua kyunki `j` `n` tak pahuncha, aur baaki har run ki tarah likha gaya.

> **Note:** Do `while` loops hain, ek doosre ke andar, par ye `O(n^2)` **nahi** hai. `j` sirf aage badhta hai, aur `i` seedha `j` par kudta hai. Har index ko `j` kul milaakar theek ek baar paar karta hai, to kaam `O(n)` hai. Interview me ye bolkar batao.

Ek galat raasta jo dekhna chahiye: C++ me log aksar `r += s[i]; r += '0' + len;` likhte hain. `ddddffs` par ye theek lagta hai aur `d4f2s1` print karta hai. Par baarah `d` ke liye `'0' + 12` character `<` hai, aur output `d<` aata hai. **Seekh: ginti ek number hai jisme utne digits hote hain jitne chahiye. Code par bharosa karne se pehle kam se kam 10 ka ek run test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya andar wala loop `s[j]` padhne se **pehle** `j < n` check karta hai? Haan.
- Kya length `j - i` hai, `j - i + 1` nahi? Haan: `j` pehle alag letter par rukta hai.
- Kya har run ke baad `i = j` karte hain? Haan, warna loop kabhi khatam nahi hoga.
- Kya length `to_string` / `append(int)` / `str` se likhte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har mila hua run, badhta hua jawab, aur har word ka print.

[[visual:compress-dry-run]]

### Time complexity kya hai?

Har index ko `j` ek baar paar karta hai, aur har run kuch characters jodta hai, to time complexity har word ke liye `O(length)` aur kul `O(total length)` hai.

### Space complexity kya hai?

Jawab ke liye `O(length)`, jo word ka do guna tak ho sakta hai (`abab...` se `a1b1a1b1...`).

### Dilchasp observations

- "Ek run ke liye do indices" apne aap me ek pattern hai. Ye sabse lamba run bhi dhoondhta hai, runs ginta hai, ya paas-paas ke dohraaye letters hatata hai.
- Do-index wale version me aakhri run ka koi alag case nahi, aur theek wahin ek-index wala version toot'ta hai.
- Compression hamesha chhota nahi hota. Yahan ye tabhi chhota hai jab runs lambe hon.

### Aam galtiyan

- Length ko ek character ki tarah likhna, jo 10 par toot'ta hai.
- Aakhri run bhool jaana.
- Akele letter ka `1` chhod dena.
- `j < n` check karne se pehle `s[j]` padhna.

### Edge cases jo hamare tests jaanchte hain

Theek 9 aur 10 ke runs, har run length 1 ka, end me lamba run, length 1 ka aakhri run, 99 ka run, 10^5 letters ka ek run (`a100000`), 10^5 letters ke words jo do letters ke beech badalte rehte hain, aur 10,000 ek-letter words.

### Interview follow-ups

- "Compressed roop tabhi print karo jab wo chhota ho, warna word." Aakhir me dono lengths compare karo.
- "`a3b2` ko wapas `aaabb` me failao." Ek letter padho, phir uske baad ke saare digits ek number ki tarah padho.

**Reflection naye idea ko purane se jodta hai: compression wahi purana "run gino" loop hai, ek doosre index ke saath jo shuru ko har run ke end par kudaa deta hai.**
