## Samasya

**Har code word ko ulta print karo: uska aakhri character pehle aur pehla character aakhri me. Function `reverseWord(s)` likho, jo ek nayi string lautaye.**

```text
Input          Output
3              iahc
chai           Z
Z              7sub
bus7
```

`chai` ko peeche se padho to `i`, `a`, `h`, `c`. `Z` me ek hi character hai, isliye wo nahi badalta. `bus7` me digit `7` aakhri hai, isliye wo pehle aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Strings ke liye pehle do sawaal hamesha wahi hote hain: kya string khaali ho sakti hai, aur kitni lambi ho sakti hai?

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **code words** milte hain, har line me ek.
- Har word ke liye hum **ek naya word** print karte hain: wahi characters, **ulte kram** me.
- Function jawab **lautata** hai. Wo print nahi karta. Aas-paas ka program print karta hai.
- Har character apna roop rakhta hai. Capital `A` capital `A` hi rehta hai; sirf uski jagah badalti hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string reverseWord(const string& s) {
    // build a new string: last character of s first, first character last
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (usi length ka ek word), aur ye ki word kahan khatam hota hai ye jaanne ke liye length `n` chahiye.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 character hai.
- Word kitna lamba ho sakta hai? **50 characters tak.**
- Kaunse characters aa sakte hain? **Letters aur digits.** Space nahi, isliye `cin >> s` ek poora word padh leta hai.
- Kya word dono taraf se same padha ja sakta hai? **Haan**, jaise `noon`. Tab jawab word ke barabar hota hai.

> **Note:** Jawab ki length hamesha word ki length hoti hai. Isse ek muft jaanch milti hai: agar tumhara output ek character lamba ya chhota hai, to kisi loop ki seema galat hai.

### Output ke baare me sawaal

- Har word ke liye ek line, input ke kram me.
- Line par aur kuch nahi: na space, na quotes.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
chai   ->  iahc
```

**Kyun ye example?** Ye sabse aasan normal case hai: chaar alag letters, isliye har jagah ko follow karna aasan hai.

```text
Z      ->  Z
```

**Kyun ye example?** Length 1 ka word. Yahan pehla aur aakhri index dono 0 hain. Galat seema wala loop aksar theek yahin tootta hai.

```text
bus7   ->  7sub
```

**Kyun ye example?** Isme letters aur ek digit mile hue hain, aur digit peeche se aage aata hai. Ye yaad dilata hai ki yahan digit bas ek character hai: hum `7` ko number nahi maante.

Haath se hum `chai` chalayenge. Ye chhota hai, chaaron characters alag hain, aur har kadam dikhta hai.

Kuch observations:

- Index `0` wala character jawab ke **end** me jaana chahiye, aur index `n − 1` wala character **aage**.
- Aam taur par, word ka box `i` jawab ke box `n − 1 − i` me jaata hai. `chai` ke liye `n = 4`, to box `0` box `3` me, box `1` box `2` me, aur aise hi aage.
- Hume **har** character ek baar dekhna hi padega. Ulta word sab par nirbhar hai.

### Brute force

Bahut log pehle yahi sochte hain: word ko hamesha ki tarah aage se chalo, aur har naye character ko ab tak bane jawab ke **aage** lagao.

```python
def reverse_word(s):
    r = ""
    for ch in s:
        r = ch + r
    return r
```

`chai` par: `r` banta hai `c`, phir `hc`, phir `ahc`, phir `iahc`. Ye sahi hai. Par `ch + r` har baar ek **bilkul nayi string** banata hai aur poori `r` usme copy karta hai. Length `n` ke word ke liye ye lagbhag `n^2 / 2` character copies hain. 50 characters ke saath theek hai; par ye aadat theek nahi.

### Optimal

Aage chalkar aage jodne ke bajaye, **peeche** chalo aur **end** me jodo. String ke end me jodna sasta hai.

Aakhri index `n − 1` hai, aur pehla `0`. To loop hai `for (i = n − 1; i >= 0; i--)`.

```python
def reverse_word(s):
    n = len(s)
    r = ""
    for i in range(n - 1, -1, -1):
        r += s[i]
    return r
```

Chalo ise `chai` par haath se chalate hain, `n = 4`, us pehle index se jahan loop jaata hai:

- `i = 3`: `s[3] = 'i'`. `r = "i"`.
- `i = 2`: `s[2] = 'a'`. `r = "ia"`.
- `i = 1`: `s[1] = 'h'`. `r = "iah"`.
- `i = 0`: `s[0] = 'c'`. `r = "iahc"`.
- `i = -1`: shart `i >= 0` false hai, loop ruk jaata hai. Hum `iahc` lautate hain.

> **Note:** Java me `String` badal nahi sakti. Loop me `r = r + c` har round nayi String banata hai. `StringBuilder` lo: `r.append(s.charAt(i))`, aur end me `r.toString()`.

Ek galat raasta jo dekhne layak hai: "in place ulta karne ke liye har `i` ke liye box `i` ko box `n − 1 − i` se swap karo". `chai` par pehle do swap `iahc` dete hain. Phir `i = 2` box `2` aur `1` ko wapas swap karta hai, aur `i = 3` box `3` aur `0` ko wapas: word phir se `chai` ho jaata hai. **Seekh: jab pairs swap karo, to beech me ruko (`i < n − 1 − i`). Har pair theek ek baar swap hona chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `n − 1` se shuru hota hai, `n` se nahi? `s[n]` end ke baahar hai.
- Kya wo `i = 0` ke baad rukta hai? Shart `i >= 0` hai, `i > 0` nahi, warna pehla character chhoot jaata hai.
- C++ me kya hum `n` ko `int` rakhte hain? `s.size()` unsigned hai, aur unsigned `i` ke liye `i >= 0` hamesha true hai, to loop kabhi khatam nahi hoga.
- Kya function har raaste par nayi string lautata hai? Haan, loop ke baad ek `return`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har index, juda hua har character, aur print hua har word.

[[visual:reverse-word-dry-run]]

### Time complexity kya hai?

Word ka har character ek baar padha aur ek baar joda jaata hai, isliye ek word `O(n)` leta hai. Saare words milkar `O(total length)` lete hain, yaani Time complexity input ke size me linear hai.

### Space complexity kya hai?

Ek word ki nayi string ke liye `O(n)`. Hum output text bhi rakhte hain, jo input jitna hi lamba hai.

### Dilchasp observations

- Box `i` box `n − 1 − i` me jaata hai. Dono indices ka jod hamesha `n − 1` hota hai. Isi ek baat se loop bhi milta hai aur in-place swap bhi.
- Jo word dono taraf se same padha jaaye, wo theek wahi word hai jo apne ulte ke barabar ho. Palindrome check aise hi likha ja sakta hai.
- End me jodna sasta hai; aage jodna sab kuch copy karta hai. Loop ki disha aisi chuno ki hamesha end me jodo.

### Aam galtiyan

- `i = n` se shuru karna ya `i <= n` tak chalana. Java `StringIndexOutOfBoundsException` deta hai; C++ aisa box padhta hai jo word ka hissa nahi.
- `i > 0` par rukna, jisse pehla character chhoot jaata hai.
- Sirf pehle aadhe ke bajaye har `i` ke liye swap karna, jisse wahi word wapas milta hai.
- C++ me unsigned `i` ke saath `i >= 0`: loop kabhi nahi rukta.

### Hamare tests kaunse edge cases jaanchte hain

Length 1 ke words, length 2 ke words, 50 characters ke sabse lambe words, dono taraf se same padhe jaane wale words, sirf digits wale words, ek hi letter ke capital aur small roop, aur ek test me 10,000 words.

### Interview follow-ups

- "String ko in place ulta karo, bina nayi string ke." Jab tak `i < n − 1 − i`, `s[i]` aur `s[n − 1 − i]` swap karo. Java me ye `s.toCharArray()` se mile `char[]` me karo.
- "Kya word palindrome hai?" Pehle aadhe ke liye `s[i]` ko `s[n − 1 − i]` se milao; pehle farq par ruk jao.

**Reflection naye idea ko purane se jodta hai: word ulta karna wahi peeche chalne wala loop hai jisse humne array ulta kiya tha, kyunki string characters ki ek row hai.**
