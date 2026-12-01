## Samasya

**Length `n` ke har word `s` ke liye wo sabse chhoti block length `p` print karo jo `n` ko divide kare aur jiske liye `s` apne pehle `p` characters ko baar-baar likhne se bane (har `i` ke liye `s[i] == s[i % p]`). Function `smallestBlock(s)` likho.**

```text
Input     Output
3         2
abab      3
abc       1
zzz
```

`abab` block `ab` hai jo 2 baar likha gaya. `abc` me koi chhota block nahi, to poora word hi block hai, aur jawab `3` hai. `zzz` block `z` hai jo 3 baar likha gaya.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Sabse chhota", "sabse bada" aur "koi bhi" teen alag samasyaein hain. Yahan shabd **sabse chhota** tay karta hai ki hum kis kram me dhoondhenge.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, har line me ek, small letters se bane.
- **Block** word ki shuruaat hai, uske pehle `p` characters.
- Block ko **poori ginti me fit** hona chahiye: `p`, `n` ko divide kare. Length 2 ka block kabhi length 5 ka word nahi bana sakta.
- Baar-baar likhne par block se **theek** wahi word banna chahiye.
- Hume **sabse chhota** `p` chahiye jo chale. Ek hamesha hota hai, kyunki har word ke liye `p = n` chalta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool repeatsWith(const string& s, int p) {
    // is s its first p characters written again and again?
}

