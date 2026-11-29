## Samasya

**Gino ki ek word me har lowercase letter kitni baar aata hai, aur har aane wala letter uski ginti ke saath alphabet ke kram me print karo. Ek function `countLetters` ka use karo jo 26 counts lautata hai.**

```text
Input       Output
dussehra    a 1
            d 1
            e 1
            h 1
            r 1
            s 2
            u 1
```

`s` do baar aata hai, baaki har letter ek baar. Lines `a`, `d`, `e`, ... alphabet ke kram me hain, word ke kram me nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Sirf lowercase?" tay karta hai ki kitne boxes chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume sirf lowercase letters ka **ek word** milta hai.
- Hum **har aane wale letter ki ek line** print karte hain: letter, ek space, ginti.
- Lines **alphabet ke kram** me hain. Ye zaroori hai: `a` `d` se pehle, chahe word me `d` pehle aaye.
- Jo letter **nahi aata**, wo **print nahi hota**. Koi `b 0` line nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> countLetters(const string& s) {
    vector<int> cnt(26, 0);
    // fill cnt: box 0 for 'a', ..., box 25 for 'z'
    return cnt;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki poore word ka jawab 26 numbers me aa jaata hai.

### Word ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Usme kam se kam 1 letter hai.
- Kitna lamba ho sakta hai? **10^5 letters tak.** Ek ginti 10^5 tak ho sakti hai, jo `int` me aa jaati hai.
- Kya usme capitals, digits ya spaces ho sakte hain? **Nahi**. Sirf `a` se `z`.
- Kya alphabet ka har letter aa sakta hai? **Haan**. Tab saari 26 lines print hoti hain.

> **Note:** "Sirf lowercase" hi 26 boxes ko surakshit banata hai. Capital `H` ke saath `'H' - 'a'` -25 hai, ek box jo hai hi nahi.

### Output ke baare me sawaal

- 1 se 26 lines ke beech.
- Har line ek **letter** hai, uska code nahi: `a 1`, `97 1` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
aaaa   ->  a 4
```

**Kyun ye example?** Ye sabse aasan case hai: ek letter, ek line. Ye ye bhi dikhata hai ki hum ginti print karte hain, khud letters nahi.

```text
zzza   ->  a 1
           z 3
```

**Kyun ye example?** Word me `z` pehle aata hai par output me aakhir me. Ye us code ko pakadta hai jo letters ko dikhne ke kram me print karta hai.

```text
dussehra   ->  a 1, d 1, e 1, h 1, r 1, s 2, u 1
```

**Kyun ye example?** Isme ek dohraav hai (`s`), alphabet ke dono siron ke letters hain, aur 19 letters jo kabhi nahi aate. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Word kitna bhi lamba ho, sirf **26 letters ho sakte hain**.
- `'a'..'z'` codes 97 se 122 **kram me** hain, to `c - 'a'` 0 se 25 hai: theek ek box number.
- Agar hum boxes par 0 se 25 tak chalein, to **alphabet ka kram muft me** milta hai.

### Brute force

Sabse seedha idea: 26 letters me se har ek ke liye word par chalo aur use gino.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    k = 0
    for c in s:
        if c == letter:
            k += 1
    if k > 0:
        print(letter, k)
```

Ye sahi hai, aur alphabet ke kram me hi print karta hai. Par ye poora word 26 baar padhta hai: 10^5 letters ke liye lagbhag 2.6 million kadam. Yahan ye theek hai, par 128 characters ke saath, ya kai words ke saath, yahi idea dheema ho jaata hai.

### Optimal

Chalo word ko **ek baar** padhte hain. 26 boxes rakho, sab 0. Har letter `c` ka box `c - 'a'` hai, aur hum usme 1 jodte hain.

```python
def count_letters(s):
    cnt = [0] * 26
    for c in s:
        idx = ord(c) - ord("a")
        cnt[idx] += 1
    return cnt
```

Phir print: `i` ko 0 se 25 tak chalao, aur 0 se upar wale har box ke liye letter `'a' + i` aur `cnt[i]` print karo.

Chalo `dussehra` par haath se chalate hain, index 0 se shuru karke:

- `d`: 100 - 97 = 3, to `cnt[3]` 1 ban jaata hai.
- `u`: box 20 1 banta hai. `s`: box 18 1 banta hai. Phir `s`: box 18 2 banta hai.
- `e`: box 4 1 banta hai. `h`: box 7. `r`: box 17. `a`: box 0.
- Print: box 0 (`a 1`), box 3 (`d 1`), box 4 (`e 1`), box 7 (`h 1`), box 17 (`r 1`), box 18 (`s 2`), box 20 (`u 1`). Baaki 19 boxes 0 hain aur kuch print nahi karte.

> **Note:** Ye arrays module wala count array hi hai. Naya hissa bas shift hai: value `c` box `c - 'a'` ban jaati hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `cnt[c]++` likhte hain. C++ aur Java me ye compile ho jaata hai, kyunki `c` ek number hai. Par `'a'` 97 hai, aur array me 26 boxes hain. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai, aur C++ chupchaap array ke bahar likh deta hai. **Seekh: box position `c - 'a'` hai, code `c` nahi. `a` aur `z`, dono siron se test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya saare 26 boxes 0 se shuru hote hain? Haan.
- Kya index `c - 'a'` hai, kabhi `c` nahi? Haan.
- Kya print loop 0 se 25 tak **shaamil** chalta hai (`i < 26`)? Haan, to `z` nahi chhoot-ta.
- Kya hum ginti 0 wale boxes chhod dete hain? Haan.
- Kya hum `(char)('a' + i)` print karte hain, number `'a' + i` nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har letter, uska box, aur box ki nayi ginti.

[[visual:count-letters-dry-run]]

### Time complexity kya hai?

Word par ek pass, har letter `O(1)`, phir print ke liye 26 boxes. Time complexity `O(n + 26)` hai, yaani `O(n)`.

### Space complexity kya hai?

Boxes ke liye `O(26)`, jo `O(1)` hai: ye word ke saath nahi badhta.

### Dilchasp observations

- Array **letter ke hisaab se muft me sorted** hai. Sorting ki zaroorat nahi, kyunki box number hi alphabet ka kram hai.
- Yahi 26 boxes kai sawaalon ka jawab dete hain: sabse zyada aane wala letter, gayab letters, kya do words ek jaise letters use karte hain.
- Kisi bhi character ke liye, sirf lowercase nahi, 128 boxes lo aur code ko hi index banao: `cnt[(int)c]`.

### Aam galtiyan

- `cnt[c - 'a']` ki jagah `cnt[c]`: out of bounds.
- Saare 26 boxes print karna, zeros ke saath.
- Bina cast ke `'a' + i` print karna, jo `a` ki jagah 97 dikhata hai.
- Letters ko pehli baar dikhne ke kram me print karna, alphabet ke kram me nahi.

### Edge cases jo hamare tests jaanchte hain

Akela `a`, akela `z`, ek letter 100,000 baar dohraya, har letter ek baar (ulta bhi), sirf `a` aur `z`, 9 se badi gintiyan, barabar gintiyan, aur sirf 3 alag letters wale lambe words.

### Interview follow-ups

- "Kaunsa letter sabse zyada baar aata hai? Tie par sabse pehla." Boxes par chalo aur strict `>` se best rakho.
- "Kya do words theek ek jaise letters use karte hain?" Dono gino aur 26 boxes milao.

**Reflection naye idea ko purane se jodta hai: `cnt[c - 'a']` wahi count array hai jo tum jaante ho, bas letter ki position index hai.**
