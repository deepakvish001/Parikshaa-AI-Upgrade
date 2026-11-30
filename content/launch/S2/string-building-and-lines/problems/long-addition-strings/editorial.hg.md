## Samasya

**Hume `10^5` digits tak ke do non-negative numbers strings ki tarah milte hain, shayad leading zeros ke saath. Unka jod bina leading zeros wali string ki tarah lautana hai, ek function `addStrings(a, b)` ke andar, right se carry ke saath digit-dar-digit jodkar.**

```text
Input      Output
2          534
478 56     1000
999 1
```

`478 + 56`: right wala column `8 + 6 = 14` deta hai, to hum `4` likhte hain aur `1` carry karte hain. Agla column `7 + 5 + 1 = 13` deta hai, to `3` aur carry `1`. Aakhri `4 + 1 = 5` deta hai. Jod `534` hai. `999 + 1` me har column `10` banata hai, aur aakhri column se nikla carry aage ek naya digit ban jaata hai: `1000`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab numbers text ki tarah aayein, to pehle poochho: unme kitne digits ho sakte hain? Agar jawab "18 se zyada" hai, to koi integer type tumhe nahi bachayega, aur poora plan badal jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume numbers ki `t` **jodiyan** milti hain, har number **digits ki string** ki tarah likha hai.
- Number me **`10^5` digits** tak ho sakte hain. Ye kisi bhi 64-bit integer se bahut aage hai.
- Numbers **kabhi negative nahi** hote, par **zeros se shuru** ho sakte hain, jaise `0099`.
- Hum **jod** print karte hain, **bina leading zeros ke**. Zero jod **`0`** ki tarah print hota hai.
- Tareeka hai **school wali addition**: right se, ek baar me ek column, carry ke saath.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string addStrings(const string& a, const string& b) {
    string r;
    // add column by column from the right, with a carry
    // r gets the digits of the sum, last digit first
    // remove leading zeros, reverse once
    return r;
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do digit strings), bahar kya aata hai (ek digit string), aur teen steps: jodo, saaf karo, reverse karo.

### Numbers ke baare me sawaal

- Kya number `0` ho sakta hai? **Haan.** `000` bhi.
- Kya dono numbers ki lambai alag ho sakti hai? **Haan.** Ek me 1 digit aur doosre me `10^5` ho sakte hain.
- Kya number zeros se shuru ho sakta hai? **Haan.** `0099` ninyanve hai.
- Kya andar signs, spaces ya dots hain? **Nahi.** Sirf digits `0` se `9`.
- Kul kitne digits? Saari jodiyon par **zyada se zyada `4·10^5`**.

### Output ke baare me sawaal

- Jod kitna lamba ho sakta hai? Lambe input se **zyada se zyada ek digit lamba**. `10^n` se chhote do numbers ka jod `2·10^n` se kam hota hai, isliye carry sirf ek naya digit jod sakta hai, aur wo digit `1` hai.
- Kya jod me leading zeros ho sakte hain? Sirf tab jab hum unhe aane dein. `0099 + 0001` ko `100` print karna hai.
- Kya jawab hamesha kam se kam ek digit ka hai? **Haan.** Zero `0` hai, khaali line nahi.