int smallestBlock(const string& s) {
    // try block lengths in a good order and return the smallest that works
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (`1` se `n` tak ka ek number), aur ye ki samasya do chhoti samasyaon me bant jaati hai: **ek `p` jaancho**, aur **chuno ki kaunsa `p` jaanchna hai**.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 letter hai.
- Word kitna lamba ho sakta hai? **2000 letters tak.**
- Kaunse characters? **Sirf small letters.**
- Kul input kitna? **Saare words par `n^2` ka jod zyada se zyada `10^7` hai.** Ye batata hai ki har word par lagbhag `n^2` kadam ka kaam theek hai.

> **Note:** "`n^2` ka jod zyada se zyada `10^7`" jaisi limit problem setter ka ishaara hai. Ye kehti hai: har word par `O(n^2)` hal paas ho jaayega. To hume kuch chalaak nahi chahiye. Hume kuch sahi aur saaf chahiye.

### Jawab ke baare me sawaal

- Kya ek se zyada `p` chal sakte hain? **Haan.** `abababab` ke liye lengths `2`, `4` aur `8` sab chalti hain. Hum `2` print karte hain.
- Kya hamesha jawab hota hai? **Haan**: `p = n`.
- Kya jawab hamesha `n` ka divisor hai? **Haan**, niyamon ke hisaab se.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
abab          ->  2
```

**Kyun ye example?** Sabse aasan asli dohraav: 2 ka block 2 baar likha gaya. Ye dikhata hai ki pehle `p = 1` ko fail hona chahiye.

```text
abcabcabcabc  ->  3
```

**Kyun ye example?** Yahan `3`, `6` aur `12` sab chalte hain. Ye jaanchta hai ki hum **sabse chhota** print karte hain, sirf koi bhi chalne wala nahi.

```text
aba           ->  3
```

**Kyun ye example?** Ye `ab` ka dohraav lagta hai, par `ab` ko baar-baar likhne se `ab`, `abab`, `ababab` banta hai, kabhi `aba` nahi. Iski length `3`, `2` ka multiple nahi hai. Ye "`n` ko divide karna chahiye" wala niyam jaanchta hai.

```text
zzz           ->  1
```

**Kyun ye example?** Ek letter dohraaya gaya. Sabse chhota mumkin jawab, bilkul pehli koshish me mila.

Haath se hum `abab` aur `aba` chalayenge. Ek me asli block hai; doosre me aisa block jo bas asli dikhta hai.

Kuch observations:

1. **Jawab `n` ko divide karta hai.** To hume sirf `n` ke divisors dekhne hain. Length `12` ke word ke sirf 6 divisors hain: `1, 2, 3, 4, 6, 12`.
2. **Agar `p` ko chhote se bade ki taraf aazmayein, to jo pehla chale wahi sabse chhota hai.** Hum wahin ruk sakte hain.
3. **`p = n` hamesha chalta hai**, to dhoondh hamesha jawab ke saath khatam hoti hai.
4. **Ek `p` kaise jaanchein?** Agar `s` block ko baar-baar likhne se bana hai, to `s` ka box `i` block ki copy number `i / p` ka hai, uske andar jagah `i % p` par. To box `i` me wahi letter hona chahiye jo box `i % p` me hai. Yahi shart hai **har `i` ke liye `s[i] == s[i % p]`**.

Chalo observation 4 ko `abab` par `p = 2` ke saath dekhein. Box `2` me `a` hai, aur `2 % 2 = 0`, to ye box `0` ke barabar hona chahiye, jo `a` hai. Box `3` me `b` hai, aur `3 % 2 = 1`, to ye box `1` ke barabar hona chahiye, jo `b` hai. Har box milta hai, to `p = 2` chalta hai.

Ek tasveer madad karti hai. Word ko `p` letters ki rows me likho, ek row doosri ke neeche. `abcabcabcabc` aur `p = 3` ke liye:

```text
a b c
a b c
a b c
a b c
```

Word block length `p` ke saath tab dohraata hai jab har **column** me sirf ek hi letter ho, aur aakhri row **poori** ho. Column un boxes ka set hai jinka `i % p` same hai, aur check yahin se aata hai. `p = 2` ke saath `aba` ki rows `ab` aur `a` hain: columns milte hain, par aakhri row poori nahi, aur yahi `n % p` wala niyam hai.

### Brute force

Sabse seedha idea: har us `p` ke liye jo `n` ko divide kare, block ko `n / p` baar likhkar sach me **banao**, aur us nayi string ko `s` se milao.

```python
def smallest_block(s):
    n = len(s)
    for p in range(1, n + 1):
        if n % p == 0:
            built = s[:p] * (n // p)
            if built == s:
                return p
    return n
```

Chalo ise `abab`, `n = 4` par `p = 1` se chalate hain:

- `p = 1`: `4 % 1 = 0`. Block `a` hai, 4 baar bana: `aaaa`. `abab` ke barabar nahi.
- `p = 2`: `4 % 2 = 0`. Block `ab` hai, 2 baar bana: `abab`. Barabar. `2` lautao.

Ye sahi hai. Kitna kaam hai? Har divisor ke liye ye `n` letters ki string banata hai aur `n` letters milata hai. `d(n)` divisors ke saath ye lagbhag `n · d(n)` kadam hain, aur ye har baar `n` letters ki nayi string bhi banata hai.

> **Note:** Is samasya ke complexity ke dabbe ye rahe. `1` se `n` tak **har** `p` aazmana aur har ek ko `O(n)` me jaanchna `O(n^2)` hai, jo limit pehle se allow karti hai. **Sirf divisors** aazmana `O(n · d(n))` hai, aur `d(n)` chhota hai (`n ≤ 2000` ke liye zyada se zyada 40). Tez ideas bhi hain (ek `O(n)` wala aage ke chapter me aata hai), par yahan unki zaroorat nahi.

### Optimal

Brute force pehle se kaafi tez hai; chalo ise **saaf** banayein. Copy banane ke bajaye, hum observation 4 ko seedhe box-dar-box jaanchte hain, aur **pehle** mismatch par ruk jaate hain.

Pehle, ek `p` ka check:

```python
def repeats_with(s, p):
    for i in range(len(s)):
        if s[i] != s[i % p]:
            return False
    return True
```

`i < p` ke liye `i % p` khud `i` hai, to wo boxes hamesha milte hain; asli checks `i = p` se shuru hote hain. Phir bhi hum `0` se loop chalate hain, kyunki ye aasan hai aur lagbhag kuch kharch nahi hota.

Phir dhoondh, chhote se bade ki taraf, sirf divisors par:

```python
def smallest_block(s):
    n = len(s)
    for p in range(1, n + 1):
        if n % p == 0:
            if repeats_with(s, p):
                return p
    return n
```

Aakhri `return n` tak kabhi nahi pahuncha jaata, kyunki `p = n` hamesha paas hota hai: har `i < n` ke liye `i % n` khud `i` hai. Ye isliye hai taaki function ka har raasta ek value lautaye.

Chalo ise `abab`, `n = 4` par haath se chalate hain, `p = 1` se shuru karke:

- `p = 1`: `4 % 1 = 0`, to jaancho. `i = 0`: `s[0] = a`, `s[0 % 1] = s[0] = a`, match. `i = 1`: `s[1] = b`, `s[1 % 1] = s[0] = a`. Mismatch, false lautao. Sirf do letters padhe gaye.
- `p = 2`: `4 % 2 = 0`, to jaancho. `i = 0, 1`: khud se milte hain. `i = 2`: `s[2] = a`, `s[0] = a`, match. `i = 3`: `s[3] = b`, `s[1] = b`, match. True lautao.
- `smallestBlock`, `2` lautata hai.

Ab `aba`, `n = 3`:

- `p = 1`: `i = 1`: `s[1] = b`, `s[0] = a`. Mismatch.
- `p = 2`: `3 % 2 = 1`, `0` nahi. **Chhod do.** Hum ise kabhi jaanchte hi nahi.
- `p = 3`: `3 % 3 = 0`. Har `i < 3` khud se milta hai. `3` lautao.

Chalo doosre sample ka word `abcabcabcabc`, `n = 12`, bhi chalayein, kyunki wahan ek se zyada block chalte hain:

- `p = 1`: `i = 1`: `s[1] = b`, `s[0] = a`. Do letters ke baad mismatch.
- `p = 2`: `12 % 2 = 0`. `i = 2`: `s[2] = c`, `s[0] = a`. Teen letters ke baad mismatch.
- `p = 3`: `12 % 3 = 0`. Boxes `3` se `11` ko boxes `0, 1, 2, 0, 1, 2, ...` se milaya jaata hai, aur sab milte hain. `3` lautao.

Lengths `6` aur `12` bhi paas hoti, par hum unhe kabhi aazmaate hi nahi. `1` se upar jaana aur pehli safalta par rukna hi jawab ko sabse chhota banata hai.

`p = n` hamesha kyun chalta hai? `p = n` ke saath `0` se `n − 1` tak har index `i`, `p` se chhota hai, to `i % p = i`, aur check har box ko khud se milata hai. To loop hamesha jawab ke saath khatam hota hai, zyada se zyada `p = n` par, aur `smallestBlock` ko kabhi alag "jawab nahi" wala case nahi chahiye.

Chalne wale `p` ke multiples bhi kyun chalte hain? Agar `abc` ko 4 baar likhne se word banta hai, to `abcabc` ko 2 baar likhne se bhi wahi word banta hai, kyunki `abcabc` khud `abc` do baar likha hua hai. Check ki bhasha me: agar har `i` ke liye `s[i] == s[i % 3]`, to box `i % 6` me bhi `s[(i % 6) % 3] = s[i % 3]` hai, to `s[i] == s[i % 6]` bhi. Isiliye samasya sabse chhota maangti hai: bade jawab koi nayi jaankari nahi dete.

Ek galat raasta jo dekhne layak hai: agar hum `n % p == 0` wala test hata dein aur har `p` jaanchein to? `aba` par `p = 2` deta hai: `i = 2`, `s[2] = a`, `s[2 % 2] = s[0] = a`. Match! Check paas ho jaata hai, aur hum `2` print karte. **Lekin ye galat jawab hai!** Shart `s[i] == s[i % p]` sirf itna kehti hai ki "word dohraaye block jaisa **shuru hota hai**". Ye nahi kehti ki aakhri copy poori hai. **Seekh: jab check ke do hisse hon, to dono sach hone chahiye. Yahan "poori ginti me fit hota hai" wala hissa bhoolna aasan hai.**

Doosra galat raasta: "chalo `p` ko `n − 1` se `1` tak neeche aazmayein, aur jo pehla chale wo print karein". `aaaa` par ye `p = 1` se pehle `p = 2` dhoondh leta hai. Bade se chhote ki taraf jaane se **sabse bada** block milta hai. **Seekh: jab tum pehli safalta par rukte ho, to dhoondh ka kram tay karta hai ki kaunsa jawab milega.**

Chalo plan ka pseudocode me recap karein:

```text
for p = 1, 2, ..., n:
    if n % p != 0: skip
    if s[i] == s[i % p] for every i from 0 to n - 1:
        return p
return n   (never reached: p = n always works)
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dhoondh `p = 1` se **upar** jaati hai, taaki pehli safalta sabse chhoti ho?
- Kya check se pehle `n % p == 0` wala test hai?
- Kya `repeatsWith` **pehle** mismatch par false lautata hai, aur true sirf loop ke baad?
- Kya `i % p` surakshit hai? Haan: `p`, `1` se shuru hota hai, to hum kabhi `% 0` nahi lete.
- Kya `smallestBlock` har raaste par ek value lautata hai, loop ke baad bhi?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: aazmayi gayi har block length, wo chali ya nahi, aur jawab.

[[visual:repeated-block-dry-run]]

### Time complexity kya hai?

Ek word ke liye hum `1` se `n` tak har `p` aazmate hain, aur `n % p` test `O(1)` hai, to wo loop `O(n)` hai. `d(n)` divisors me se har ek ke liye `repeatsWith` zyada se zyada `n` letters padhta hai. To ek word `O(n + n · d(n)) = O(n · d(n))` leta hai, jo zyada se zyada `O(n^2)` hai. `n^2` ka jod zyada se zyada `10^7` hone se, saare words par Time complexity limit ke kaafi andar hai. Asal me zyadatar galat `p` kuch letters ke baad ruk jaate hain.

### Ek length ke kitne divisors ho sakte hain?

Har word ki keemat `d(n)` par nirbhar hai, yaani `n` ke divisors ki ginti. `1999` jaisi prime length ke liye `d(n) = 2`: sirf `1` aur `n` aazmaaye jaate hain. `1680 = 2^4 · 3 · 5 · 7` jaisi length ke liye `d(n) = 40`, jo `2000` tak ki kisi bhi length ke sabse zyada hain. Tab bhi ek word ke liye `40 · 1680` lagbhag `67,000` letter tulna hai, aur `n^2` ke jod ki limit me aise sirf teen words aate hain. To length `1680` wale tests is hal ke liye sabse mushkil hain, aur phir bhi chhote hain.

### Space complexity kya hai?

`O(1)` extra: kuch indices. Brute force ko apni banayi string ke liye `O(n)` chahiye.

### Dilchasp observations

- **`i % p` kisi bhi jagah ko pehle block me le aata hai.** Yahi trick gol chakkar par lambi chaal, ya dohraata timetable, ko ek period ke andar ke index me badal deti hai.
- **Jawab `n` ka divisor hai, aur dhoondh ko divisors tak kaata ja sakta hai.** Dhoondhne se pehle jawab ki shakal dekhne se zyadatar kaam bach gaya.
- **Dhoondh ka kram jawab ka hissa hai.** Chhote se bade ki taraf sabse chhota deta hai; bade se chhote ki taraf sabse bada.
- Agar `p` chalta hai, to `p` ka har wo multiple bhi chalta hai jo `n` ko divide kare. Isiliye `abcabcabcabc` `3`, `6` aur `12` ke saath paas hota hai.

### Aam galtiyan

- Sirf `p = 1` aur `p = n` jaanchna.
- Aisa `p` aazmana jo `n` ko divide na kare, jisse `aba` ko `ab` ka dohraav maan liya jaata hai.
- Bade se chhote ki taraf dhoondhna aur sabse bada block print karna.
- `s[i]` ko `s[i − p]` se milana par `i = 0` se shuru karna, jo word ki shuruaat se pehle padhta hai. (Agar aise likho to `i = p` se shuru karo.)
- Sirf divisors nahi, saare `p` ke loop ke andar har `p` ke liye nayi string banana: yahan sahi hai, par limits badhne par dheema.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter ke words, ek letter dohraaya gaya, `a` ki lambi run me ek alag letter, aise words jahan kai block lengths chalti hain, aise words jahan non-divisor galti se paas ho jaata, prime lengths, bahut divisors wali lengths (`1680`), `abab` jaise nested blocks jo baar-baar likhe gaye, `2000` letters ke sabse lambe words, aur ek test me 10,000 chhote words.

### Interview follow-ups

- "Kitni alag block lengths chalti hain?" Pehle par rukne ke bajaye paas hone wale divisors `p` gino.
- "Kya ise `O(n)` me kar sakte ho?" Haan, prefix function se ya "`s + s` ke andar `s` dhoondho" wale idea se, jo aage ke chapters sikhate hain.
- "Kya word usi length ke kisi doosre word ka rotation hai?" Ek aur kaam jahan `i % n` (ya `s + s`) madad karta hai.

### Related problems

`reverse-a-word` (word ke indices par chalna), `starts-and-ends-with` (ek tukde ko word ki shuruaat se milana), aur `count-a-char` (word par ek pass).

**Reflection naye idea ko purane se jodta hai: `s[i] == s[i % p]` arrays module wali "`%` se ghoom kar wapas" trick hai, aur har divisor aazmana wahi "har ummeedwar ko kram se aazmao aur pehle chalne wale par ruko" wali dhoondh hai jo humne chhote numbers ke liye ki thi.**
