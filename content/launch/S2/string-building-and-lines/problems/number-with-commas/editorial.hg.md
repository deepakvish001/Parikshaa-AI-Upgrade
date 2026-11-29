## Samasya

**Hume `-10^18` se `10^18` tak ke integers milte hain. Har ek ko right se gine gaye 3 digits ke har group se pehle comma lagakar print karna hai, minus sign aage rakhte hue, ek function `withCommas(x)` ke andar.**

```text
Input        Output
3            1,234,567
1234567      -1,000
-1000        0
0
```

`1234567` me 7 digits hain. Right se teen-teen me kaatne par ye `1 | 234 | 567` hain, to jawab `1,234,567` hai. `-1000` apna minus sign rakhta hai, aur uske digits `1000` ban jaate hain `1,000`. `0` me ek digit hai aur use comma nahi chahiye.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Formatting wali samasya aasan lagti hai, isliye log sawaal chhod dete hain. Par yahan bugs chhote cases me chhupe hain: zero, chhote numbers, aur sign.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **integers** milte hain. Har ek **positive, negative ya zero** ho sakta hai.
- 3 ke groups **right se** gine jaate hain. Sirf **sabse left** wala group 3 se chhota ho sakta hai.
- **Negative** number apna `-` **aage** rakhta hai, aur **minus ke turant baad kabhi comma nahi** hota.
- **1 se 3 digits** wale numbers me **koi comma nahi**.
- Numbers `10^18` tak jaate hain, jiske liye **64-bit** integer chahiye.
- Jawab hum number ke **string form ke digits** se banate hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string withCommas(long long x) {
    string s = to_string(x);
    // set the sign aside, walk the digits,
    // put a comma in the right places
    return r;
}
```

"Sahi jagahon" ka niyam abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek 64-bit number), bahar kya aata hai (digits, shayad ek minus, aur commas wali string), aur ye ki kaam `to_string` se shuru hota hai.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan.**
- Kya zero ho sakta hai? **Haan.** Aur `0` ko `0` likha jaata hai, khaali line nahi.
- Kitna bada? **`-10^18` se `10^18` tak.** `10^18` me 19 digits hain. Ye 32-bit `int` me nahi aata, par `long long` aur Java `long` me aa jaata hai.
- Kya leading zeros ho sakte hain, jaise `007`? **Nahi.** Kya `+` sign ho sakta hai? **Nahi.**

### Output ke baare me sawaal

- Jawab kitna lamba ho sakta hai? `-1,000,000,000,000,000,000` sabse lamba hai: 1 sign, 19 digits, 6 commas, **26 characters**.
- Kitna chhota? **1 character**, ek digit wale numbers jaise `0` ya `7` ke liye.
- Kitne commas? `d` digits wale number ke liye ye `(d - 1) / 3` hai, poore number wale division se. `1` se `3` digits: koi nahi. `4` se `6`: ek. `19`: chhah.

### Style ke baare me sawaal

- Kya ye Indian style hai, `12,34,567`? **Nahi.** Yahan har group 3 ka hai.
- Kya sign ek digit ki tarah ginta hai? **Nahi.** Ye sabse aam galti hai, jaisa hum dekhenge.

> **Note:** "`d` digits ke liye kitne commas?" ek chhota formula hai jo tum kisi bhi example par aankh se check kar sakte ho. Agar `1234567` ke tumhare jawab me ek ya teen commas hain, to kuch gadbad hai, ye dekhne se pehle hi ki wo kahan hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1234567   ->  1,234,567
```

**Kyun ye example?** Ek normal positive number jiski lambai, 7, 3 ka multiple nahi hai. Pehla group chhota hai, `1`, to ye dikhata hai ki ginti right se shuru honi chahiye.

```text
-123456   ->  -123,456
```

**Kyun ye example?** Ek negative number jiske digits ki ginti, 6, 3 ka multiple hai. Agar minus sign ko saatvaan "digit" gina jaaye, to comma uske turant baad aa jaata hai: `-,123,456`.

```text
0         ->  0
```

