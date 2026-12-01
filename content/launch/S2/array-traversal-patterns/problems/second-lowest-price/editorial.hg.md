## Samasya

**Hume `n` dukaanon par ek cycle ki keemat milti hai. Hume doosri sabse kam distinct keemat dhoondhni hai, yaani wo sabse kam keemat jo sabse kam wali se strictly zyada ho, ya `NONE` kehna hai agar har dukaan ek hi keemat maangti hai. Ye kaam hum ek walk me do variables ke saath, function `secondLowest(a)` ke andar karte hain.**

```text
Input                                   Output
9                                       280
450 320 999 320 275 610 300 275 280
```

Sabse kam keemat `275` hai, aur do dukaanein ise maangti hain. `275` se strictly upar ki keematein `450`, `320`, `999`, `610`, `300` aur `280` hain. Unme sabse kam `280` hai, isliye jawab `280` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Doosra sabse achha" wali problem me sabse zaroori sawaal ye hai ki dohraye hue value ka matlab kya hai: kya sabse kam keemat wali doosri dukaan "doosri sabse kam" hai? Yahan jawab nahi hai, aur yahi ek jawab poore loop ka roop tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **dukaanon ki ginti**, aur phir `n` **keematein**.
- Hum **values compare karte hain, dukaanein nahi**. Jo keemat kai dukaanon par ho, wo phir bhi ek hi keemat hai.
- Jawab **doosri sabse kam distinct keemat** hai: wo sabse chhoti keemat jo sabse chhoti keemat se **strictly badi** ho.
- Agar aisi keemat nahi hai, to function **`-1`** lautata hai aur harness **`NONE`** print karta hai.
- Problem **ek walk** aur **do variables** maangti hai. Ye lesson wala "ek walk me do cheezein" idea hai, bas ulta: wahan humne doosra sabse bada dhoondha tha, yahan doosra sabse chhota.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long secondLowest(const vector<long long>& a) {
    long long first = ..., second = ...;
    for (int i = 0; i < (int)a.size(); i++) {
        long long x = a[i];
        // update first and second
    }
    // no second lowest price: return -1
    return second;
}
```

Updates abhi nahi pata. Par ye pata hai ki andar kya jaata hai (keematein), bahar kya aata hai (ek keemat ya `-1`), aur poora kaam ye hai ki har kadam ke baad `first` aur `second` sahi rahein.

### Keematon ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 dukaan hoti hai.
- Kitni lambi ho sakti hai? **10^5 dukaanon tak.**
- Keemat kitni badi hai? **1 se 10^9 tak.** Ye `int` me aa jaati hai, par hum ise `long long` / `long` me rakhte hain taaki shuruaati value `LLONG_MAX` ka type bhi wahi ho.
- Kya keemat 0 ya negative ho sakti hai? **Nahi**. Har keemat kam se kam `1` hai. Ise yaad rakho: yahi ek galat solution ko samjhayega.
- Kya keematein dohra sakti hain? **Haan**, kai baar. Yahi samasya ka dil hai.
- Kya keematein sorted hain? **Nahi**. Koi bhi kram ho sakta hai, aur hum sort nahi karenge (sorting aage ka chapter hai).

### Jawab ke baare me sawaal

- Yahan "distinct" ka matlab kya hai? **Alag value.** `3 3 4` me sabse kam `3` hai, aur doosri sabse kam distinct keemat `4` hai, doosra `3` nahi.
- Jawab kab nahi hota? **Jab har keemat ek jaisi ho**, aur isme ek akeli dukaan bhi aati hai.
- Tab hum kya lautate hain? **`-1`.** Asli keemat kam se kam `1` hoti hai, isliye `-1` ko kabhi keemat samajhne ki galti nahi ho sakti. Harness ise shabd `NONE` me badal deta hai.

### Walk ke baare me sawaal

- Kya ek hi walk zaroori hai? **Lakshya yahi hai.** Do walks wala jawab bhi sahi hai, aur use hum brute force ki tarah dekhenge.
- Kitni extra memory? **Do variables.** Koi doosra array nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
450 320 999 320 275 610 300 275 280   ->  280
```