> **Note:** "Zyada se zyada ek digit lamba" ek aisa check hai jo tum kisi bhi example par aankh se kar sakte ho. Agar do 3-digit numbers ke tumhare jod me 5 digits hain, to tumne kuch do baar joda.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
478 + 56     ->  534
```

**Kyun ye example?** Do carries aur alag lambaiyon wala ek normal jod. Aakhri column me `56` ka koi digit nahi bacha, to wo column uske liye `0` leta hai.

```text
999 + 1      ->  1000
```

**Kyun ye example?** Carry har column se guzarta hai aur phir naya digit banata hai. Jo loop digits khatam hone par ruk jaata hai, wo aakhri `1` kho deta hai.

```text
0099 + 1     ->  100
```

**Kyun ye example?** Input ke leading zeros output tak nahi pahunchne chahiye. Agar poori strings jodein, to `0100` milta hai aur use saaf karna padta hai.

```text
000 + 0      ->  0
```

**Kyun ye example?** Zero jod. Safai zeros hataye par **ek rakhe**, warna hum khaali line print karenge.

Haath se chalane ke liye hum `478 56` aur `999 1` lenge, kyunki ye pehla sample hai, aur safai ke waqt baaki do par wapas aayenge.

Kuch observations:

- School me hum **right** se shuru karte hain, kyunki carry **left** ki taraf jaata hai. To hum dono strings par unke aakhri index se 0 tak chalte hain.
- Jab ek number chhota ho, to left wale columns me uska koi digit nahi hota. Wahan hum uske liye `0` lete hain. Ye kaagaz par leading zeros likhne jaisa hi hai.
- Ek column zyada se zyada `9 + 9 + 1 = 19` jodta hai, isliye carry hamesha `0` ya `1` hai, aur ek chhote `int` me aa jaata hai.
- Jod ke digits hume **right se left** milte hain, par print **left se right** karne hain. To ya to har naya digit aage rakho, ya end me jodo aur ek baar reverse karo.

### Brute force

Pehla idea: dono strings ko numbers banao aur jodo.

```python
answer = str(int(a) + int(b))
```

Python me ye sahi hai, kyunki Python integers ki koi size limit nahi, aur `int("0099")` hai `99`, to leading zeros bhi chale jaate hain. Par C++ aur Java ke standard tools me aisa koi type nahi. `long long` lagbhag `9.2·10^18` tak ke numbers rakhta hai, yaani 19 digits. `10^5` digits wala number usse bahut aage hai.

Chalo dekhte hain ki phir bhi koshish karein to kya hota hai. String ko `long long` me digit-dar-digit `v = v * 10 + d` se padh sakte hain. `12345678901234567890` (20 digits) par value aakhri step me limit paar kar jaati hai, aur nateeja **overflow** hai: C++ me ye undefined behaviour hai, aur asal me hume ek galat, aksar negative, number milta hai. Java `Long.parseLong` iski jagah exception deta hai. Dono tarah, program theek unhi inputs par fail hota hai jinke baare me ye samasya hai.

To brute force batata hai ki iski jagah kya karna hai: poora number kabhi mat rakho. Ek baar me **ek column** rakho.

### Optimal

Hum do indices aur ek carry ke saath school wali addition karte hain.

1. `i` `a` ke aakhri digit par, `j` `b` ke aakhri digit par, `carry = 0`, aur `r` khaali.
2. Jab tak `i >= 0` **ya** `j >= 0` **ya** `carry > 0`:
   - `d = carry`, plus digit `a[i]` agar `i >= 0`, plus `b[j]` agar `j >= 0`. `i` aur `j` ko ek step left le jao.
   - Digit `d % 10` ko `r` ke **end** me jodo. `carry = d / 10` rakho.
3. Ab `r` me jod **ulta** hai: jod ka aakhri digit pehle. Jod ke leading zeros `r` ke **end** me hain. Jab tak `r` me ek se zyada digit ho, unhe hatao.
4. `r` ko ek baar reverse karo aur lautao.

```python
def add_strings(a, b):
    i = len(a) - 1
    j = len(b) - 1
    carry = 0
    r = ""
    while i >= 0 or j >= 0 or carry > 0:
        d = carry
        if i >= 0:
            d += ord(a[i]) - ord("0")
            i -= 1
        if j >= 0:
            d += ord(b[j]) - ord("0")
            j -= 1
        r += chr(ord("0") + d % 10)
        carry = d // 10
    end = len(r)
    while end > 1 and r[end - 1] == "0":
        end -= 1
    return r[:end][::-1]
