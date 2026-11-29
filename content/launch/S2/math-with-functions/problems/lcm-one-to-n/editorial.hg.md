## Samasya

**Ek balcony ki string `i` har `i` seconds me blink karti hai, `i = 1, 2, ..., n` ke liye. 0 ke baad wo pehla second print karo jab saari ek saath blink karein: 1, 2, ..., n ka lcm. Ise `gcdOf`, `lcmOf` aur `lcmOneTo` se banao.**

```text
Input          Output
3              1
1              12
4              60
6
```

Ek string ke saath jawab `1` hai. 4 strings ke liye `12` wo pehla number hai jise 1, 2, 3 aur 4 sab divide karte hain. 6 strings ke liye `12` fail hota hai kyunki 5 use divide nahi karta, aur pehla sahi number `60` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai "Jawab kitna bada ho sakta hai?", kyunki wahi data type tay karta hai, aur data type tay karta hai ki code sahi hai ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **balconies** milti hain, aur har ek ka ek number `n` hai.
- String `i` seconds `i`, `2i`, `3i`, ... par blink karti hai. To string `i` second `m` par tabhi blink karti hai jab **`i`, `m` ko divide kare**.
- Saari strings second `m` par ek saath tab blink karti hain jab **1 se `n` tak har `i`, `m` ko divide kare**. Aisa `m` 1, 2, ..., n ka **common multiple** hai.
- Hume 0 ke baad **pehla** aisa second chahiye: **least** common multiple, `lcm(1, 2, ..., n)`.
- Samasya **teen functions** maangti hai: `gcdOf`, `lcmOf` (jo `gcdOf` use kare) aur `lcmOneTo` (jo `lcmOf` use kare).

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long gcdOf(long long a, long long b) {
    // greatest common divisor of a and b
}

long long lcmOf(long long a, long long b) {
    // least common multiple of a and b, using gcdOf
}

long long lcmOneTo(int n) {
    // lcm of 1, 2, ..., n, using lcmOf
}
```

Andar ka code abhi nahi pata. Par ek zanjeer dikh rahi hai: har function apne upar wale function par bana hai.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Ek string har second blink karti hai, isliye jawab 1 hai.
- `n` kitna bada ho sakta hai? **40 tak.**
- Kitni balconies? **40 tak**, aur do balconies ka `n` same ho sakta hai.
- Kya strings ka kram maayne rakhta hai? **Nahi**. "Har `i`, `m` ko divide kare" kisi bhi kram me wahi sawaal hai, isliye hum strings ko jis kram me aasan ho us kram me jod sakte hain: 1, 2, 3, ... theek hai.
- Kya second 0 jawab hai? **Nahi**. Har number 0 ko divide karta hai, isliye 0 par saari strings "ek saath blink" karti hain. Wo shuruaat hai, aur statement agli baar poochhti hai. To jawab sabse chhota **positive** common multiple hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? `n = 40` ke liye **5342931457063200**. Ye lagbhag `5.3 · 10^15` hai.
- Kya ye 32-bit `int` me aata hai? **Nahi**. `int` zyada se zyada `2147483647` rakhta hai, lagbhag `2.1 · 10^9`. Jawab `n = 23` par hi isse aage nikal jaata hai.
- Kya ye 64-bit `long long` / `long` me aata hai? **Haan**, kaafi jagah ke saath: seema lagbhag `9.2 · 10^18` hai.

> **Note:** Chhota input `n ≤ 40` ek bada output chhupata hai. Jab output input se bahut tez badhta hai, to type chunne se pehle hamesha sabse bade jawab ka andaaza lagao.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4   ->  12
```

**Kyun ye example?** Ye itna chhota hai ki haath se jaancha ja sake, aur ye sabse lalchane wale galat idea ko khatam karta hai. Bahut log pehle sochte hain "1 · 2 · 3 · 4 = 24 guna karo". Par 12 pehle hi chal jaata hai: `12 / 1`, `12 / 2`, `12 / 3` aur `12 / 4` sab poore numbers hain.

```text
6   ->  60
```

**Kyun ye example?** Dekho jawab kaise badhta hai: lcm(1..4) = 12, lcm(1..5) = 60, lcm(1..6) = 60. String 6 jodne se **kuch nahi** badalta, kyunki 60 pehle se 2 aur 3 se divide hota hai, isliye 6 se bhi. Har nayi string jawab bada nahi karti.

```text
1   ->  1
```

**Kyun ye example?** Ye sabse chhota case hai. Strings 2 se `n` tak wala loop chalta hi nahi, isliye jawab ki shuruaati value pehle se sahi honi chahiye. Matlab jawab 1 se shuru ho, 0 se nahi.

```text
10  ->  2520
```