**Kyun ye example?** Isme wo sab hai jo walk ke dauraan ho sakta hai: nayi sabse kam keemat teen baar aati hai, sabse kam keemat ka repeat do baar aata hai (`320`, phir `275`), bahut badi keematein aati hain (`999`, `610`), aur do keematein sabse kam aur doosri sabse kam ke **beech** aati hain (`300`, phir `280`). Agar hamare updates ise sambhal lein, to chaaron cases sambhal lete hain.

```text
42 42 42   ->  NONE
```

**Kyun ye example?** Har keemat ek jaisi hai. Sabse kam keemat `42` hai, aur kuch bhi strictly zyada nahi. Jo loop repeat ko nayi keemat maane, wo yahan `42` jawab deta hai, jo galat hai.

```text
5 6 7 8 9   ->  6
```

**Kyun ye example?** Sabse kam keemat **pehle** aati hai, aur uske baad koi nayi sabse kam keemat kabhi nahi aati. To jawab sirf "beech" wale case se mil sakta hai. Jo loop `second` ko sirf nayi sabse kam keemat aane par badle, wo yahan `NONE` jawab deta hai.

```text
9 8 7 6 5   ->  6
```

**Kyun ye example?** Ulta kram. Har keemat nayi sabse kam hai, aur har baar purani sabse kam neeche doosri jagah par aa jaati hai. Yahan "beech" wala case kabhi nahi chalta, isliye ye example neeche khisakne wale kadam ko akele jaanchta hai.

Haath se chalane ke liye hum pehla example lenge, aur baaki teen se apne edge cases jaanchenge.

Kuch observations:

- Walk ke kisi bhi pal hume sirf **do numbers** chahiye: ab tak ki sabse kam keemat, aur ab tak ki wo sabse kam keemat jo usse strictly upar ho. Baaki jo dekha, wo bhoola ja sakta hai.
- Nayi keemat `x` in do numbers se sirf kuch hi tarah judi ho sakti hai: `first` se neeche, `first` ke barabar, `first` aur `second` ke beech, ya kam se kam `second`.
- Ye lesson wale doosre sabse bade ka aaina hai. Wahan ka har `>` yahan `<` ban jaata hai, aur shuruaati value `LLONG_MIN` `LLONG_MAX` ban jaati hai.

### Brute force

Sabse seedha idea **do walks** leta hai. Walk 1 sabse kam keemat `low` dhoondhta hai. Walk 2 sirf `low` se strictly upar ki keematein dekhta hai, aur unme sabse chhoti rakhta hai. Agar walk 2 ko kuch na mile, to jawab `NONE` hai.

```python
low = a[0]
for x in a:
    if x < low:
        low = x
best = None
for x in a:
    if x > low and (best is None or x < best):
        best = x
print("NONE" if best is None else best)
```

Ye sahi hai, aur interview me ek achha pehla jawab hai kyunki har walk ek seedha kaam karta hai. Walk 1 lesson wala minimum hai. Walk 2 ek filter ke saath minimum hai: test `x > low` sabse kam keemat aur uske saare repeats ko hata deta hai, jo theek wahi hai jo "distinct" maangta hai. Ye tez bhi hai: `O(n)` time, do passes.

Iski kamzori ye hai ki ye array do baar padhta hai. Memory me rakhe array ke liye ye theek hai, par kuch problems numbers ek-ek karke deti hain (kisi website se aati keematon ki dhaara, ya itna bada input jo rakha na ja sake), aur tab doosra walk mumkin nahi. Problem hume do-variable walk ki practice karne ko bhi kehti hai. Chalo use banate hain.

### Optimal

Hum **ek** walk ke dauraan do variables rakhte hain:

- `first`: ab tak dekhi gayi sabse kam keemat;
- `second`: ab tak dekhi gayi wo sabse kam keemat jo `first` se **strictly upar** ho.

