## Samasya

**Har `b` aur `e` ke liye `b^e % 998244353` print karo, aur fast-power recursion ki gehraai bhi, yaani frames ki ginti jisme aakhri `e = 0` wala frame bhi shaamil hai.**

```text
Input     Output
2         1594323 5
3 13      1 1
7 0
```

`3^13 = 1594323`, jo `998244353` se chhota hai, to waisa hi print hota hai. Fast power `e = 13, 6, 3, 1, 0` chalta hai: paanch frames. `7^0 = 1`, aur isme ek hi frame lagta hai, base case.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab `10^18` jaisa exponent dikhe, to turant poochho: "Kya `e` kadamon ka loop chalega?" Jawab nahi hai, aur yahi ek baat poora design tay karti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har ek me base `b` aur exponent `e`.
- Har ek ke liye hum **do numbers** print karte hain: power **modulo `998244353`**, aur **gehraai**.
- `e` **`10^18`** jitna bada ho sakta hai. Ye zaroori hai: na `e` kadamon ka loop chalega, na `e` calls gehri recursion.
- Gehraai **har frame** ginti hai, aakhri `e = 0` wala bhi. `e = 0` ke liye gehraai 1 hai.
- `0^0` ko 1 maana jaata hai, jaisa base case kehta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long fastPow(long long b, long long e) {
    // count this frame
    // base case: e == 0 -> 1
    // half = fastPow(b, e / 2), called once
    // square it, times b if e is odd, % MOD after each product
}
```

Fast power hume lesson se pata hai. Ye problem dhyaan dene ki do cheezein jodti hai: bahut bada `e`, aur gehraai ki theek ginti.

### Input ke baare me sawaal

- Kya `b` 0 ho sakta hai? **Haan.** `e ≥ 1` ke liye `0^e` 0 hai, aur `0^0` 1 hai.
- Kya `b` 1 ho sakta hai? **Haan.** Har `e` ke liye jawab 1 hai.
- Kya `b` modulus se bada ya barabar ho sakta hai? **Haan**, `b` `10^9` tak jaata hai, aur `998244353` usse thoda kam hai. Hum pehle `b % 998244353` lete hain.
- Kya `e` 0 ho sakta hai? **Haan.** Tab jawab `1 1` hai.
- `e` kitna bada hai? **`10^18` tak**, to isse 64-bit type chahiye.

### Numbers ke baare me sawaal

- Kya `half · half` 64 bits me aata hai? `half` `998244353 < 2^30` se chhota hai, to product `2^60` se chhota hai. **Haan.**
- Kya `result · b` aata hai? `% MOD` ke baad dono `2^30` se chhote hain. **Haan.**
- JavaScript me? Normal number sirf `2^53` tak exact hai. **Nahi**, isliye hum `BigInt` lete hain.

### Gehraai ke baare me sawaal

- `e = 10^18` ke liye recursion kitni gehri hai? Har call me `e` aadha hota hai: 60 baar aadha karne se wo 0 ho jaata hai, aur `e = 0` wala frame alag. **61 frames.**
- Kya gehraai calls ki ginti ke barabar hai? **Haan**, kyunki `fastPow` khud ko sirf ek baar bulata hai, to calls ek hi seedhi zanjeer banati hain.

> **Note:** Ye sawaal chhote dikhte hain, par har jawab code me kaam aata hai: `b` par `% MOD`, 64-bit types, JavaScript me `BigInt`, aur pehli line par frame counter.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 0        ->  1 1
```

**Kyun ye example?** Sabse chhota exponent. Sirf base-case wala frame chalta hai. Jo gehraai is frame ko bhoolti hai wo yahan 0 print karti hai.

```text
3 13       ->  1594323 5
```

**Kyun ye example?** Haath se karne layak chhota, jawab modulus se chhota, aur binary me `13 = 1101` me odd aur even dono kadam hain.

```text
2 1000000000000000000  ->  242199768 61
```

**Kyun ye example?** Sabse bada `e`. Ye saabit karta hai ki tareeka kabhi `e` kadamon ke paas bhi nahi jaata, aur sabse badi gehraai deta hai, 61.

```text
998244353 5  ->  0 4
```

**Kyun ye example?** Yahan `b` theek modulus hai, to `b % 998244353 = 0` aur jawab 0 hai. Ye jaanchta hai ki hum `b` ko chhota karte hain aur `0^5 = 0`.

Haath se chalane ke liye hum `3 13` lenge.

Kuch observations:

- Agar `e` even hai, to `b^e = (b^(e/2))^2`. Agar `e` odd hai, to `b^e = (b^(e/2))^2 · b`, jahan `e / 2` neeche round hota hai.
- To `e / 2` ka ek jawab `e` ka jawab de deta hai. Har kadam `e` ko aadha karta hai.
- `10^18` ko aadha karte-karte 60 kadamon me 0 aa jaata hai. Kaam lagbhag 60 kadam hai, `10^18` nahi.
- Product ka remainder sirf uske factors ke remainders par depend karta hai, to hum har product ke baad `% MOD` le sakte hain aur aakhri jawab wahi rehta hai.

### Brute force

Pehla idea definition hai, recursion ki tarah likhi hui: `b^e = b · b^(e - 1)`.

```python
def power(b, e):
    if e == 0:
        return 1
    return b * power(b, e - 1) % MOD
```

Chalo shuru se chalte hain: `power(3, 13)` `power(3, 12)` ko bulata hai, jo `power(3, 11)` ko, aur aise hi `power(3, 0)` tak. Ye 14 frames hain. Aam taur par ye `e + 1` frames aur `e` multiplications hain.

`e = 13` ke liye ye theek hai. `e = 10^18` ke liye ye do tarah se bekaar hai. Stack C++ me shayad `10^5` aur Java me `10^4` frames rakhta hai, to program base case se bahut pehle **stack overflow se crash** ho jaata hai. Aur loop ki tarah bhi, `10^9` prati second ki raftaar se `10^18` multiplications me lagbhag 30 saal lagenge.

**Seekh: jab input `10^18` jaisa number ho, to jis tareeke ki gehraai ya time number ke saath badhta hai wo shuru me hi mar jaata hai. Kadamon ko number 1 se kahin zyada tezi se chhota karna chahiye.**

### Optimal

Chalo observation use karte hain: `e` ko aadha karo, 1 mat ghataao. **Leap of faith** use karo: bharosa karo ki `fast_pow(b, e // 2)` `b^(e // 2) % MOD` lautata hai. Tab:

```python
def fast_pow(b, e):
    global frames
    frames += 1
    if e == 0:
        return 1
    half = fast_pow(b, e // 2)
    result = half * half % MOD
    if e % 2 == 1:
        result = result * b % MOD
    return result
```

**Base case** `e == 0` hai: `b^0 = 1`. **Recursive case** khud ko `e // 2` par **ek baar** bulata hai, jawab ka square karta hai, aur `e` odd ho to ek aur `b` se guna karta hai. Har product ke baad `% MOD` aata hai.

Counter `frames` har call ki pehli line par badhta hai, base case check se pehle, to `e = 0` wala frame bhi gina jaata hai. Kyunki har call zyada se zyada ek nayi call karti hai, calls ek seedhi zanjeer banati hain, aur calls ki ginti theek gehraai hai.

Chalo `3 13` par haath se chalate hain, pehli call se shuru karke:

```text
fastPow(3, 13)  frames = 1   waits for half = fastPow(3, 6)
  fastPow(3, 6)   frames = 2   waits for half = fastPow(3, 3)
    fastPow(3, 3)   frames = 3   waits for half = fastPow(3, 1)
      fastPow(3, 1)   frames = 4   waits for half = fastPow(3, 0)
        fastPow(3, 0)   frames = 5   base case, returns 1
      e = 1 odd:   1 · 1 · 3     = 3
    e = 3 odd:   3 · 3 · 3       = 27
  e = 6 even:  27 · 27           = 729
e = 13 odd:  729 · 729 · 3       = 1594323
```

- Neeche jaate waqt `e` `13, 6, 3, 1, 0` hai: har ek pichhle ka aadha, neeche round kiya hua. Counter 5 tak pahunchta hai.
- `fastPow(3, 0)` 1 lautata hai.
- `e = 1` odd hai: `1 · 1 · 3 = 3`.
- `e = 3` odd hai: `3 · 3 · 3 = 27`.
- `e = 6` even hai: `27 · 27 = 729`.
- `e = 13` odd hai: `729 · 729 · 3 = 1594323`. Saari values modulus se chhoti hain, to yahan `%` ne kuch nahi badla. Hum `1594323 5` print karte hain.

Beech me `% MOD` lena surakshit kyun hai? Dekhne ke liye chhota modulus lo: `m = 7` ke saath, `5 · 6 = 30` aur `30 % 7 = 2`. Pehle chhota karne se bhi wahi aata hai: `5 % 7 = 5`, `6 % 7 = 6`, `5 · 6 = 30`, `30 % 7 = 2`. Aam taur par `(x · y) % m = ((x % m) · (y % m)) % m`. To jo bhi `half` wapas milta hai wo asli, bahut badi power ki jagah remainder ho sakta hai, aur aakhri remainder phir bhi sahi rehta hai. Is niyam ke bina `2^(10^18)` me lagbhag `3 · 10^17` digits hote, kisi bhi computer ki kshamata se bahut zyada.