```

Digit wala trick characters chapter se hai: `a[i] - '0'` character `'7'` ko number 7 bana deta hai, aur `'0' + 5` 5 ko wapas character `'5'` bana deta hai.

Chalo `478` aur `56` par haath se chalate hain, right se shuru karke:

- `i = 2`, `j = 1`, `carry = 0`.
- Column 1: `d = 0 + 8 + 6 = 14`. `4` likho, `carry = 1`. `r = "4"`.
- Column 2: `d = 1 + 7 + 5 = 13`. `3` likho, `carry = 1`. `r = "43"`.
- Column 3: `j` ab `-1` hai, to `b` kuch nahi deta. `d = 1 + 4 = 5`. `5` likho, `carry = 0`. `r = "435"`.
- Ab `i = -1`, `j = -1`, `carry = 0`: loop rukta hai.
- `r` ke end me koi zero nahi. Reverse: `534`.

Aur `999` aur `1` par:

- Column 1: `d = 9 + 1 = 10`. `0` likho, carry `1`. `r = "0"`.
- Column 2: `d = 1 + 9 = 10`. `0` likho, carry `1`. `r = "00"`.
- Column 3: `d = 1 + 9 = 10`. `0` likho, carry `1`. `r = "000"`.
- Dono numbers khatam, par `carry = 1`, to loop ek baar aur chalta hai: `d = 1`. `1` likho. `r = "0001"`.
- Aakhri character `1` hai, zero nahi, to kuch nahi katta. Reverse: `1000`.

Ab safai wale examples. `0099 + 1`: columns `0`, `0`, `1`, `0` dete hain, to `r = "0010"`. `r` ka aakhri character `0` hai, jod ka ek leading zero, to use kaatte hain: `r = "001"`. Agla `1` hai, to ruk jaate hain. Reverse: `100`. Aur `000 + 0`: `r = "000"`. Jab tak ek se zyada digit hai, kaatte hain: `"00"`, phir `"0"`, aur ruk jaate hain kyunki sirf ek digit bacha. Reverse: `0`.

> **Note:** "Ek se zyada digit" wala niyam hi zero jod ko zinda rakhta hai. Iske bina `000 + 0` har zero kaat deta hai aur khaali line print karta hai.

#### End me jodkar ek baar reverse kyun?

Hum har naya digit **aage** bhi rakh sakte the: `r = digit + r`. Tab reverse nahi chahiye. Par ye har baar nayi string banata hai, poora `r` copy karke. `10^5` digits ke jod ke liye ye `1 + 2 + ... + 10^5` copied characters hain, lagbhag `5·10^9`. Bahut dheema. End me jodna C++ (`+=`), Java (`StringBuilder.append`) aur Python lists me ek jaldi wala step hai. End ka ek reverse sirf `r` ki lambai jitna kharch karta hai.

Yahi idea safai ko bhi sasta banata hai. Jod ke leading zeros `r` ke **end** me baithe hain, aur aakhri character hatana jaldi hota hai (C++ me `pop_back`, Java me `setLength`). Agar pehle reverse karte, to characters aage se hatane padte, jo sab kuch khiskata hai.

#### Teen galat mod

Chalo galtiyan jama karte hain, kyunki har ek asli aadat hai.

- **Aakhri carry chhodna.** Loop `while (i >= 0 || j >= 0)` digits khatam hone par ruk jaata hai. `999 + 1` par ye `000` banata hai, use `0` tak saaf karta hai, aur `1000` ki jagah `0` print karta hai. **Seekh: jo loop kuch aage le jaata hai, use ye bhi poochhna chahiye ki kya abhi bhi kuch le jaaya ja raha hai.**
- **Leading zeros rakhna.** Agar step 3 chhod dein, to `0099 + 1` `0100` print karta hai aur `000 + 0` `000`. Dono sahi value hain, galat tarah likhi hui, aur judge text compare karta hai. **Seekh: jab output string ho, to uska theek roop bhi jawab ka hissa hai.**
- **`long long` me parse karna.** Ye har chhote test par chalta hai, isliye sahi lagta hai. `12345678901234567890 + 98765432109876543210` par ye overflow hota hai aur kachra print karta hai. **Seekh: type chunne se pehle size limits dekho. `10^5` digits matlab "string".**

#### Saar

1. Right se do indices, 0 se shuru hone wala carry.
2. Jab tak digit **ya** carry bacha ho, loop chalao. Har column: `d`, `d % 10` `r` ke end me likho, carry `d / 10`.
3. `r` ke end se zeros kaato, kam se kam ek digit rakhkar. Ek baar reverse karo.

Pseudocode ki tarah:

```text
i = len(a)-1, j = len(b)-1, carry = 0, r = empty
while i >= 0 or j >= 0 or carry > 0:
    d = carry
    if i >= 0: d += digit a[i]; i -= 1
    if j >= 0: d += digit b[j]; j -= 1
    append (d % 10) to r; carry = d / 10
