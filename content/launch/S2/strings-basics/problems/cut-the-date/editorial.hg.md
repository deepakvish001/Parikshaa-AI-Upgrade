## Samasya

**Har date `DD-MM-YYYY` me aati hai. Use `YYYY/MM/DD` me print karo. Function `reformatDate(s)` likho.**

```text
Input          Output
3              2026/11/29
29-11-2026     2000/01/05
05-01-2000     1999/12/31
31-12-1999
```

Hum har date ko din, mahine aur saal me kaat'te hain, aur unhe doosre kram me phir jodte hain, beech me `/` ke saath.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Fixed format wale text ke liye poochho: kya format hamesha bilkul ek jaisa hai? Agar haan, to har tukda ek pakke index par baitha hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **dates** milti hain, har line me ek.
- Har date ka **fixed roop** `DD-MM-YYYY` hai: hamesha 10 characters.
- Hum **wahi digits** naye kram me print karte hain: saal, mahina, din.
- **Aage ke zeros rehte hain**: `05` `05` hi print hota hai, `5` nahi. Hum tukdon ko kabhi number nahi banate.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string reformatDate(const string& s) {
    // cut day, month and year out of s
    // return year + "/" + month + "/" + day
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (10 characters ki string), bahar kya aata hai (ek aur 10 characters ki string), aur jawab teen substrings ko chipkaakar banta hai.

### Dates ke baare me sawaal

- Kya length hamesha 10 hai? **Haan.**
- Kya `-` hamesha indexes 2 aur 5 par hain? **Haan**, kyunki din aur mahine me hamesha 2 digits hain.
- Kya har date asli hai? **Haan**, `01-01-1900` se `31-12-2099` tak. Hume ise jaanchna nahi hai.
- Kya din aur mahina barabar ho sakte hain? **Haan**, jaise `07-07-2007`.

### Output ke baare me sawaal

- Har date ke liye ek line, theek 10 characters, `-` ki jagah `/` ke saath.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
29-11-2026  ->  2026/11/29
```

**Kyun ye example?** Ek normal date jisme din, mahina aur saal sab alag hain, to hum dekh sakte hain kaunsa tukda kahan gaya.

```text
05-01-2000  ->  2000/01/05
```

**Kyun ye example?** Din aur mahine ke aage zeros hain. Ye jaanchta hai ki hum text copy karein, numbers nahi.

```text
01-02-2003  ->  2003/02/01
```

**Kyun ye example?** Din aur mahina chhote aur paas-paas hain. Agar code inhe ulat de, to jawab `2003/01/02` bhi asli date jaisa dikhta hai, isliye sirf dhyan se jaanchne par hi pakda jaata hai.

Chalo pehli date ke neeche indexes likhte hain, index 0 se shuru karke:

```text
index:  0 1 2 3 4 5 6 7 8 9
char:   2 9 - 1 1 - 2 0 2 6
```

- din: indexes `0` se `1`, 2 characters;
- mahina: indexes `3` se `4`, 2 characters;
- saal: indexes `6` se `9`, 4 characters.

Kuch observations:

- Jagahein kabhi nahi badalti, kyunki format fixed hai. Hume `-` dhoondhne ki zaroorat nahi.
- Har tukda paas-paas ke characters ki ek line hai: ek **substring**.
- Jawab me wahi 8 digits hain, bas naye kram me.

### Brute force

Agar fixed jagahon par bharosa na karein, to date ko chalkar har `-` par naya tukda shuru kar sakte hain:

```python
pieces = [""]
for ch in s:
    if ch == "-":
        pieces.append("")
    else:
        pieces[-1] += ch
day, month, year = pieces
```

Ye sahi hai, aur agar din me 1 digit hota tab bhi chalta. Par yahan ye un jagahon ko dobara dhoondhta hai jo format pehle se bata deta hai.

### Optimal

Teeno tukde seedha kaato. Mushkil hissa sirf substring call ka **doosra number** hai, aur alag bhashaon me iska matlab alag hai:

- **C++ `s.substr(start, length)`**: din `substr(0, 2)`, mahina `substr(3, 2)`, saal `substr(6, 4)`.
- **Java `s.substring(start, end)`**, end **shaamil nahi**: din `substring(0, 2)`, mahina `substring(3, 5)`, saal `substring(6, 10)`.
- **Python `s[start:end]`**, end shaamil nahi, Java jaisa: `s[0:2]`, `s[3:5]`, `s[6:10]`.

```python
def reformat_date(s):
    day = s[0:2]
    month = s[3:5]
    year = s[6:10]
    return year + "/" + month + "/" + day
```

Ek galat raasta jo dekhna chahiye: jisne pehle C++ seekhi, wo Java me "index 3 se 2 characters" ke liye `s.substring(3, 2)` likhta hai. Java ise "index 3 se index 2 tak" padhta hai, start se pehle end, aur `StringIndexOutOfBoundsException` ke saath ruk jaata hai. Ulti fisalan bhi hoti hai: C++ me `s.substr(3, 5)` **5** characters leta hai, `11-20`, aur jawab `2026/11-20/29` ban jaata hai. **Seekh: har substring call se pehle doosre number ko zor se bolo, "length" (C++) ya "end, shaamil nahi" (Java, Python).**

> **Note:** Do chhote checks madad karte hain. Java ke liye `substring(i, j)` ki length `j - i` hai, to `substring(3, 5)` me 2 characters hain. C++ ke liye `substr(i, len)` index `i + len - 1` par khatam hota hai, to `substr(3, 2)` index 4 par khatam hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har tukde ki length sahi hai: 2, 2 aur 4? Haan.
- Kya kram saal, mahina, din hai? Haan.
- Kya separator `/` hai, `-` nahi? Haan.
- Kya tukdon ko text hi rakha, taaki zeros bachein? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har date, uske teen tukde, aur juda hua jawab.

[[visual:cut-date-dry-run]]

### Time complexity kya hai?

Har date zyada se zyada 4 characters ki teen substrings banati hai aur unhe jodti hai, to har date `O(1)` hai, aur kul Time complexity `O(t)` hai.

### Space complexity kya hai?

Har date ke liye `O(1)` extra, plus output ka text.

### Dilchasp observations

- `YYYY/MM/DD` saade text ki tarah bhi sahi sort hota hai, kyunki sabse badi ikaai pehle aati hai aur har tukde ki chaudai fixed hai. Isiliye office yahi maangta hai.
- `05` ko number `5` banane se zero kho jaata. Jab sirf jagah badalni ho to text ko text hi rakho.
- Fixed format "parsing" ko seedhe index ke hisaab me badal deta hai.

### Aam galtiyan

- Java me `substring(3, 2)` (C++ ki length ko end bana dena).
- C++ me `substr(3, 5)` (Java ke end ko length bana dena).
- Python slice ka end shaamil samajhna aur `s[3:4]` likhna.
- Din aur mahina ulat dena.

### Edge cases jo hamare tests jaanchte hain

Sabse pehli aur sabse aakhri allowed dates, 29 February 2000, aisi dates jahan din mahine ke barabar hai, aisi dates jahan wo alag hain taaki ulatna dikhe, har tukde ke andar zeros, aur ek input me 20,000 dates.

### Interview follow-ups

- "Agar din ya mahine me 1 digit ho sakta hai, jaise `5-1-2000`?" Tab jagahein khisak jaati hain; pehle dono `-` dhoondho, ya `-` par split karo.
- "Mahine ka number nahi, naam print karo." 12 naamon ki list rakho aur mahine ke number me se 1 ghata kar index lo.

**Reflection naye idea ko purane se jodta hai: substring indexes ki ek range hai, aur yaad rakhne wali nayi baat bas ye hai ki har bhasha me doosre number ka matlab kya hai.**