Sabse bade sawaal ke liye stack kaisa dikhta hai? `fastPow(b, 10^18)` `fastPow(b, 5 · 10^17)` ka intezaar karta hai, jo `fastPow(b, 2.5 · 10^17)` ka, aur aise hi. 60 baar aadha karne ke baad `e` 1 hai, aur ek aur call me `e = 0`. Us pal 61 frames khule hote hain, har ek apna `e` aur, baad me, apna `half` rakhta hai. Phir wo ek-ek karke band hote hain, har ek zyada se zyada do multiplications karta hai. 61 frames kisi bhi bhasha ke liye kuch nahi: Java aur JavaScript hazaaron bina dikkat ke sambhaal lete hain.

Har sawaal ke liye counter reset kyun? `frames` ek global variable hai, to `fastPow` ki calls ke beech apni value rakhta hai, jo ek sawaal ke andar theek wahi chahiye. Par doosra sawaal pehle wale ke 5 se shuru nahi hona chahiye. `main` me, pehli call se theek pehle, `frames = 0` karne se sawaal alag rehte hain.

Jo mila uska recap:

1. `e` ko aadha karne se `10^18` tak ke kisi bhi `e` ke liye lagbhag 60 kadam lagte hain.
2. Har level par ek call, uska square, aur `e` odd ho to ek `b`.
3. Pehli line ka counter har frame ginta hai, base case bhi.

> **Note:** `e` jis kram me badalta hai, `13, 6, 3, 1, 0`, wo 13 ka binary roop daayein se padha hua hai: `13 = 1101`, aur har kadam aakhri binary digit hata deta hai. Odd kadam theek `1` wale digits hain. To `e ≥ 1` ke liye gehraai `e` ke binary digits ki ginti hai, plus `e = 0` wale frame ka 1.

Isse hamare counter ko jaanchne ka ek formula milta hai: `e ≥ 1` ke liye gehraai `= floor(log2 e) + 2`. `e = 13` ke liye `floor(log2 13) = 3`, aur `3 + 2 = 5`. `e = 10^18` ke liye `floor(log2 10^18) = 59`, aur `59 + 2 = 61`. `e = 0` par formula laagu nahi hota; gehraai bas 1 hai.

Ab ek galat raasta jo dekhna chahiye. Gehraai ka ek swabhaavik pehla andaaza hai "aadha karne ki ginti", jo `e` ke binary digits ki ginti hai, yaani `floor(log2 e) + 1`. Ye ek se chookta hai: ye `e = 13, 6, 3, 1` wale frames ginta hai aur `e = 0` wala frame bhool jaata hai, jo ek asli call hai aur sach me stack par baithi hai. `e = 0` ke liye ye 0 tak print karta hai, jabki saaf hai ki ek call chali. **Seekh: frames function me counter rakh kar gino, yaad se kisi formula se nahi. Phir do chhote cases par formula ko counter se milao.**

Doosra galat raasta arithmetic me hai. Maan lo `e` odd hone par hum `% MOD` ke bina `result = result * b` likhte hain. Ab value lagbhag `10^18` ho sakti hai. Ek level upar, `half · half` tab `2^63` se bahut upar hai, aur 64-bit integer chupchaap ghoom jaata hai. Output galat hai, aur hume chetaane ke liye kuch crash nahi hota. **Seekh: har ek product ke baad `% MOD` lo, "zyaadatar" ke baad nahi.**

Teesra galat raasta speed ke baare me hai. `fast_pow(b, e // 2) * fast_pow(b, e // 2)` likhna `half` ke square jaisa dikhta hai, par ye har level par **do** calls karta hai. 60 levels me se har ek par calls dugni hoti hain, to kul lagbhag phir se `e` calls, aur saara fayda chala jaata hai. **Seekh: ek baar bulao, jawab `half` me rakho, phir use do baar use karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle `b` `% MOD` se chhota kiya? Haan, `main` me.
- Kya counter har sawaal se pehle 0 hota hai, aur `fastPow` ki pehli line par badhta hai? Haan.
- Kya theek ek recursive call hai? Haan, uska jawab `half` me rakha hai.
- Kya dono products ke baad `% MOD` liya? Haan.
- Kya `e`, `half` aur `result` 64-bit (ya JavaScript me `BigInt`) hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam aadha karne ka faisla lene aur aakhri frame ginne me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `3^13` ke frames `e = 13, 6, 3, 1, 0` ke saath neeche jaate hain, jawab 1, 3, 27, 729 aur 1594323 ban kar wapas aate hain, aur phir `7^0` ka akela frame.