**Kyun ye example?** Ye beech ka case hai: 2520 wo sabse chhota number hai jise 1 se 10 tak sab divide karte hain. Ye `10! = 3628800` se bahut chhota hai, jo phir dikhata hai ki product galat idea hai.

Haath se chalane ke liye hum pehla sample (`1`, `4`, `6`) lenge: isme "loop nahi chalta" wala case hai, ek case jisme jawab har baar badhta hai, aur ek case jisme ek kadam kuch nahi jodta.

Kuch observations:

- Jawab 1 se `n` tak har `i` ka multiple hai, isliye wo kam se kam `n` hai.
- `n!` hamesha **ek** common multiple hai, isliye jawab zyada se zyada `n!` hai. Par aam taur par usse bahut chhota.
- Jab naye number `i` ke paas jodne ko kuch naya nahi (jaise 2 aur 3 ke baad 6), to jawab waisa hi rehta hai.

### Brute force

Sabse seedha idea kahani ke saath chalta hai: ghadi dekho. Second `m = 1, 2, 3, ...` jaancho aur us pehle `m` par ruko jise har `i` divide kare.

```python
def lcm_one_to(n):
    m = 1
    while True:
        ok = True
        for i in range(1, n + 1):
            if m % i != 0:
                ok = False
                break
        if ok:
            return m
        m += 1
```

Chalo `n = 4` ke liye haath se chalate hain, `m = 1` se shuru karke:

- `m = 1`: `1 % 2 = 1`, fail.
- `m = 2`: `2 % 3 = 2`, fail. `m = 3`: `3 % 2 = 1`, fail. `m = 4`: `4 % 3 = 1`, fail.
- `m = 5` se `m = 11`: har ek 2, 3 ya 4 par fail hota hai.
- `m = 12`: `12 % 1 = 0`, `12 % 2 = 0`, `12 % 3 = 0`, `12 % 4 = 0`. Sab pass, to hum 12 lautate hain.

Ye sahi hai, aur `n = 4` ke liye jaldi bhi. Par loop lagbhag `answer` baar chalta hai. `n = 40` ke liye matlab lagbhag `5.3 · 10^15` seconds jaanchne hain. 10^9 checks per second par bhi isme lagbhag do mahine lagenge.

Samay kahan jaata hai? Hum har second jaanchte hain, par lagbhag sab bekaar hain. Agar 4 ko jawab divide karna hai, to sirf har chautha second hi kaam kar sakta hai. To ek-ek second chalne ki jagah **kood** kar chalne ka koi tareeka hona chahiye.

### Better

Chalo jawab ek saath dhoondhne ki jagah **ek-ek string karke banate** hain. Maan lo hume pehle se `ans = lcm(1, ..., i − 1)` pata hai. Jab string `i` judti hai, naya jawab `ans` ka multiple hona chahiye (taaki saari purani strings khush rahein) aur `i` ka bhi multiple. Dono ka sabse chhota common multiple hai `lcm(ans, i)`. To:

**`lcm(1, ..., i) = lcm(lcm(1, ..., i − 1), i)`**

Isse ek bada sawaal `n − 1` chhote sawaalon me bant jaata hai, har ek sirf **do** numbers ke baare me.

Bina naye auzaar ke do numbers ka lcm kaise nikaalein? `ans` ke multiples (`ans`, `2 · ans`, `3 · ans`, ...) par chalo jab tak koi `i` se divide na ho. Hum sirf `ans` ke multiples dekhte hain, isliye har padaav par purani strings khush rehti hain. Aur `i · ans` hamesha chalta hai, isliye isme zyada se zyada `i` steps lagte hain.

```python
def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        m = ans
        while m % i != 0:
            m += ans
        ans = m
    return ans
```

Chalo `n = 6` ke liye haath se chalate hain, `ans = 1` se shuru karke:

- String 2: `1` try (nahi), `2` (haan). `ans = 2`.
- String 3: `2`, `4` try (nahi), `6` (haan). `ans = 6`.
- String 4: `6` try (nahi), `12` (haan). `ans = 12`.
- String 5: `12`, `24`, `36`, `48` try (nahi), `60` (haan). `ans = 60`.
- String 6: `60 % 6 = 0` turant. `ans = 60`.

`n ≤ 40` ke liye ye chaal zyada se zyada `2 + 3 + ... + 40`, lagbhag 820 steps leti hai: yahan kaafi tez. Par isme ek kamzori hai. Ek pair ke steps is par nirbhar hain ki `i` kitna bada hai. `10^9` aur `999999999` jaise do bade numbers ke liye isme lagbhag 10^9 steps lagenge. Jo auzaar sirf isliye chalta hai ki hamare numbers chhote hain, wo agle problem me toot jaata hai.

### Optimal

