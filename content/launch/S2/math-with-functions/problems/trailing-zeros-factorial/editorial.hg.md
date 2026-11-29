## Samasya

**Har `n` (`10^18` tak) ke liye print karo ki `n! = 1 × 2 × ... × n` ke aakhir me kitne zeros hain, ek function `trailingZeros(n)` ka use karke.**

```text
Input          Output
4              0
4              1
5              6
25             24
100
```

`4! = 24` ke aakhir me koi zero nahi. `5! = 120` ke aakhir me ek hai. `25!` ke aakhir me chhe zeros hain, aur `100!` ke aakhir me chaubees.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan `n` ka size sab kuch badal deta hai: `n ≤ 20` ho to tum seedha `n!` nikaal sakte ho; `n ≤ 10^18` ho to bilkul alag idea dhoondhna padta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, aur har ek me ek number `n` hai.
- Hum `n!` dekhte hain, yaani product `1 × 2 × ... × n`, aur `0! = 1`.
- Hum sirf **bilkul aakhir** wale zeros ginte hain. `10! = 3628800` ke aakhir me 2 zeros hain; kisi number ke beech ka zero nahi ginta.
- `n` **`10^18`** tak ho sakta hai, isliye hum `n!` kabhi likh hi nahi sakte. Hume **banaye bina ginna** hai.
- Samasya **ek function** maangti hai: `trailingZeros(n)`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long trailingZeros(long long n) {
    // return how many zeros are at the end of n!
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki ye ek 64-bit number leta hai aur ek 64-bit number lautata hai.

### n ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan**. `0! = 1`, isliye jawab 0 hai.
- Kya `n` 1, 2, 3 ya 4 ho sakta hai? **Haan**. `1!`, `2!`, `3!` aur `4!` hain 1, 2, 6 aur 24: aakhir me koi zero nahi.
- `n` kitna bada ho sakta hai? **`10^18` tak.** Ye 64-bit `long long` / `long` me aa jaata hai (seema lagbhag `9.2 · 10^18` hai), par `int` me nahi.
- Kitne sawaal? **`10^4` tak.** To har sawaal tez hona chahiye.
- Kya sawaal ek doosre se jude hain? **Nahi**. Har `n` ek naya sawaal hai, isliye har line ke liye ek function call kaafi hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? `n = 10^18` ke liye ye **249999999999999995** hai, lagbhag `2.5 · 10^17`. Ye `int` me nahi aata; ise 64 bits chahiye.
- Kya jawab 0 ho sakta hai? **Haan**, 5 se chhote har `n` ke liye.
- Kya jawab hamesha poora number hai? **Haan**, ye ek ginti hai.

> **Note:** Input `n` aur jawab dono ko 64 bits chahiye. Har variable ka type soch-samajh kar tay karo: `n`, loop wala variable aur count.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
10  ->  2      (10! = 3628800)
```

**Kyun ye example?** Ye sabse aasan case hai jo haath se jaancha ja sake. Hum `10!` poora likh kar aakhir ke do zeros dekh sakte hain.

```text
25  ->  6      (25! = 15511210043330985984000000)
```

**Kyun ye example?** Ye jaal hai. Seedha andaaza "5 ke har multiple ke liye ek zero" deta hai `25 / 5 = 5`, par asli jawab 6 hai. 25 me kuch khaas hai.

```text
0   ->  0
4   ->  0
```

**Kyun ye example?** Ye sabse chhote cases hain. Hamara tareeka yahan bina kisi khaas `if` ke 0 de.

```text
125 ->  31
```

**Kyun ye example?** `125 = 5 × 5 × 5`. Ye jaanchta hai ki tareeka 25 se ek level aur gehra jaaye.

Aakhir ke zeros aate kahan se hain? Koi number tabhi zero par khatam hota hai jab wo 10 se divide ho. Wo `k` zeros par tab khatam hota hai jab `10^k` se divide ho. Aur `10 = 2 × 5`. To `n!` ke aakhir me zeros ki ginti hai uske prime factors se ban sakne wale 2 aur 5 ke **pairs** ki ginti.

Kuch observations:

- Har even number kam se kam ek 2 laata hai. 5 ka har multiple kam se kam ek 5 laata hai. Even numbers 5 ke multiples se bahut zyada hote hain.
- To `n!` me **hamesha 5 se zyada 2** hote hain. Har 5 ko jodi ke liye ek 2 mil jaata hai.
- To **jawab hai `n!` ke prime factors me 5 ki ginti**.

> **Note:** Poori samasya ki yahi key chaal hai: humne "ek bahut bade number ke zeros gino" ko "ek tarah ka prime factor gino" me badal diya. Jab number banane ke liye bahut bada ho, to poochho ki uske tukde kya hain.

### Brute force

Sabse seedha idea: `n!` banao aur uske aakhir ke zeros gino. Python ke integers ki koi size seema nahi, isliye ye chhote `n` ke liye chalta hai:

```python
def trailing_zeros(n):
    f = 1
    for i in range(2, n + 1):
        f *= i
    count = 0
    while f % 10 == 0:
        f //= 10
        count += 1
    return count
```

Chalo `n = 10` ke liye haath se chalate hain. Loop `f = 3628800` banata hai. Phir: `3628800 % 10 = 0`, to `f = 362880`, `count = 1`. `362880 % 10 = 0`, to `f = 36288`, `count = 2`. `36288 % 10 = 8`, to hum ruk jaate hain. Jawab 2 hai.

Ye sahi hai par isme do dikkatein hain. C++ aur Java me `n!` `n = 21` se 64-bit integer me overflow ho jaata hai, to code kachra print karta hai. Python me ye sahi rehta hai, par `n!` bahut bada ho jaata hai: `10000!` me hi 35,660 digits hain. Aur `n = 10^18` ke liye sirf guna karne wale loop me 10^18 steps hain. Ye kabhi khatam nahi hoga.

### Better

Humne dekha ki hume sirf 5 ki ginti chahiye. To `n!` mat banao. Uski jagah `k = 1, 2, ..., n` par chalo aur gino ki 5 har `k` ko kitni baar divide karta hai:

```python
def trailing_zeros(n):
    count = 0
    for k in range(1, n + 1):
        x = k
        while x % 5 == 0:
            x //= 5
            count += 1
    return count
```

Chalo `n = 25` ke liye chalate hain. 5 ke multiples hain `5, 10, 15, 20, 25`. Pehle chaar ek-ek 5 laate hain. `25 = 5 × 5` do laata hai. Baaki koi number kuch nahi laata. To ginti `1 + 1 + 1 + 1 + 2 = 6` hai. Ye asli jawab se milta hai, aur jaal samjhaata hai: 25 **do** 5 laata hai.

Ye version kabhi overflow nahi hota, kyunki ye koi bada number banata hi nahi. Par ye phir bhi 1 se `n` tak har `k` dekhta hai, to ye `O(n)` hai: `n = 10^18` ke liye 10^18 steps. Hume 5 ko **har number par jaaye bina** ginna hai.

Chalo complexity ke dabbon me sochte hain. `O(n)` bahut dheema hai. `O(√n)`, jaise `isPrime`, har sawaal ke liye lagbhag 10^9 steps hoga, aur hamare paas 10^4 sawaal hain: phir bhi bahut dheema. To hume `O(log n)` jaisa kuch chahiye: aisa loop jisme number har kadam par ek fixed factor se chhota ho. Kya ek saath kai 5 ginne ka tareeka hai, har kadam me ek poora group? Yahi sawaal seedha jawab tak le jaata hai.

> **Note:** Better code ko dekho aur poochho ki wo kin numbers par samay barbaad karta hai. Har paanch me se chaar `k` 5 ke multiple nahi hain aur kuch nahi jodte. Kaam un numbers par kharch hota hai jo maayne hi nahi rakhte, jo ek mazboot ishaara hai ki ginne ka formula maujood hai.

### Optimal

Chalo 5 ko ek-ek number ki jagah groups me ginte hain.

- 5 ka har multiple **kam se kam ek** 5 laata hai. 1 se `n` tak 5 ke kitne multiples hain? Theek `n / 5` (poore number wala division).
- 25 ka har multiple uske upar **ek aur** 5 laata hai. Aise `n / 25` hain.
- 125 ka har multiple **phir ek aur** laata hai. Aise `n / 125` hain.
- Aur aise hi aage, jab tak 5 ki power `n` se zyada na ho.

To jawab hai **`n / 5 + n / 25 + n / 125 + ...`**. Har number 5 ki har us power ke liye ek baar gina jaata hai jo use divide kare, aur theek itne hi 5 wo laata hai.

Chalo ise ek number se dekhte hain. `50 = 2 × 5 × 5` lo, jo do 5 laata hai. Sum me ye `n / 5` me gina jaata hai (ye 5 ka multiple hai) aur phir `n / 25` me (ye 25 ka multiple hai), par `n / 125` me nahi. Do 5 ke liye do ginti. Aur `30 = 2 × 3 × 5` sirf `n / 5` me gina jaata hai: ek 5 ke liye ek ginti. Koi number nahi chhoota aur koi zyada nahi gina gaya.

Chalo apne examples par jaanchte hain:

- `n = 25`: `25 / 5 = 5`, `25 / 25 = 1`, `25 / 125 = 0`. Kul `6`. Sahi.
- `n = 100`: `100 / 5 = 20`, `100 / 25 = 4`, `100 / 125 = 0`. Kul `24`.
- `n = 125`: `25 + 5 + 1 = 31`.
- `n = 1000`: `200 + 40 + 8 + 1 = 249`.
- `n = 4`: `4 / 5 = 0`. Kul `0`, bina kisi khaas case ke.

Ab loop kaise likhein? Pehla idea hai ek power `p = 5, 25, 125, ...` rakhna:

```python
def trailing_zeros(n):
    count = 0
    p = 5
    while p <= n:
        count += n // p
        p *= 5
    return count
```

Ye sahi hai, par C++ aur Java me hume `p` ke baare me sochna padta hai. `n = 10^18` ke liye loop tab rukta hai jab `p`, `n` se aage nikal jaaye. `p` ki aakhri value `5^26` hai, lagbhag `1.49 · 10^18`. Ye 64-bit `long long` me aa jaati hai (aur `5^27`, lagbhag `7.45 · 10^18`, bhi aa jaati), isliye yahan 64-bit `p` surakshit hai. Par agar tum `int p` likhoge, to `5^13 = 1220703125` ke baad `p * 5` overflow ho jaata hai, aur loop galat chal padta hai.

Ek aur saaf tareeka hai jisme power ki zaroorat hi nahi. Dekho ki `n / 25 = (n / 5) / 5`, aur `n / 125 = (n / 25) / 5`. To hum **`n` ko hi** baar-baar 5 se divide karte rahein aur har result jodte rahein:

```python
def trailing_zeros(n):
    count = 0
    m = n
    while m >= 5:
        m //= 5
        count += m
    return count
```

`m` sirf chhota hota hai, isliye kabhi overflow nahi ho sakta. Chalo `n = 100` par haath se chalate hain, pehle kadam se: `m = 100`. `100 >= 5`, to `m = 20` aur `count = 20`. `20 >= 5`, to `m = 4` aur `count = 24`. `4 >= 5` false hai, to hum rukte hain aur 24 lautate hain.

Ek galat raasta jo dekhna chahiye: bahut si pehli koshishein `n / 5` par ruk jaati hain. "5 ka har multiple ek zero banata hai" wala idea poora lagta hai, aur 25 se chhote har `n` ke liye sahi jawab bhi deta hai. Phir `n = 25` par 6 ki jagah 5 print hota hai. **Seekh: jab "kuch laane wali cheezein" gino, to jaancho ki kya ek cheez ek se zyada la sakti hai. Yahan 25, 50, 75 aur 100 har ek do 5 laate hain, aur 125 teen.**

Doosra jaal `count` ka type hai. Java me agar `count` `int` hai, to line `count += n / p` phir bhi compile ho jaati hai, kyunki `+=` chupchaap `long` ko wapas `int` me badal deta hai. `n = 10^18` ke liye asli ginti, lagbhag `2.5 · 10^17`, wrap hokar bematlab number ban jaati hai. **Seekh: sirf input ko nahi, jawab ko bhi 64 bits chahiye.**

Chalo jo mila uska recap karte hain:

1. Aakhir ke zeros 2 aur 5 ke pairs se aate hain, aur 2 hamesha zyada hote hain, isliye 5 gino.
2. `n!` me 5 ki ginti hai `n / 5 + n / 25 + n / 125 + ...`.
3. Ise `m = n` ko baar-baar 5 se divide karke aur har `m` jodkar nikaalo. `n`, `m` aur `count` ke liye 64 bits use karo.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n`, `m` aur `count` sab `long long` (C++) / `long` (Java) hain? Haan.
- Kya `n < 5` par loop bina chale ruk jaata hai, taaki jawab 0 ho? Haan, `while m >= 5` turant false hai.
- Kya har kadam jodne se **pehle** divide karta hai? Haan: `m = m / 5`, phir `count += m`. Divide se pehle `m` jodne par `n` khud jud jaayega, jo galat hai.
- Kya JavaScript `BigInt` use karta hai? Haan. `10^18`, `2^53` se bada hai, isliye normal `Number` aakhri digits kho dega.
- Kya `trailingZeros` har raaste par value lautata hai? Haan: ye loop ke baad `count` lautata hai, aur jab loop nahi chalta tab `count` abhi bhi 0 hai.
- `10^4` sawaalon ke saath, kya hum ek hi baar me print karte hain? Haan, hum lines jama karte hain aur ek baar print karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `m` ka har division, badhta hua `count`, aur har print hone wala jawab.

[[visual:trailing-zeros-dry-run]]

### Time complexity kya hai?

Har kadam `m` ko 5 se divide karta hai, to loop lagbhag `log₅ n` baar chalta hai: `n ≤ 10^18` ke liye zyada se zyada 25 baar. To ek sawaal `O(log n)` hai, aur saare `t` sawaal `O(t log n)` lete hain, `t = 10^4` ke liye lagbhag 250,000 chhote steps. Better idea ke `O(n)` ke saamne ye Time complexity bahut chhoti hai.

### Space complexity kya hai?

`O(1)` extra: teen variables. Hum output ka text rakhte hain, jo `O(t)` lines hai.

### Dilchasp observations

- Hum `n!` kabhi nahi banate. Lagbhag 1.8 · 10^19 digits wale number ke baare me sawaal ka jawab hum 25 divisions se dete hain. **Kisi cheez ki property ginna aksar us cheez ko banane se bahut aasan hota hai.**
- Jawab sirf tab badalta hai jab `n` 5 ke kisi multiple par pahunche, isliye `n = 25, 26, 27, 28, 29` sab 6 dete hain.
- Kuch numbers **kabhi** jawab nahi bante. `24!` ke 4 zeros hain aur `25!` ke 6, to koi `n!` theek 5 zeros par khatam nahi hota. Jawab 25 par 2 se, 125 par 3 se uchhalta hai, aur aise hi aage.
- 2 ko bhi isi tarah gina ja sakta hai: `n / 2 + n / 4 + n / 8 + ...`, jo `n` se thoda kam hai. Ye 5 ki ginti ka lagbhag chaar guna hai, jo hamari baat saabit karta hai ki 2 hamesha zyada hote hain.
- Jawab `n / 4` se thoda kam hai, kyunki `1/5 + 1/25 + 1/125 + ... = 1/4`. `n = 10^18` ke liye ye `249999999999999995` hai, `2.5 · 10^17` se thoda kam.

> **Note:** Jo baat tum khud nikaalte ho wo padhi hui baat se kahin zyada yaad rehti hai. Aage badhne se pehle editorial band karo aur do lines me khud ko samjhao ki 25 do 5 kyun laata hai jabki 30 sirf ek. Agar samjha sake, to tumne sirf formula nahi, idea seekha hai.

### Aam galtiyan

- Sirf `n / 5` ginna. 25 se neeche sahi aur 25 se galat.
- `n!` banana. C++ aur Java me ye `n = 21` se overflow hota hai, aur bade `n` ke liye Python me bahut dheema hai.
- `count` (ya `p`) ko `int` me rakhna. Bade `n` par ye overflow hota hai; Java me `+=` to compiler se bhi masla chhupa deta hai.
- 5 ki jagah 2 ginna. 2 zyada hote hain, isliye jawab bahut bada aayega.
- `double` aur `pow(5, k)` use karna. Decimal numbers 10^18 ke paas wale numbers ka har digit nahi rakh sakte, isliye divisions galat aate hain.
- Divide se pehle jodna (`count += m; m /= 5`). Tab pehla kadam `n` khud jod deta hai, aur `n = 5` par 1 ki jagah 5 print hota hai.

### Edge cases jo hamare tests jaanchte hain

`n = 0` se `n = 4`, jahan jawab 0 hai; `5^2`, `5^3`, `5^4` aur `5^5` ke theek neeche aur unpar uchhaal; aise `n` ki lambi line jinka jawab same hai; `5^24` aur `5^25` ke paas `n`; `n = 10^18` aur uske theek neeche ke numbers; aur `10^4` sawaalon wale lambe inputs, jahan har ginti ko 64 bits chahiye.

### Interview follow-ups

- "Wo sabse chhota `n` kya hai jiske factorial ke aakhir me kam se kam `k` zeros hon?" Jawab `n` ke saath badhta hai, isliye tum `n` ko binary search se dhoondh sakte ho, har kadam par `trailingZeros` bulakar.
- "Base 12 me `n!` kitne zeros par khatam hota hai?" `n!` me 2 aur 3 ko isi tarah gino. `12 = 2 × 2 × 3`, to jawab hai (2 ki ginti) / 2 aur (3 ki ginti) me se chhota.
- "Diye gaye numbers ke product, jaise `a1 × a2 × ... × ak`, ke aakhir me kitne zeros hain?" Har number me 2 aur 5 gino aur **chhota** total lo. Yahan 2 hamesha zyada nahi hote: `25 × 25 = 625` me chaar 5 hain aur koi 2 nahi, isliye ye kisi zero par khatam nahi hota.
- "`n!` ka aakhri non-zero digit kya hai?" Ek mushkil problem: tumhe jode hue 2 aur 5 hatane padte hain aur baaki ko modulo 10 me track karna padta hai.

**Reflection naye idea ko purane se jodta hai: jaise `isPrime` ko sirf √n tak ke divisors chahiye the, waise hi yahan sirf 5 ki powers chahiye thi. "Jawab asal me kaun tay karta hai?" poochhne se kaam namumkin se bahut chhota ho jaata hai.**