[[visual:fast-power-big-dry-run]]

### Time complexity kya hai?

Har sawaal `floor(log2 e) + 2` calls karta hai (ya `e = 0` par 1), zyada se zyada 61, har ek me `O(1)` kaam. To ek sawaal `O(log e)` hai, aur saare sawaal milkar `O(t · log e)` lete hain, zyada se zyada lagbhag 610,000 calls.

### Space complexity kya hai?

Stack me zyada se zyada 61 frames hote hain, to `O(log e)`. Sabse bade `e` ke liye bhi ye bahut chhota hai.

### Dilchasp observations

- Gehraai sirf `e` par depend karti hai, `b` par kabhi nahi. `0^e` aur `999999999^e` bilkul utne hi gehre jaate hain.
- Kyunki `998244353` prime hai, har us `b` ke liye jo iska multiple nahi, `b^(998244352) % 998244353 = 1` (Fermat's little theorem). Hamara doosra sample yahi dikhata hai.
- Seedhi recursion aur fast power ek hi cheez nikaalte hain. Farak sirf itna hai ki `e` kitni tezi se chhota hota hai: 1 se, ya aadha. Wahi ek chunaav `10^18` kadamon ko 61 bana deta hai.
- Yahi aadha karne wala idea S3 me binary search deta hai: har kadam bache hue ka aadha hissa phenk deta hai.

### Khud likh sakne wala test plan

Submit karne se pehle inka umeed wala output haath se likho:

- `5 0`: `1 1`, sirf base case.
- `5 1`: `5 2`, frames `e = 1` aur `e = 0`.
- `2 10`: `1024 5`, frames `10, 5, 2, 1, 0`.
- `0 7`: `0 4`, frames `7, 3, 1, 0`.
- `998244353 3`: `0 3`, kyunki `b % MOD = 0`.

Paanch lines, aur ye base case, gehraai ka formula, `b = 0` aur `b` ko chhota karna, sab dhakti hain. Code chalane se pehle jawab ka andaaza lagana ye jaanne ka sabse achha tareeka hai ki tumne sach me kya samjha.

### Aam galtiyan

- Seedhi recursion `b · power(b, e - 1)`: `e + 1` frames, bade `e` par stack overflow.
- Gehraai ko aadha karne ki ginti maanna, `e = 0` wala frame bhoolna.
- `b` se guna ke baad `% MOD` chhootna: agla square 64 bits se overflow hota hai.
- Ek rakhe hue `half` ki jagah har level par do recursive calls.
- `e` ya `half · half` ke liye JavaScript `Number`: dono `2^53` paar karte hain.

### Edge cases jo hamare tests jaanchte hain

`e = 0` (`0^0` samet), `e = 1`, `b = 0` aur `b = 1`, modulus ke barabar aur usse thoda upar `b`, `b = 10^9`, `e` ke liye do ki powers aur `2^k - 1` jaise numbers (saare odd kadam), `e = 10^18`, `e = 998244352` (Fermat), aur bahut bade exponents wale das hazaar random sawaal.

### Related problems

`power-recursive` chhote exponents par seedhi recursion hai, aur `fast-power-mod` chhote `e` ke saath fast power. `binary-of-number` ek number ko isi tarah aadha karta hai, digit dar digit. `fibonacci-calls-count` sikke ka doosra pehlu hai: kam gehraai par bahut zyada calls wali recursion.

### Interview follow-ups

- "Bina recursion ke karo." Ek chalta hua jawab rakho, loop me `e % 2` dekho, har kadam par `b` ka square karo aur `e` aadha karo: wahi 60 kadam, koi stack nahi.
- "Agar modulus lagbhag `10^18` ho to?" Tab `half · half` 64 bits me nahi aata; 128-bit multiplication ya khaas multiply chahiye.
- "Matrix `b` ke liye `b^e` nikaalo." Yahi recursion har us multiplication ke liye chalti hai jo associative ho, aur isi se `n = 10^18` ke Fibonacci numbers nikaale jaate hain.

**Reflection naye idea ko purane se jodta hai: pichhle problem ke binary digits hi fast power ke kadam hain, aur Fibonacci ki tarah pehli line par frames ginne se 61 ki gehraai aisi cheez ban jaati hai jise hum print aur jaanch sakte hain.**