Dono `LLONG_MAX` se shuru hote hain (Java me `Long.MAX_VALUE`; hamare Python reference me `sys.maxsize`, jo wahi number hai). Har asli keemat isse chhoti hai, isliye pehli asli keemat hamesha `first` ki jagah le leti hai. Is shuruaati value ko hum `NO_PRICE` kehte hain: "yahan abhi kuch nahi".

Har keemat `x` ke liye teen cases hain:

1. **`x < first`**: nayi sabse kam keemat. Purana `first` phenka nahi jaata: ab wo nayi keemat se strictly upar wali sabse kam keemat hai, isliye wo **neeche** `second` par aa jaata hai. Phir `first = x`.
2. **`x > first` aur `x < second`**: `x` dono ke beech aata hai. Ye sabse kam ko nahi badalta, par behtar second hai. To `second = x`.
3. **Baaki sab**: `x == first` (sabse kam keemat ka repeat, nayi value nahi) ya `x >= second` (maayne rakhne ke liye bahut bada). Kuch nahi badalta.

```python
def second_lowest(a):
    first = NO_PRICE
    second = NO_PRICE
    for i in range(len(a)):
        x = a[i]
        if x < first:
            second = first
            first = x
        elif x > first and x < second:
            second = x
    if second == NO_PRICE:
        return -1
    return second
```

Ant me, agar `second` me abhi bhi `NO_PRICE` hai, to koi keemat kabhi sabse kam se strictly upar nahi thi, isliye hum `-1` lautate hain.

Ye sahi kyun hai? Har kadam ke baad, `first` ab tak dekhi sabse chhoti keemat hai, aur `second` dekhi gayi wo sabse chhoti keemat hai jo `first` se strictly upar ho. Har case ise sach rakhta hai: case 1 me purana `first` ab tak dekhe baaki sab se chhota tha, isliye wahi naya second hai; case 2 me `x` purane `second` ko harata hai aur phir bhi `first` se upar hai; case 3 me repeat ya badi keemat kisi jawab ko nahi badal sakti. Jab walk khatam hota hai, "ab tak dekha" ka matlab "saari keematein" ho jaata hai, isliye `second` hi jawab hai.

Chalo ise `450 320 999 320 275 610 300 275 280` par haath se chalate hain, index 0 se shuru karke. `first` aur `second` dono `NO_PRICE` se shuru hote hain.

- `i = 0`, `x = 450`: `450 < first`. Case 1. `second = NO_PRICE`, `first = 450`.
- `i = 1`, `x = 320`: `320 < 450`. Case 1. `second = 450`, `first = 320`.
- `i = 2`, `x = 999`: `320` se neeche nahi, aur `450` se bhi neeche nahi. Case 3. Koi badlaav nahi.
- `i = 3`, `x = 320`: `first` ke barabar. Case 3. Koi badlaav nahi. Yahi wo repeat hai jo ginna nahi chahiye.
- `i = 4`, `x = 275`: `275 < 320`. Case 1. `second = 320`, `first = 275`.
- `i = 5`, `x = 610`: `275` se upar par `320` se neeche nahi. Case 3. Koi badlaav nahi.
- `i = 6`, `x = 300`: `275` se upar aur `320` se neeche. Case 2. `second = 300`.
- `i = 7`, `x = 275`: `first` ke barabar. Case 3. Koi badlaav nahi.
- `i = 8`, `x = 280`: `275` se upar aur `300` se neeche. Case 2. `second = 280`.

Walk `first = 275` aur `second = 280` par khatam hota hai. `second` `NO_PRICE` nahi hai, isliye hum `280` lautate hain, yaani expected output.

Ab baaki examples jaldi se jaanchte hain.

`42 42 42` ke liye: pehla `42` case 1 hai, to `first = 42` aur `second = NO_PRICE`. Agle do `42` `first` ke barabar hain: case 3. Walk `second = NO_PRICE` par khatam hota hai, isliye hum `-1` lautate hain aur harness `NONE` print karta hai.

