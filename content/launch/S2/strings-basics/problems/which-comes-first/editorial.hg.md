## Samasya

**Har jodi ke liye wo word print karo jo character codes ke dictionary order me pehle aata hai, ya `EQUAL` agar dono ek hi text hain. Function `firstInOrder(a, b)` likho.**

```text
Input              Output
3                  Zoo
apple Zoo          car
car cart           EQUAL
mango mango
```

`Z` (code 90) `a` (code 97) se chhota hai, isliye `Zoo` pehle aata hai. `car` `cart` ki shuruaat hai, isliye chhota word pehle aata hai. Aakhri jodi ek hi text hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Dictionary order" ka matlab chhapi hui dictionary ka order bhi ho sakta hai aur character codes ka order bhi. Poochho kaunsa, kyunki `Zoo` aur `apple` ki jagah badal jaati hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume words ki `t` **jodiyan** milti hain.
- Har jodi ke liye hum **ek word** print karte hain, jo pehle aata hai, ya text `EQUAL`.
- Order **character codes** se hai: har capital letter (65 se 90) har small letter (97 se 122) se **pehle** aata hai.
- Agar ek word doosre ki **shuruaat** hai, to **chhota** word pehle aata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string firstInOrder(const string& a, const string& b) {
    // return a, b or "EQUAL"
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (unme se ek, ya `"EQUAL"`), aur faisla us pehle index par hota hai jahan wo alag hain.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Kam se kam 1 letter.
- Kitna lamba? **30 letters tak.**
- Kaunse characters? **Capital aur small English letters.**
- Kya words ki length alag ho sakti hai? **Haan.**

### Output ke baare me sawaal

- Har jodi ke liye ek line: jeetne wala word **bilkul waise hi jaise diya gaya**, ya `EQUAL`.
- Kya alag words me tie ho sakta hai? **Nahi**. Do alag texts me hamesha pehla farak hota hai, ya ek chhota hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Kiran Kavya  ->  Kavya
```

**Kyun ye example?** Pehle letters barabar hain, isliye faisla index 1 par jaata hai. Ye kadam-dar-kadam niyam dikhata hai.

```text
apple Zoo    ->  Zoo
```

**Kyun ye example?** Ye chhapi hui dictionary wali aadat todta hai. Codes ke hisaab se `Z` (90) `a` (97) se chhota hai.

```text
car cart     ->  car
```

**Kyun ye example?** Chhote word ke andar koi alag letter hai hi nahi. Ye "pehle khatam" wala niyam jaanchta hai.

Chalo `Kiran` aur `Kavya` ko haath se compare karte hain, index 0 se shuru karke:

- index 0: `K` aur `K`, barabar codes 75 aur 75, aage chalo;
- index 1: `i` (105) aur `a` (97), **alag**. `97 < 105`, isliye `Kavya` pehle aata hai. Ruko.

Aur `car` ke saath `cart`:

- index 0, 1, 2: `c`, `a`, `r` dono me barabar hain;
- index 3: `car` me index 3 hai hi nahi. Wo pehle khatam hua, isliye `car` pehle aata hai.

Kuch observations:

- Sirf **pehla farak** maayne rakhta hai. Uske baad ke letters jawab kabhi nahi badalte: `Kavya` `Kiran` ko hara deta hai jabki `y` alphabet me baad me aata hai.
- Length tabhi maayne rakhti hai jab ek word doosre ki shuruaat ho.
- `EQUAL` ka sirf ek case hai: barabar text.

### Brute force

Haath ka run seedha code ban jaata hai:

```python
def first_in_order(a, b):
    i = 0
    while i < len(a) and i < len(b):
        if ord(a[i]) < ord(b[i]):
            return a
        if ord(a[i]) > ord(b[i]):
            return b
        i += 1
    if len(a) < len(b):
        return a
    if len(b) < len(a):
        return b
    return "EQUAL"
```

Ye sahi hai, aur iski keemat `O(length)` hai. Loop chhoti length par ruk jaata hai, isliye koi index end ke baahar nahi padha jaata.

### Optimal

Har bhasha me ye niyam pehle se bana hai:

- **C++**: `a.compare(b)` negative hai agar `a` pehle aaye, `0` agar barabar, positive agar `b` pehle aaye. `a < b` bhi chalta hai.
- **Java**: `a.compareTo(b)`, wahi teen signs. Strings par `<` compile nahi hota.
- **Python**: `a < b` wahi walk karta hai.
- **C**: `strcmp(a, b)`.

```python
def first_in_order(a, b):
    if a < b:
        return a
    if b < a:
        return b
    return "EQUAL"
```

Ek galat raasta jo dekhna chahiye: bahut log "insaaf ke liye" dono words lowercase karke compare karte hain. Isse chhapi hui dictionary milti hai, jisme `apple` `Zoo` se pehle aata hai. Yahan order codes se hai, isliye ye galat hai, aur ye `Ravi` aur `ravi` ko `EQUAL` bhi bol deta hai. **Seekh: padho ki samasya kaunsa order maangti hai. Codes capitals ko pehle rakhte hain.** Doosri fisalan sign ki hai: `a.compareTo(b) > 0` ka matlab hai `a` `b` ke **baad** aata hai.

> **Note:** Sign yaad rakhne ka aasan tareeka: `a.compareTo(b)` `a - b` jaisa bartaav karta hai. Negative matlab `a` "chhota" hai, isliye wo pehle aata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Negative par `a`, positive par `b`, zero par `"EQUAL"`? Haan.
- Kahin lowercase nahi? Haan.
- Kya word waise hi print karte hain jaise diya, apne capitals ke saath? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har jodi aur jo word wapas aata hai.

[[visual:which-first-dry-run]]

### Time complexity kya hai?

Ek comparison zyada se zyada chhoti length tak chalta hai, to wo `O(length)` hai. Saari jodiyon par Time complexity `O(t · |s|)` hai, jo input ka size hai.

### Space complexity kya hai?

`O(1)` extra.

### Dilchasp observations

- `compare` general auzaar hai: `==` bas "compare ne 0 diya" hai.
- Text ki tarah likhe numbers ka order alag hota hai: `"10"` `"9"` se pehle aata hai, kyunki `'1'` `'9'` se chhota hai. Isi chapter me aage `version-compare` ka idea yahi hai.
- Naamon ki list ko sort karna yahi comparison baar-baar use karta hai.

### Aam galtiyan

- Jab order codes se ho tab dono words lowercase karna.
- Sirf pehla letter dekhna.
- `compareTo` ka sign ulta padhna.
- "Chhota word pehle" wala niyam bhoolna aur `car` aur `cart` par `EQUAL` print karna.

### Edge cases jo hamare tests jaanchte hain

Capital word ke saamne small word, alag indexes par sirf case me alag words, dono kram me ek word doosre ki shuruaat, same pehla letter aur baad me farak, barabar words, aur 30 letters ke sabse lambe words jo sirf end me alag hain.

### Interview follow-ups

- "Case ignore karo, par agar bina case ke do words barabar hon, to capital wala pehle rakho." Pehle lowercased words compare karo, phir tie todne ke liye asli words.
- "`n` words ki list me sabse pehla word dhoondho." Ek chalta hua best rakho aur har naye word ko usse compare karo, wahi idea jo chalta hua maximum.

**Reflection naye idea ko purane se jodta hai: dictionary order index 0 se ek walk hai jo pehle farak par rukta hai, wahi walk jo barabari jaanchne me hota hai, bas aakhir me chhota-ya-bada ka faisla.**