Lesson hume aisa auzaar deta hai jisme ye kamzori kabhi nahi: **`gcd(a, b) × lcm(a, b) = a × b`**, to `lcm = a × b / gcd`. Aur Euclid gcd ko kuch dozen steps me nikaal leta hai, bahut bade numbers ke liye bhi: `gcd(a, b) = gcd(b, a % b)`, aur `gcd(a, 0) = a`.

Formula sahi kyun hai? gcd theek wahi hissa hai jo `a` aur `b` me common hai. `a × b` guna karne se wo common hissa do baar gin liya jaata hai, aur gcd se divide karne par ek extra copy hat jaati hai. `a = 12` aur `b = 8` ke liye: dono me `4` common hai, aur `12 × 8 / 4 = 24`, jo sach me wo sabse chhota number hai jise 12 aur 8 dono divide karte hain.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    return a // gcd_of(a, b) * b


def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        ans = lcm_of(ans, i)
    return ans
```

`lcm_of` ke andar kram dekho: **pehle divide, phir multiply**. `a / gcd` hamesha poora number hai aur `a` se bada kabhi nahi, isliye beech ki value final jawab se kabhi badi nahi hoti.

> **Note:** Kya yahan `a * b / gcd` sach me khatarnak hai? Humne jaancha: `n ≤ 40` ke liye sabse bada product `ans * i` hai `lcm(1..39) · 40`, lagbhag `2.1 · 10^17`, jo abhi bhi 64 bits me aata hai. To product wala kram bhi ye tests pass kar lega. Phir bhi pehle-divide wali aadat rakho: doosre problems me numbers 10^12 ho sakte hain, aur tab product 10^24 se aage nikal jaata hai.

Chalo `n = 6` ke liye haath se chalate hain, `ans = 1` se shuru karke:

- `i = 2`: `gcd(1, 2) = 1`, to `ans = 1 / 1 · 2 = 2`.
- `i = 3`: `gcd(2, 3) = 1`, to `ans = 2 / 1 · 3 = 6`.
- `i = 4`: `gcd(6, 4) = 2`, to `ans = 6 / 2 · 4 = 12`.
- `i = 5`: `gcd(12, 5) = 1`, to `ans = 12 / 1 · 5 = 60`.
- `i = 6`: `gcd(60, 6) = 6`, to `ans = 60 / 6 · 6 = 60`. Kuch naya nahi, jaisa humne socha tha.

Chalo ek `gcdOf` call ke andar bhi dekhte hain, taaki Euclid jaadu na lage. `gcdOf(12, 5)`: `12 % 5 = 2`, to hum `(5, 2)` par jaate hain. `5 % 2 = 1`, to `(2, 1)`. `2 % 1 = 0`, to `(1, 0)`, aur jawab 1 hai. Teen steps. Iski tulna string 5 ke liye better chaal se karo, jisne paanch multiples try kiye. Chhote numbers ke liye dono kareeb hain; bade numbers ke liye Euclid bahut aage nikal jaata hai, kyunki har do steps me numbers kam se kam aadhe ho jaate hain.

Ek galat raasta jo dekhna chahiye: "jawab me `n` tak ka har prime hona chahiye, to primes ko guna karo". `n = 6` ke liye ye `2 · 3 · 5 = 30` deta hai. Par 30, 4 se divide nahi hota. **Sirf primes kaafi nahi: 4 ko do 2 chahiye, 8 ko teen, 9 ko do 3.** Sahi jawab har prime ki wo **sabse badi power** leta hai jo `n` se zyada nahi. `n = 40` ke liye: `32 · 27 · 25 · 7 · 11 · 13 · 17 · 19 · 23 · 29 · 31 · 37 = 5342931457063200`. **Seekh: jab koi formula andaaze se banao, to use 4 ya 8 jaise number par test karo jisme ek prime factor dohraaya gaya ho.** Achhi baat ye hai ki chalta hua lcm ye sab primes ke baare me soche bina khud kar deta hai: `gcdOf` chupchaap wo factors hata deta hai jo pehle se maujood hain.

Chalo jo mila uska recap karte hain:

1. `lcm(1..i) = lcmOf(lcm(1..i − 1), i)`, `ans = 1` se shuru karke.
2. `lcmOf(a, b) = a / gcdOf(a, b) * b`, pehle divide.
3. `ans` ko 64-bit integer me rakho: jawab `n = 23` par `int` se aage nikal jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `ans` 1 se shuru hota hai, taaki `n = 1` par 1 print ho? Haan.
- Kya loop me `n` khud shaamil hai (`i <= n`)? Haan.
- Kya `ans` `long long` (C++) / `long` (Java) hai? Haan, aur `gcdOf` aur `lcmOf` ke parameters bhi.
- Kya hamare functions ke naam `gcdOf` aur `lcmOf` hain, `gcd` aur `lcm` nahi? Haan. C++ me `using namespace std` ke saath, `lcm` naam ka function library ke `std::lcm` se takra sakta hai.
- Kya `gcdOf` `b` ke 0 hone par rukta hai aur `a` lautata hai? Haan.
- Kya har balcony ke liye ek line print hoti hai, input ke kram me? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har judne wali string, `ans` ki nayi value, aur har print hone wala jawab.

[[visual:lcm-one-to-n-dry-run]]

### Time complexity kya hai?

`lcmOneTo(n)` `lcmOf` ko `n − 1` baar bulata hai. Har call Euclid chalati hai, jo `O(log A)` steps leta hai, jahan `A` numbers ka size hai (zyada se zyada kuch dozen steps). To ek balcony `O(n log A)` leti hai aur saari milkar `O(t · n log A)`: lagbhag 40 · 40 · 30 = 48,000 chhote steps, kisi bhi time limit se bahut neeche. Yahi Time complexity hai.

### Space complexity kya hai?

`O(1)` extra: kuch variables. Hum output ka text rakhte hain, jo `O(t)` lines hai.

### Dilchasp observations

- Brute force ne jawab dhoondha; better aur optimal idea use **banate** hain. Kadam-kadam banana aksar dhoondhne se bahut tez hota hai.
- Better aur optimal idea har kadam par same numbers dete hain. Sirf `lcm(ans, i)` nikaalne ka tareeka badla: multiples par chalna banaam Euclid.
- Kai numbers ka `lcm` bas do numbers ka `lcmOf` hai, baar-baar use kiya hua: wahi trick jaise `maxOfTwo` se bana `maxOfThree`.
- Jawab sirf prime powers par badhta hai: 2, 3, 4, 5, 7, 8, 9, 11, 13, 16, ... par. Baaki `n` (jaise 6, 10, 12, 14, 15) par waisa hi rehta hai.
- `n!` ek common multiple hai par factors barbaad karta hai: asli `2520` ke saamne `10! = 3628800`.
- JavaScript me `Number` poore numbers ko `2^53 ≈ 9 · 10^15` tak bilkul sahi rakhta hai. Hamara sabse bada jawab, lagbhag `5.3 · 10^15`, iske theek neeche hai. Ek aur prime (`n = 41`) ise aage dhakel deta.

> **Note:** Formula tab bahut achhe se yaad hota hai jab tum use jaan-boojh kar test karte ho. `lcmOneTo` par bharosa karne se pehle teen values jaancho jo haath se check ho sakti hain: `n = 1` par 1, `n = 4` par 12, `n = 10` par 2520.

### Aam galtiyan

- `1 · 2 · ... · n` guna karna. Ye common multiple hai, par least nahi, isliye `n = 4` se fail hota hai.
- Sirf `n` tak ke primes guna karna. Ye 4, 8 aur 9 jaise prime powers bhool jaata hai.
- Jawab `int` me rakhna. Ye `n = 23` se wrap ho jaata hai, jahan jawab `5354228880` `2^31 − 1` se aage hai.
- `ans` ko 0 se shuru karna. Tab har `lcmOf(0, i)` 0 hai, aur har jawab 0 print hota hai.
- `using namespace std` ke saath apne C++ function ka naam `lcm` ya `gcd` rakhna. Call galat types wala library version chun sakti hai.
- `i` ko sirf `n − 1` tak chalana. Tab string `n` kabhi nahi judti, aur `n = 4` par 12 ki jagah 6 print hota hai. `n = 4` wala sample ise turant pakad leta hai, jo submit se pehle samples chalane ki ek aur wajah hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1` aur `n = 2`; ek test me 1 se 40 tak har `n`; `int` overflow aur naye factor 25 ke aas-paas `n = 22`, `23`, `24` aur `25`; prime powers 7, 8, 9, 16, 27 aur 32; `n = 36`, jo kuch naya nahi jodta; aur ek test me same `n` kai baar.

### Interview follow-ups

- "Agar `n` 10^6 tak hota to?" Jawab me laakhon digits hote, isliye tum use `10^9 + 7` jaise kisi number ke modulo me print karte. Modulo ke saath division achhe se kaam nahi karta, isliye tum har prime ki sabse badi power guna karte.
- "1 se `n` nahi, balki `t` diye gaye numbers ka lcm kaise nikaaloge?" Wahi chalta hua `lcmOf`, `i` ki jagah input numbers ke saath.
- "Aur kai numbers ka gcd?" Chalta hua `gcdOf`, 0 se shuru karke, kyunki `gcd(0, x) = x`.
- "Do buses har `a` aur har `b` minute me nikalti hain. Pehli baar ek saath kab nikalengi?" Ye theek `lcmOf(a, b)` hai, is problem ka do-number wala roop.

**Reflection naye idea ko purane se jodta hai: kai numbers ka lcm do numbers ka dohraaya hua lcm hai, jaise kai numbers ka maximum do numbers ka dohraaya hua maximum hai.**