`5 6 7 8 9` ke liye: `5` case 1 hai. `6` case 2 hai (`5 < 6 < NO_PRICE`), to `second = 6`. Phir `7`, `8` aur `9` sab kam se kam `6` hain: case 3. Jawab `6` hai.

`9 8 7 6 5` ke liye: har keemat case 1 hai. Walk ke baad `first = 5` aur `second = 6`, kyunki `5` aane par `6` neeche khisak gaya. Jawab `6` hai.

Teen galat raaste hain jo dekhne chahiye, loop ki har line ke liye ek.

**Galat raasta 1: `second` ko 0 se shuru karna.** Lesson ki maximum wali problems me log aadat se 0 se shuru karte hain. Maan lo hum `first = a[0]` aur `second = 0` se shuru karte hain, aur `i = 1` se chalte hain. Ab case 2 poochhta hai `x < second`, yaani `x < 0`, aur koi keemat 0 se neeche nahi hai, kyunki har keemat kam se kam `1` hai. To case 2 kabhi nahi chal sakta. `second` sirf case 1 me badalta hai, jab nayi sabse kam keemat aaye. `5 6 7 8 9` me koi nayi sabse kam keemat kabhi nahi aati, isliye `second` `0` hi rehta hai aur function `0` lautata hai, ek aisi keemat jo kisi dukaan ne maangi hi nahi. **Seekh: shuruaati value har asli value se haarni chahiye. Minimum ke liye iska matlab sabse bada mumkin number hai, 0 nahi.**

**Galat raasta 2: `x <= first` lagana.** Ye bekhatar lagta hai: "agar `x` sabse kam jitna kam hai, to update karo". Par repeat ke liye ye purane `first` ko neeche `second` par le aata hai, aur purana `first` wahi keemat hai. `42 42 42` me doosra `42` `second = 42` set kar deta hai, aur jawab `42` ban jaata hai. Hamare sample par doosra `275` `second = 275` bana deta hai, aur walk jawab `275` par khatam hota hai. **Seekh: repeat nayi value nahi hai. Jab problem distinct kahe, to barabar wala case kuch nahi badalna chahiye.**

**Galat raasta 3: case 2 bhool jaana.** Kuch log sirf case 1 likhte hain: "jab nayi sabse kam keemat aaye, to purani second ban jaati hai". Ye `9 8 7 6 5` sambhal leta hai, par hamare sample par `300` aur `280` chhoot jaate hain, jo nayi sabse kam hue bina `first` aur `second` ke beech aate hain. Walk `second = 320` par khatam hota hai, jo galat jawab hai. `5 6 7 8 9` ke liye ye `second` ko kabhi hilata hi nahi aur `NONE` print karta hai. **Seekh: har wo jagah list karo jahan nayi value tumhare do variables ke hisaab se gir sakti hai, aur pakka karo ki har ek sambhali gayi hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `first` aur `second` dono `NO_PRICE` (`LLONG_MAX`, `Long.MAX_VALUE`) se shuru hote hain? Haan.
- Case 1 me, kya purana `first` `first` badalne se **pehle** `second` me jaata hai? Haan. Agar hum pehle `first = x` likhte, to purani value kho jaati.
- Kya case 1 strict `<` leta hai, taaki repeat case 3 me jaaye? Haan.
- Kya case 2 `x > first` aur `x < second` dono jaanchta hai? Haan. `x > first` sabse kam ke repeats ko bahar rakhta hai, `x < second` sirf sudhaar ko rakhta hai.
- Kya hum `-1` lautate hain jab `second` abhi bhi `NO_PRICE` ho? Haan, aur harness `NONE` print karta hai.
- Kya theek ek walk hai? Haan.

[[code-tabs]]

C aur C++ versions `<climits>` / `<limits.h>` se `LLONG_MAX` lete hain. Java `Long.MAX_VALUE` leta hai, aur JavaScript `Infinity`, jo har number se bada hai. Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: jab bhi `first` ya `second` badalta hai, aur kis case ne use badla.

