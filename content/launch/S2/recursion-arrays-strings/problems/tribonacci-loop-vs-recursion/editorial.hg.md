## Samasya

**Har `n` ke liye Tribonacci number `T(n)` modulo `1000000007` print karo, jahan `T(0) = 0`, `T(1) = T(2) = 1` aur har agli value apne pehle ki teen values ka jod hai.**

```text
Input    Output
3        0
0        1
2        13
6
```

Values `0, 1, 1, 2, 4, 7, 13` chalti hain, to `T(6) = 13`. `T(0) = 0` aur `T(2) = 1` seedhe diye gaye hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me `T(n) = T(n - 1) + T(n - 2) + T(n - 3)` jaisa niyam lagbhag kehta hai ki use recursion ki tarah type kar do. Aisa karne se pehle poochho: "`n` kitna bada hai?" Yahan jawab, `10^5`, us recursion ko bahar kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har line me ek `n`.
- Pehli teen values **di gayi** hain: `T(0) = 0`, `T(1) = 1`, `T(2) = 1`. Dhyaan do ki `T(2)` 1 hai, 2 nahi. Ye zaroori hai.
- Har baad wali value **apne pehle ki teen values ka jod** hai.
- Hum value **modulo `1000000007`** print karte hain, yaani remainder.
- `n` **`10^5`** ho sakta hai, aur saare `n` ka jod `10^6` ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long tribMod(int n) {
    // n < 3: the given values 0, 1, 1
    // otherwise: build T(3), T(4), ..., T(n) from the three before
}
```

Abhi ye nahi pata ki values tezi se kaise banayein, par input, output aur har value kis par depend karti hai, ye pata hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** Jawab 0 hai.
- Kya `n` 1 ya 2 ho sakta hai? **Haan.** Dono ke liye jawab 1 hai.
- `n` kitna bada ho sakta hai? **100000.**
- Kul kitna kaam? `n` ka jod zyada se zyada **`10^6`** hai, to kul lagbhag ek million kadam chal sakte hain, par usse zyada nahi.

### Numbers ke baare me sawaal

- Kya `T(100000)` 64 bits me aata hai? **Nahi.** Isme hazaaron digits hain. `T(74)` bhi nahi aata.
- Kya teen remainders ka jod aata hai? Har ek `1000000007` se chhota hai, to jod lagbhag `3 · 10^9` se chhota hai. Ye 32-bit `int` me nahi aata, par **64-bit** me aaraam se aata hai.
- Kya beech me `%` lena surakshit hai? **Haan.** Jod ka remainder sirf uske hisson ke remainders par depend karta hai.

### Time ke baare me sawaal

- `n = 40` ke liye seedhi recursion kitni calls karti hai? Hum ginenge: lagbhag **25 billion**.
- Loop ko kitne kadam chahiye? **Lagbhag `n`.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0   ->  0
```

**Kyun ye example?** Pehli di gayi value. Jo code apni table galat shuru karta hai, ya sirf `n ≥ 1` sambhaalta hai, wo yahan 1 print kar sakta hai.

```text
6   ->  13
```

**Kyun ye example?** Haath se banane layak chhota: `2 = 1 + 1 + 0`, `4 = 2 + 1 + 1`, `7 = 4 + 2 + 1`, `13 = 7 + 4 + 2`.

```text
37  ->  82876089
```

**Kyun ye example?** `T(37) = 2082876103`, modulus se upar pehli value, to yahan se `%` maayne rakhne lagta hai. Ye `2^31` se bhi upar hai, to 32-bit `int` overflow hota.

```text
74  ->  804689384
```

**Kyun ye example?** `T(73)` abhi bhi signed 64-bit integer me aata hai aur `T(74)` nahi. Jo code sirf aakhir me `%` leta hai wo yahan se galat hai.

Haath se chalane ke liye hum `n = 6` lenge.

Kuch observations:

- Har value ko sirf **apne theek pehle ki teen values** chahiye. Usse purani koi value phir kabhi use nahi hoti.
- Niyam ek recursion hai, to seedhi recursion sahi jawab deti hai. Sawaal sirf itna hai ki kitni tezi se.
- `n` `10^5` tak hone par, har value ke liye ek kadam se bahut dheemi koi bhi cheez bahut dheemi hai.

### Brute force

Definition, seedhe type ki hui:

```python
def trib(n):
    if n == 0:
        return 0
    if n <= 2:
        return 1
    return (trib(n - 1) + trib(n - 2) + trib(n - 3)) % MOD
```