**Kyun ye example?** Sabse chhota case, aur ek mashhoor tareeke ke liye jaal. Jo loop number 0 se bada hone tak `% 10` se digits leta hai, wo 0 ke liye kabhi chalta hi nahi.

```text
1000000000000000000  ->  1,000,000,000,000,000,000
```

**Kyun ye example?** Sabse badi value. Isme 19 digits aur chhah commas hain, aur ye sirf 64-bit integer ke saath chalta hai.

Haath se chalane ke liye hum `1234567` aur `-1000` lenge. Dono milkar chhota pehla group aur sign dikhate hain.

Kuch observations:

- `1234567` ke digits ko unke index ke saath dekho: `1` index 0 par, `2` index 1 par, aur aise hi `7` index 6 tak. Commas **index 1 se pehle** aur **index 4 se pehle** jaate hain.
- Index 1 se end tak 6 digits hain. Index 4 se end tak 3. To index `i` se pehle comma tab jaata hai jab **`i` se end tak** ke digits ki ginti, `size - i`, **3 ka multiple** ho.
- Index 0 se pehle kabhi comma nahi jaata, chahe `size` 3 ka multiple ho. `123` ko `,123` nahi banna chahiye.
- Sign digit nahi hai. Agar use pehle hata dein, to upar wala niyam sirf digits dekhta hai.

### Brute force

Kai languages ye pehle se kar sakti hain. Python me `format(x, ",")` `1,234,567` deta hai. Java me `String.format("%,d", x)` bhi ye karta hai (aam English settings par).

```python
answer = format(x, ",")
```

Ye sahi hai, aur asli kaam me aksar yahi theek hota hai. Par ye niyam chhupa deta hai, isliye kuch sikhata nahi, aur interviewer tumhe library ke bina likhne ko kahega. Haan, ye ek achha **checker** hai: hamare tests chhote inputs par haath se likhe version ko isse milate hain.

Doosra "brute" idea arithmetic se karna hai: `x % 10` se aakhri digit lo, use aage rakho, 10 se divide karo, aur har teesre digit ke baad comma jodo.

```python
r = ""
count = 0
while x > 0:
    if count > 0 and count % 3 == 0:
        r = "," + r
    r = str(x % 10) + r
    x //= 10
    count += 1
```

Ye bina soche right se ginta hai, jo achha hai. Par edges dekho. `x = 0` ke liye loop kabhi nahi chalta, aur `r` khaali rehta hai: jawab ek khaali line hai. Negative numbers ko pehle `abs` aur baad me sign wapas chahiye. Aur `r = str(...) + r` naya tukda `r` ke **aage** rakhta hai, jo har baar poori string copy karta hai. 19 digits ke liye isse farak nahi padta, par ye aadat chhodne layak hai.

### Optimal

Chalo digits ki **string** par kaam karte hain, jaisa statement kehta hai.

1. `s = to_string(x)`.
2. Agar `s[0]` `-` hai, to sign yaad rakho aur use `s` se hata do.
3. `size = len(s)`. `r` ko sign se shuru karo (`"-"` ya khaali).
4. `i` ko `0` se `size - 1` tak chalao: agar `i > 0` aur `(size - i) % 3 == 0`, to comma jodo. Phir `s[i]` jodo.

```python
def with_commas(x):
    s = str(x)
    sign = ""
    if s[0] == "-":
        sign = "-"
        s = s[1:]
    size = len(s)
    r = sign
    for i in range(size):
        if i > 0 and (size - i) % 3 == 0:
            r += ","
        r += s[i]
    return r
```

Hum digits par **left se** chalte hain, par test `(size - i) % 3 == 0` **right se** ginta hai. Yahi key idea hai: kuch ulta karne ki zaroorat nahi, kyunki lambai pata hai.

Chalo `1234567` par haath se chalate hain, index 0 se shuru karke:

