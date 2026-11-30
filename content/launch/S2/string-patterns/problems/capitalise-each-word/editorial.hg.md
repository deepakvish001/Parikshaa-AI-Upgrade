## Samasya

**Single spaces wali small-letter words ki ek line. Har word ka pehla letter capital banao aur line print karo. `capitaliseWords(line)` likho.**

```text
Input:  happy diwali from the sharma family
Output: Happy Diwali From The Sharma Family
```

Chhe words, to chhe letters badalte hain. Baaki sab, doosre letters aur paanchon spaces, bilkul waise hi rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jo samasya "kuch characters badlo" kehti hai, wo asal me poochhti hai: **kaunsi jagahein badalti hain?** Pehle is sawaal ka jawab shabdon me do, code apne aap aata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek poori line** milti hai, andar spaces ke saath.
- Line **saaf** hai: words ke beech theek ek space, kinaron par koi nahi.
- Hum **sirf har word ka pehla letter** badalte hain, capital me.
- Baaki har character **bina badle** print hota hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string capitaliseWords(const string& line) {
    string s = line;
    // find each first letter and make it a capital
    return s;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki output ki length input jitni hai, to hum **line copy karke kuch boxes wahin badal** sakte hain.

### Line ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. Kam se kam 1 word.
- Extra spaces? **Nahi**. Words ke beech ek space, kinaron par koi nahi.
- Kya word me ek letter ho sakta hai? **Haan**, jaise `i` ya `a`.
- Input me capital letters? **Nahi**, sab small.
- Kitni lambi? **10^5 characters tak.**

> **Note:** Ek letter ko capital banana phir se characters wala chapter hai: C++ me `toupper(c)`, Java me `Character.toUpperCase(c)`, Python me `c.upper()`, ya haath se `c - 'a' + 'A'`.

### Output ke baare me sawaal

- Wahi line, wahi length, har word ke shuru me capital.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
namaste      ->  Namaste
```

**Kyun ye example?** Sabse aasan case: ek word, to sirf index 0 badalta hai. Ye dikhata hai ki pehle word se **pehle koi space nahi**.

```text
shubh vivah  ->  Shubh Vivah
```

**Kyun ye example?** Do words. Doosra capital ikloute space ke theek baad, index 6 par hai.

```text
x y z        ->  X Y Z
```

**Kyun ye example?** Ek-letter words, jahan pehla letter hi aakhri letter hai. Jo hal har word ka galat sira capital karta hai wo bhi ye pass kar leta hai, to akele ye kuch saabit nahi karta.

Haath se hum `i am ok` chalayenge, doosra sample. Isme index 0 par ek-letter word hai aur spaces ke baad do chhote words.

Kuch observations:

- Pehla letter ya to **index 0 par** hai ya **space ke theek baad**. Koi teesri kism nahi.
- Hume har index se sirf **ek kadam peeche** dekhna hai.
- Todne ki zaroorat nahi: line saaf hai, to hum seedhe characters par kaam kar sakte hain.

### Brute force

Line ko words me todo, har naya word uske capital pehle letter aur baaki hisse se banao, phir unhe wapas jodo.

```python
words = line.split()
print(" ".join(w[0].upper() + w[1:] for w in words))
```

Ye sahi hai. Par ye har word ke liye ek nayi chhoti string banata hai aur phir unhe chipkaata hai, jabki hume ek copy ke bas kuch characters badalne hain.

### Optimal

Line ki copy par ek baar chalo. Har index `i` par poochho: kya ye kisi word ka pehla letter hai? Ye tab sach hai jab `i == 0` ya `s[i - 1] == ' '`. Agar haan, `s[i]` ko capital banao.

```python
def capitalise_words(line):
    s = list(line)
    for i in range(len(s)):
        if i == 0 or s[i - 1] == " ":
            s[i] = s[i].upper()
    return "".join(s)
```

Chalo `i am ok` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: index 0, to ye word shuru karta hai. `s[0] = I`.
- `i = 1`: `s[0]` `I` hai, space nahi. `s[1]` space hai aur waisa hi rehta hai.
- `i = 2`: `s[1]` space hai, to `a` word shuru karta hai. `s[2] = A`.
- `i = 3`: `s[2]` letter hai. `m` waisa hi. `i = 4` space hai aur waisa hi rehta hai.
- `i = 5`: `s[4]` space hai, to `s[5] = O`. `i = 6`: `k` waisa hi.
- Jawab `I Am Ok` hai.

> **Note:** Condition `i == 0 || s[i - 1] == ' '` jaan-boojh kar isi kram me likhi hai. Jab `i` 0 hai, pehla hissa pehle hi sach hai, to `s[-1]` kabhi padha nahi jaata. Surakshit check pehle rakho.

Ek galat raasta jo dekhna chahiye: kuch log likhte hain "agar mere **baad** wala character space hai, to main word ki seema par hoon". Ye har space se **pehle** wala letter dhoondhta hai, jo word ka **aakhri** letter hai, to `shubh vivah` `shubH vivaH` ban jaata hai. Ye kismat se `x y z` pass kar leta hai. **Seekh: kam se kam do letters wale words se test karo, warna pehle aur aakhri letter me fark nahi dikhega.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya index 0 ko capital milta hai, jabki usse pehle koi space nahi? Haan, `i == 0` pehle check hota hai.
- Kya hum `s[i - 1]` se peeche dekhte hain, `s[i + 1]` se aage nahi? Haan.
- Kya baaki saare characters waise hi rehte hain? Haan, hum sirf pehle letters chhoote hain.
- Kya hum copy print karte hain, asli line nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har index jo word shuru karta hai, aur uska naya capital.

[[visual:capitalise-dry-run]]

### Time complexity kya hai?

Line par ek pass, har index par ek baar peeche dekhna, to time complexity `O(length of the line)` hai.

### Space complexity kya hai?

`O(length)` us copy ke liye jise hum badalte aur print karte hain. C++ aur C me hum line ko hi badal sakte the.

### Dilchasp observations

- "Word ka pehla letter" **jagah** ke baare me tathya hai, letter ke baare me nahi. Humne use ek kadam peeche dekhkar dhoondha.
- Ye wahi seema wala test hai jo haath se words ginne me tha. Do samasyayein, ek idea.
- Kyunki output ki length input jitni hai, copy ko wahin badalna nayi string banane se aasan hai.

### Aam galtiyan

- Sirf `s[0]` badalna, jisse sirf pehle word ko capital milta hai.
- `s[i - 1]` se bachne ke liye loop `i = 1` se shuru karna, aur pehle word ka capital kho dena.
- `s[i + 1]` dekhna, jo har word ka aakhri letter capital karta hai.
- Sirf ek-letter words se test karna, jahan pehla aur aakhri letter ek hi hai.

### Edge cases jo hamare tests jaanchte hain

Ek word, ek-letter words, barabar words, teen words me poori alphabet, 50,000 ek-letter words, 10^5 letters ka ek word, aur chaar-chaar letters ke 20,000 words.

### Interview follow-ups

- "Input me extra spaces aur beech me capitals ho sakte hain." Tab pehle har letter small karo, aur wahi seema wala test lagao, jo kai spaces ke saath bhi chalta hai.
- "Har word ka baaki hissa small karo, naam ki tarah." Ek `else` jodo jo `tolower` lagaye.

**Reflection naye idea ko purane se jodta hai: har word ka pehla letter dhoondhna words ginne wala word-start test hai, jo yahan ginti badhane ki jagah letter badalne ke kaam aata hai.**