Ye sahi hai: base cases teen di gayi values hain, aur **leap of faith** kehta hai ki agar teen chhoti calls sahi hain, to unka jod sahi hai. Chalo dekhte hain ye kitni calls karta hai. `trib(5)` se shuru karo:

```text
trib(5)
  trib(4)
    trib(3)
      trib(2) trib(1) trib(0)
    trib(2)
    trib(1)
  trib(3)
    trib(2) trib(1) trib(0)
  trib(2)
```

`n = 5` ke liye ye 13 calls hain. `trib(3)` **do baar** nikalta hai, aur `trib(2)` chaar baar. Har call teen aur kholti hai, aur wahi chhote sawaal baar-baar poochhe jaate hain.

Chalo calls `C(n)` theek-theek ginte hain. `C(0) = C(1) = C(2) = 1`, aur `C(n) = 1 + C(n - 1) + C(n - 2) + C(n - 3)`:

```text
n     calls
10    289
20    128287
30    56843233
40    25186812517
```

Har kadam ginti ko lagbhag **1.84** se guna karta hai, to time complexity lagbhag `O(1.84^n)` hai. Python me `n = 30` pehle hi ek-do second leta hai, `n = 40` das minute se zyada lega, aur `n = 100000` kabhi khatam nahi hoga. **Gehraai** sirf `n` hai (sabse baayein raasta `trib(n), trib(n - 1), ..., trib(2)`), par yahan wo bhi ek masla hai: `10^5` frames Java aur JavaScript me stack overflow kar denge.

1.84 kahan se aata hai? Ginti lagbhag values jaisa hi niyam maanti hai: `C(n)` lagbhag `C(n - 1) + C(n - 2) + C(n - 3)` hai. Agar har ginti pichhli ki koi number `x` guna ho, to `x^3 = x^2 + x + 1`, aur iska hal lagbhag 1.839 hai. Fibonacci ke liye, har level par do calls ke saath, yahi soch `x^2 = x + 1` aur mashhoor 1.618 deti hai. Har level par ek call zyada, aur dhamaake ka base upar chala jaata hai.

To brute force do tarah se fail hota hai: bahut zyada calls, aur bade `n` ke liye bahut gehra.

**Seekh: jo recursion thode chhote inputs par do ya teen calls karti hai, wo kaam dohraati hai. Agar wahi chhoti value kai baar nikal rahi ho, to har value ek baar nikaalne ka tareeka dhoondho.**

### Optimal

Chalo pehla observation use karte hain. `T(i)` ke liye hume sirf `T(i - 1)`, `T(i - 2)` aur `T(i - 3)` chahiye. To chalo values ko **neeche se upar** banate hain, teen di gayi values se shuru karke, aur sirf aakhri teen ko teen variables me rakhte hain:

```python
def trib_mod(n):
    if n < 3:
        return 0 if n == 0 else 1
    a, b, c = 0, 1, 1
    for i in range(3, n + 1):
        nxt = (a + b + c) % MOD
        a, b, c = b, c, nxt
    return c
```

Har kadam se pehle `a = T(i - 3)`, `b = T(i - 2)` aur `c = T(i - 1)`. Kadam `nxt = T(i)` nikaalta hai, phir **khidki ko ek jagah khiskaata** hai: sabse purani value `a` hat jaati hai, aur `nxt` sabse nayi ban jaati hai. `i = n` wale kadam ke baad `c` me `T(n)` hai.

Chalo `n = 6` par haath se chalate hain, teen di gayi values se shuru karke:

```text
start          a = 0  b = 1  c = 1
i = 3: 0+1+1 = 2   ->  a = 1  b = 1  c = 2
i = 4: 1+1+2 = 4   ->  a = 1  b = 2  c = 4
i = 5: 1+2+4 = 7   ->  a = 2  b = 4  c = 7
i = 6: 2+4+7 = 13  ->  a = 4  b = 7  c = 13
```

- Hum `T(0), T(1), T(2) = 0, 1, 1` se shuru karte hain.
- Har kadam teeno ko jodta hai, `%` leta hai, aur khidki khiskaata hai.
- `i = 6` ke baad `c = 13`. Hum 13 print karte hain.

Recursion `n = 6` ke liye jo 25 calls karti hai, unki jagah chaar kadam. Aam taur par lagbhag `1.84^n` calls ki jagah `n - 2` kadam, aur koi stack nahi.