while len(r) > 1 and last of r == '0': remove last
return reverse(r)
```

## Code likho

Agar examples aur pseudocode taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` aur `j` har string ke **aakhri** index se shuru hote hain? Haan.
- Kya khatam ho chuka number apni string ke bahar padhe bina 0 jodta hai? Haan, `if i >= 0` aur `if j >= 0` checks.
- Kya loop tab bhi chalta hai jab sirf carry bacha ho? Haan, `|| carry > 0`.
- Kya har digit `r` ke **end** me judta hai, kabhi aage nahi? Haan.
- Kya zeros sirf tab kaatte hain jab `r` me **ek se zyada** digit ho? Haan.
- Kya kaatne ke baad **ek baar** reverse karte hain? Haan.
- Kya saare jawab ek output buffer me jama hokar ek baar print hote hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har column apne jod `d` ke saath, `r` me juda digit, aur reverse ke baad jawab.

[[visual:long-addition-dry-run]]

### Time complexity kya hai?

Loop har column ke liye ek baar chalta hai, aur zyada se zyada `max(len(a), len(b)) + 1` columns hain. Har column kuch chhote steps karta hai. Zeros kaatna aur reverse karna dono `r` par ek-ek baar chalte hain. To ek jodi `O(len(a) + len(b))` leti hai, aur saari jodiyon par Time complexity `O(total length)` hai, zyada se zyada `4·10^5` digits.

### Space complexity kya hai?

`r` ke liye `O(max(len(a), len(b)))`, plus saare jawabon wala output buffer.

### Dilchasp observations

- Ye primary school wali addition hai, code me likhi hui. Carry wahi "agle column ke upar 1" hai jo hum chhote number me likhte the.
- Right se chalna aur ulta banana natural hai; end me ek reverse use muft me seedha kar deta hai.
- Carry hamesha 0 ya 1 hai, aur jod zyada se zyada ek digit lamba hai. Aise chhote facts saste checks dete hain.
- Input ke leading zeros ko alag dhyan nahi chahiye: wo apne columns me 0 jodte hain, aur end ka safai step jod ke aage pahunche zeros hata deta hai.
- Wahi loop kisi bhi lambai ke numbers par chalta hai. Limit sirf memory hai, type nahi.

### Aam galtiyan

- Left se shuru karna, jisse carries galat taraf jaate hain.
- Digits khatam hone par loop rokna, aur aakhri carry kho dena.
- 0 lene ki jagah chhoti string ki shuruaat ke aage padhna.
- `- '0'` bhoolna, jisse `'7'` apne character code 55 ki tarah judta hai.
- Har digit `r = digit + r` se aage rakhna, jo har baar poori string copy karta hai.
- Leading zeros na hatana, ya sab hata dena aur zero ke liye khaali line print karna.
- Strings ko `long long` ya `long` me parse karna.

### Hamare tests kaunse edge cases jaanchte hain

`0 + 0`, `5 + 5`, har column se guzarta carry (`99999 + 1`), dono numbers par leading zeros, zero jod jaise `0 + 0000` aur `100000` zeros plus `100000` zeros, 1-digit aur 20-digit number dono kram me, sabse bada `long long` khud me joda hua, `10^4` chhoti jodiyan, `10^5` digits ke numbers, aur 9s ki lambi kataar.

### Interview follow-ups

- "Jodne ki jagah ghatao, jab a ≥ b." Right se wahi walk, carry ki jagah borrow ke saath, aur leading zeros ki wahi safai.
- "Ek digit se guna karo." Right se chalo, `d = digit * k + carry`, aur ab carry 8 tak ho sakta hai.
- "Bade numbers ki poori list jodo." Unhe ek-ek karke jodo, ya saare numbers ke har column ko ek saath karo, bade carry ke saath.

### Related problems

`digits-to-number` digit characters ko ek-ek step me value banata hai; `zigzag-merge` bhi do strings par ek saath chalta hai aur lambe wale ko sambhaalta hai; `number-with-commas` bhi number ka text digit-dar-digit banata hai.

**Reflection naye idea ko purane se jodta hai: bada number bas digits ki string hai, aur do ko jodna wahi column addition hai jo humne bachpan me seekha, do indices, ek carry, aur end me ek reverse ke saath.**