- `s = "1234567"`, koi sign nahi, `size = 7`, `r = ""`.
- `i = 0`: `i > 0` false hai, to comma nahi. `1` jodo. `r = "1"`.
- `i = 1`: `7 - 1 = 6`, 3 ka multiple. Comma jodo, phir `2`. `r = "1,2"`.
- `i = 2`: `5`, nahi. `3` jodo. `i = 3`: `4`, nahi. `4` jodo. `r = "1,234"`.
- `i = 4`: `7 - 4 = 3`, haan. Comma jodo, phir `5`. `r = "1,234,5"`.
- `i = 5`: `2`, nahi. `i = 6`: `1`, nahi. `6` aur `7` jodo. `r = "1,234,567"`.

Do commas, aur `(7 - 1) / 3 = 2`. Check pass hota hai.

Ab `-1000`:

- `s = "-1000"`. Pehla character `-` hai, to `sign = "-"` aur `s = "1000"`, `size = 4`, `r = "-"`.
- `i = 0`: comma nahi. `r = "-1"`.
- `i = 1`: `4 - 1 = 3`, haan. `r = "-1,0"`.
- `i = 2`, `i = 3`: nahi. `r = "-1,000"`.

Aur `0`: `s = "0"`, `size = 1`, loop `i = 0` ke saath ek baar chalta hai, comma nahi, `r = "0"`. Zero ke liye alag case nahi chahiye, kyunki string `"0"` me pehle se ek digit hai.

> **Note:** Pehle string me badalna hi 0 ko aasan banata hai. Number 0 me `% 10` ke dhoondhne layak koi digit nahi, par string `"0"` me theek ek character hai. Jab samasya is baare me ho ki number **dikhta** kaisa hai, to uske text se shuru karo.

#### `size - i` kyun chalta hai

Har digit ko uski **right se jagah** se socho. `1234567` me `7` jagah 1 par hai, `6` jagah 2 par, aur `1` jagah 7 par. Right se left padhte hue comma hamesha jagah 3, jagah 6, jagah 9 aur aage ke theek baad baithta hai. Doosre shabdon me, comma us digit se pehle jaata hai jiski right se jagah 3, 6, 9 aur aage ho, par sabse left wale digit se pehle nahi.

Left se index `i` wale digit se end tak `size - i` digits hain, khud milakar. Ye ginti theek uski right se jagah hai. To `(size - i) % 3 == 0` poochhta hai "kya ye digit jagah 3, 6, 9, ... par hai?", aur `i > 0` kehta hai "par number ka pehla digit nahi". Do chhote checks, aur right-se-left wala niyam left-se-right walk me ho jaata hai, bina ulta kiye aur bina doosri string ke.

#### Teen galat mod

Chalo galtiyan jama karte hain, kyunki har ek asli aadat hai.

- **Groups left se ginna.** Test `i > 0 && i % 3 == 0` har teen **ab tak padhe** digits ke baad comma lagata hai. `1234567` par ye `123,456,7` deta hai. Ye sirf tab sahi hai jab lambai 3 ka multiple ho, isiliye `123456` bug chhupa leta hai. **Seekh: aisi lambai se test karo jo 3 ka multiple na ho, jaise 4 ya 7 digits.**
- **Minus sign ginna.** Agar step 2 chhod dein aur niyam `"-123456"` par chalayein, to `size = 7` aur `i = 1` par test `7 - 1 = 6` dekhta hai: comma `-` aur `1` ke beech chala jaata hai. Jawab `-,123,456` hai. **Seekh: digits ginne se pehle jo digit nahi hai use alag karo.**
- **`% 10` loop aur zero.** Jaisa dekha, `while x > 0` 0 ke liye kabhi nahi chalta, isliye 0 khaali line ki tarah print hota hai. **Seekh: loop ki condition chunte waqt use dimaag me sabse chhote input par chalao.**

Ek aur jaal hai, aur wo logic me nahi hai. `10^18` `int` me nahi aata. Agar numbers `int` me padhoge, to C++ `cin` fail hota hai, aur Java `Integer.parseInt` exception deta hai. C++ me `long long` aur Java me `long` use karo.

#### Saar

1. Number ko string banao, aur `-` alag rakho.
2. Digits par left se chalo. Index `i > 0` se pehle comma jodo jab `size - i` 3 ka multiple ho.
3. Sign aage rakho. C++ me `+=` aur Java me `StringBuilder` se banao, aur saare jawab ek output buffer me jama karo.