Recursion se loop tak ka ye badlaav ek nuskhe se chalta hai jo is tarah ke har niyam par kaam karta hai:

1. **Dekho ek value ko kya chahiye.** Yahan `T(i)` ko `T(i - 1)`, `T(i - 2)` aur `T(i - 3)` chahiye.
2. **Base cases se shuru karo.** Wo variables ki pehli values ban jaate hain: `0, 1, 1`.
3. **Upar ki taraf jao, us kram me jisme har zaroori value taiyaar ho.** Yahan wo `i = 3, 4, ..., n` hai.
4. **Sirf wahi rakho jo abhi bhi chahiye.** Teen variables, kyunki `i - 3` se purana kuch bhi phir kabhi use nahi hota.

Recursion `n` se neeche base cases tak jaati hai aur raaste me wahi sawaal phir poochhti hai. Loop base cases se upar `n` tak jaata hai aur har sawaal ka jawab theek ek baar deta hai. Niyam wahi hai, bas ulti disha me padha gaya.

Jo mila uska recap:

1. Recursion sahi hai par wahi values phir se nikaalti hai: lagbhag `1.84^n` calls.
2. Har value ko sirf apne pehle ki teen chahiye, to hum unhe kram se banate hain, har ek ek baar.
3. Teen variables aur har jod ke baad `%` sab kuch chhota aur tez rakhte hain.

> **Note:** Ye wahi chaal hai jo lesson ka do-variable Fibonacci loop chalta hai. Jo niyam `k` kadam peeche dekhta hai use `k` variables chahiye. S6 me yahi idea, "har chhota jawab ek baar, kram se nikaalo", ek naam paata hai: dynamic programming.

Har jod ke baad `%` sahi jagah kyun hai? Teeno values `1000000007` se chhoti hain, to unka jod `3000000021` se chhota hai. Ye 64 bits me bahut jagah ke saath aata hai, aur `%` ke baad nayi value phir se `1000000007` se chhoti hai. To loop jo bhi number kabhi rakhta hai wo chhota rehta hai, aur aakhri remainder theek asli `T(n)` ka remainder hai.

Ab ek galat raasta jo dekhna chahiye. "Har value pichhli waalon ka jod hai" ko jaldi me dekh kar khidki `0, 1, 2` se shuru karne ka mann ho sakta hai, jaise `T(2) = T(1) + T(0) + 1`. Code chalta hai, numbers achhe se badhte hain, aur `n = 2` se har jawab galat hai. **Seekh: di gayi shuruaati values statement se bilkul waisi hi utaaro; wo definition ka hissa hain, nikaalne ki cheez nahi.**

Doosra galat raasta: exact values `long long` me rakho aur aakhir me ek baar `%` lo. Ye `n = 73` tak chalta hai. `n = 74` par asli value `2^63 - 1` se upar hai, jod overflow hota hai, aur C++ me ye undefined behaviour hai: jawab kuch bhi ho sakta hai, negative bhi. **Seekh: jab value bina seema ke badh sakti ho, to har kadam par chhota karo, aakhir me nahi.**

Teesra, chhota wala: `a + b + c` ke liye `int`. Har kadam ke baad `%` ke saath bhi, `%` se pehle ka jod lagbhag `3 · 10^9` ho sakta hai, `2^31 - 1` se upar. **Seekh: type ko `%` se pehle ki sabse badi value rakhni chahiye, sirf baad wali nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya di gayi values theek `0, 1, 1` hain? Haan.
- Kya `n < 3` unhe loop me ghuse bina lautata hai? Haan.
- Kya loop `i = 3` se `n` tak chalta hai, dono shaamil? Haan, `n - 2` kadam.
- Kya har jod ke baad 64-bit type me `%` liya? Haan.
- Kya koi recursion nahi bachi, to `n = 10^5` ke liye stack ka masla nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhna tha ki seedhi recursion khud ko dohraati hai, aur teen values kaafi hain.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `n = 0` aur `n = 2` turant jawab dete hain, aur `n = 6` khidki chaar baar khiskaa kar 13 tak pahunchta hai.

[[visual:tribonacci-loop-vs-recursion-dry-run]]

### Time complexity kya hai?

Ek sawaal `n - 2` kadam leta hai, har ek `O(1)`, to `O(n)`. Saare sawaal milkar `O(sum of n)` lete hain, zyada se zyada `10^6` kadam. Ise ek akele `n` ke liye seedhi recursion ke `O(1.84^n)` se milao.