[[visual:second-lowest-dry-run]]

### Time complexity kya hai?

Loop har keemat ko ek baar dekhta hai aur zyada se zyada teen comparisons karta hai, to time complexity `O(n)` hai. Do walks wala brute force bhi `O(n)` hai, lagbhag dugne padhne ke saath. Pehle keematein sort karna `O(n log n)` lagega, jo dheema hai aur zaroori nahi.

### Space complexity kya hai?

`O(1)` extra: `first`, `second`, `x` aur loop index. Hum array kabhi copy nahi karte.

### Dilchasp observations

- Jawab sirf **values ke set** par nirbhar hai, is par nahi ki har keemat kitni dukaanein maangti hain. `275` keemat wali teesri dukaan jodne se kuch nahi badalta.
- Jawab keematon ke **kram** par nirbhar **nahi** hai. Hamara walk kisi bhi kram ke liye wahi nateeja deta hai, chahe raaste me `first` aur `second` alag-alag raaste lein.
- Case 1 aur case 2 kabhi ek hi `x` ke liye nahi hote, isliye yahan `else if` sahi hai. Iski tulna counting problems se karo, jahan do alag tests ko do alag `if` chahiye.
- `second_lowest` likh lene ke baad, doosra sabse bada wahi code hai jisme har comparison palat diya jaaye aur shuruaat `LLONG_MIN` se ho. Ek se doosra likhna achhi jaanch hai ki tum dono samjhe.
- Sentinel `-1` sirf isliye chalta hai kyunki keematein kam se kam `1` hain. Agar keematein negative ho sakti, to hume ek alag flag ya "koi nahi" kehne ka doosra tareeka chahiye hota.

### Aam galtiyan

- `second` ko `0` se shuru karna, jise minimum wali problem me koi keemat hara nahi sakti.
- `x <= first` lagana, jisse sabse kam keemat ka repeat second ban jaata hai.
- "Beech" wala case bhoolna, jisse wo keematein chhoot jaati hain jo nayi sabse kam nahi hain.
- `second = first` se pehle `first = x` set karna, jisse nayi value dono me copy ho jaati hai.
- `NO_PRICE` jaanche bina `second` print karna, jo `42 42 42` ke liye `9223372036854775807` print karta hai.

### Edge cases jo hamare tests jaanchte hain

Ek dukaan, do dukaanein, har keemat barabar (chhoti aur lambi lists), sabse chhoti aur sabse badi keematein `1` aur `10^9`, sirf neeche jaati keematein, sirf upar jaati keematein, sabse kam keemat pehle aur kai baar dohrayi gayi, `first` aur `second` ke beech aati do keematein, sirf `1` aur `2` ki keematein, aur `100000` tak keematon ki lists.

### Interview follow-ups

- "Teesri sabse kam distinct keemat print karo." Ek teesra variable jodo. Case 1 dono ko neeche khiskata hai (`third = second`, `second = first`), aur ab do "beech" wale cases hain. Kisi bhi `k` ke liye ye uljha ho jaata hai, aur aage ka chapter heap ya sorting use karta hai.
- "Ye bhi print karo ki doosri sabse kam keemat kis dukaan par hai." Value ke saath index bhi rakho, jaise lesson maximum ka index rakhta hai.
- "Ek walk me sabse kam aur sabse zyada distinct keematein aur dono ka doosra dhoondho." Dono jodi variables ek hi loop me chalao; har jodi ke apne teen cases hain.
- "Keematein ek-ek karke kisi website se aati hain." Hamara ek walk wala version waise hi chalta hai, kyunki use kabhi peeche dekhne ki zaroorat nahi.

**Reflection: ek walk me do variables tabhi sahi hain jab nayi value ke girne ka har tareeka sambhala gaya ho, isliye code se pehle cases list karo (neeche, barabar, beech, upar) aur har ek ke liye tay karo ki kya badalta hai.**