Pseudocode ki tarah:

```text
s = to_string(x)
sign = ""; if s[0] == '-': sign = "-", s = s without its first character
r = sign
for i = 0 .. len(s)-1:
    if i > 0 and (len(s) - i) % 3 == 0: append ','
    append s[i]
return r
```

## Code likho

Agar examples aur pseudocode taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya numbers 64-bit integers ki tarah padhe gaye? Haan.
- Kya `size` naapne se pehle minus sign hata diya? Haan.
- Kya comma ka test `i > 0 && (size - i) % 3 == 0` hai, taaki bilkul shuru me kabhi comma na ho? Haan.
- Kya comma `s[i]` se **pehle** judta hai, baad me nahi? Haan.
- Kya `0` se `"0"` milta hai? Haan, loop ek baar chalta hai.
- Kya sab kuch ek output buffer se ek baar print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har comma jaise hi lagta hai, aur har jawab jaise hi print hota hai.

[[visual:number-commas-dry-run]]

### Time complexity kya hai?

Ek number me zyada se zyada 19 digits hain, to ek call zyada se zyada 19 chhote steps aur 6 tak commas karta hai. Ye har number ke liye `O(digits)` hai, aur saare numbers par Time complexity `O(t · digits)` hai, sabse bure test me lagbhag `30000 · 26` characters. Asli kharch padhna aur print karna hai, isiliye hum end me ek baar print karte hain.

### Space complexity kya hai?

Ek jawab ke liye `O(digits)`, aur output buffer sabko rakhta hai: har number ke liye zyada se zyada lagbhag 26 characters.

### Dilchasp observations

- Hum left se chalte hain par `size - i` se right se ginte hain. Lambai pehle se pata ho to aksar ulta karne ki zaroorat khatam ho jaati hai.
- String form se shuru karna 0 aur sign ko aasan banata hai. Arithmetic se shuru karna unhe special cases bana deta hai.
- Commas ki ginti, `(d - 1) / 3`, kisi bhi jawab par muft check hai.
- Pehle group ke baad 3 ki jagah 2 ke saath yahi niyam Indian style deta hai. Try karne layak follow-up.

### Aam galtiyan

- Groups left se ginna: `1234` ban jaata hai `123,4`.
- Minus sign ko digit ginna: `-100` ban jaata hai `-,100`.
- Bilkul shuru me comma, `,123`, `i > 0` bhoolne se.
- `while x > 0` wale digit loop se 0 ke liye kuch print na karna.
- Numbers 32-bit `int` me padhna.
- Har naya tukda `r = piece + r` se jawab ke aage rakhna, jo har baar poori string copy karta hai.

### Hamare tests kaunse edge cases jaanchte hain

Akela `0` aur output ke beech me bhi, `-1`, positive aur negative numbers ke liye 1 se 6 tak har digit count, `1000` aur `-100`, das lakh ke aas-paas ke numbers, 8, 9 aur 18 digits, dono end `10^18` aur `-10^18`, aur ek test me 30000 numbers, sab negative ya sab aisi lambai ke jo 3 ka multiple ho.

### Interview follow-ups

- "Ise Indian style me likho." Aakhri 3 digits ek group banate hain, aur usse pehle ka har group 2 digits ka hota hai: `12,34,567`.
- "Decimal hissa jodo, jaise 1234567.89." Dot par todo, sirf poore hisse me commas lagao, aur phir jodo.
- "Ise ulta karo: 1,234,567 padho aur number do." Commas chhodo, phir `stoll` ya `Long.parseLong` se convert karo.

### Related problems

`digits-to-number` aur `digit-count-and-sum` bhi number aur uske digits ke beech aate-jaate hain; `join-with-commas` items ke beech separator ke saath list banata hai par ends par nahi.

**Reflection naye idea ko purane se jodta hai: comma lagana wahi "items ke beech separator, ends par nahi" wala idea hai jo humne lists jodne me use kiya, aur naya hissa bas items ko `size - i` se right se ginna hai.**