Numbers me farak mehsoos karo: ek million loop kadam Python me bhi ek second se bahut kam lete hain. Ek akele `n = 40` ke liye seedhi recursion ko 25 billion calls chahiye, hamare saare sawaalon se milkar lagbhag pachchees hazaar guna zyada kaam. Tareeke ka chunaav code ki kisi bhi detail se kahin zyada maayne rakhta tha.

### Space complexity kya hai?

Teen variables, to `O(1)` extra jagah. Seedhi recursion ko `O(n)` stack chahiye tha.

### Dilchasp observations

- Seedhi recursion **sahi** hai aur **bahut dheemi** hai. Ye alag sawaal hain, aur dono maayne rakhte hain.
- Calls ki ginti lagbhag values jitni hi tezi se badhti hai: `C(n)` aur `T(n)` dono har kadam lagbhag 1.84 se badhte hain. Ye 1s jod kar bada number banane ki keemat hai.
- Loop raaste me `T(3), T(4), ..., T(n)` nikaalta hai. Agar kai sawaal ek hi bade `n` share karein, to sabse bade `n` tak values ek baar bana kar har sawaal ka jawab dekh kar de sakte ho.
- Seedhi recursion ki gehraai, `n`, calls ki ginti ke upar ek doosra masla hai. Loop me dono nahi.

### Khud likh sakne wala test plan

Submit karne se pehle inka umeed wala output haath se likho:

- `0`: `0`.
- `1` aur `2`: `1` aur `1`.
- `3`: `2`.
- `6`: `13`.
- `10`: `149`.

Phir `37` chalao aur jaancho ki jawab `1000000007` se chhota hai. Chhote jawab pehle likhna, statement se aur apne code se nahi, rakhne layak aadat hai: tum sirf program nahi, apni samajh test karte ho.

> **Note:** Jab bade input wala test "atak" jaaye, to uska intezaar mat karo. Kuch chhote inputs ki calls gino, jaise humne table me kiya, aur dekho ginti kitni tezi se badhti hai. Agar ye har kadam par dugni ya lagbhag dugni hoti hai, to koi tez computer us tareeke ko nahi bacha sakta.

### Aam galtiyan

- Seedhi recursion type karna: sahi, par lagbhag `1.84^n` calls, aur `n` frames gehri.
- `T(2) = 2` se shuru karna.
- `%` sirf aakhir me lena: `n = 74` se galat.
- 32-bit `int` me jodna: `%` se pehle ka jod `2^31 - 1` paar kar sakta hai.
- Loop ko ek kadam kam ya zyada chalana (`i ≤ n` ki jagah `i < n`).

### Edge cases jo hamare tests jaanchte hain

`n = 0`, `1` aur `2` (di gayi values), `n = 3`, `n = 37` (modulus se upar pehli value), `n = 73` aur `74` (64-bit seema ke paas), `n = 100000`, das hazaar chhote sawaal, aur `n = 100000` wale das sawaal, jo `10^6` kadamon ki poori seema use karte hain. 30 se 40 ke aas-paas ki chhoti values bhi hain, taaki seedhi recursion paas na ho sake.

### Related problems

`fibonacci-calls-count` do-tarfa recursion ki calls ginta hai, wahi dhamaaka 1.84 ki jagah 1.6 ke saath. `fast-power-big` ek aisi recursion dikhata hai jo tez hai kyunki har level par sirf **ek** call karti hai. `fast-power-mod` aur `power-recursive` wahi `%` niyam use karte hain.

### Interview follow-ups

- "Agar `T(n)` aakhri `k` values use kare to?" `k` variables rakho, ya `k` size ka ek chhota array jise khiskaate raho.
- "`n` 10^6 tak ke saath 10^5 sawaalon ka jawab do." Sabse bade `n` tak saari values ek baar banao, array me rakho, aur har jawab dekh lo.
- "Kya `n = 10^18` kar sakte ho?" Loop se nahi. Niyam ko 3 × 3 matrix ki tarah likha ja sakta hai, aur us matrix par fast power ko sirf lagbhag 60 kadam chahiye.

**Reflection naye idea ko purane se jodta hai: lesson ka Fibonacci recursion tree samjhaata hai ki seedhi Tribonacci recursion kyun phatti hai, aur do-variable loop, teen tak chauda karke, use theek kar deta hai.**
