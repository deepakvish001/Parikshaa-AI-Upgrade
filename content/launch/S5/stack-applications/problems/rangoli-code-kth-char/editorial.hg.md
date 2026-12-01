## Samasya

**`3[x2[yz]]` jaisa code ek pattern ko darshata hai: `k[...]` andar wali cheez ko `k` baar dohraata hai. Har code `s` aur position `p` ke liye, decode hue pattern ka `p`-va character print karo, ya `-` agar wo bahut chhota hai. Pattern `10^18` se lamba ho sakta hai, isliye use kabhi banana nahi hai.**

```text
Input          Output
3              b
2[ab]c 4       y
3[x2[yz]] 9    -
a2[b] 5
```

`2[ab]c` matlab `ababc`; uska 4th character `b` hai. `3[x2[yz]]` matlab teen baar `xyzyz`; position 9 `y` hai. `a2[b]` matlab `abb`, position 5 ke liye bahut chhota, to jawab `-` hai.

## Samasya samjho

Turant code par mat koodo. Nested repeats ko decode karna stack ki ek classic exercise hai, aur aam hal decode hui string banata hai. Yahan ye namumkin hai, aur **kyun** ye samajhna pehla kadam hai.

> **Note:** Interview me jab output "ek vishaal string ka ek character" ho, to poochhne layak sawaal hai "string kitni lambi ho sakti hai?" Agar jawab "memory se lambi" hai, to hal ko string ke saath nahi, **lambaiyon** ke saath kaam karna hoga.

Chalo statement ko uske **key hisson** me todte hain:

- Ek **letter** pattern ka ek character hai.
- Ek **block** `k[...]` apne andar ki `k` copies hai. Blocks **nest** hote hain.
- Multiplier `k` 1 se 999 tak hai aur usme **do ya teen digits** ho sakte hain.
- Hume position `p` par **ek** character chahiye, **1 se** ginkar.
- Agar pattern `p` se chhota hai, to **`-`** print karo.
- Nesting **das hazaaron** levels gehri ho sakti hai, isliye recursion nahi.
- Lambaiyan `2^64` paar kar sakti hain; hum unhe `2 · 10^18` par **cap** karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
char kthChar(const string& s, long long p) {
    // pass 1: with a stack, find each block's matching ']' and its decoded inside length
    // pass 2: walk from the left, skipping whole blocks by length, stepping into the one that holds p
}
```

Har line abhi nahi pata. Par ye pata hai ki do passes hain, aur dono me se koi bhi pattern nahi banata.

### Input ke baare me sawaal

- Kya code me koi block hi na ho, jaise `abc`? **Haan.**
- Kya block khaali ho sakta hai, jaise `3[]`? **Nahi.**
- Kya multiplier `0` ho sakta hai? **Nahi**, wo 1 se 999 tak hai.
- Kya multiplier me ek se zyada digit ho sakte hain? **Haan**: `12[a]` matlab baarah `a`.
- Saare codes milakar kitne lambe? **200000 characters.**
- `p` kitna bada ho sakta hai? **`10^18` tak.**

### Size ke baare me sawaal

- Decode hua pattern kitna lamba ho sakta hai? **Behad lamba.** `999[999[999[999[999[999[999[ab]]]]]]]` lagbhag `2 · 10^21` characters hai, `2^64 ≈ 1.8 · 10^19` se zyada.
- To kya exact lambaiyan 64 bits me rakh sakte hain? **Nahi.** Par zaroorat bhi nahi. Jo lambai kam se kam `2 · 10^18` hai wo "har `p` se lambi" hai, aur uske baare me hum bas yahi poochhte hain.

> **Note:** Capping hi wo trick hai jo badi lambaiyon ko surakshit banati hai. `CAP = 2 · 10^18` ke saath `min(true length, CAP)` rakho. Kyunki `p ≤ 10^18 < CAP`, capped lambai bhi "kya `p` andar hai?" ka sahi jawab deti hai. Aur jo sums aur products hum banate hain wo kabhi overflow nahi hote, jab tak guna se pehle check karein.

### Yahan "position" ka matlab kya hai?

Positions 1 se ginti hain, Meera ke border ke binduon ki tarah: pehla bindu position 1 hai, 0 nahi. To `abc` ke liye position 1 `a` hai aur position 3 `c`, aur position 4 hai hi nahi. Neeche ka har formula `p` ko 1-based rakhta hai. Jab remainder chahiye, hum ek pal ke liye 0-based par jaate hain aur wapas aate hain, jaisa tum dekhoge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2[ab]c, p = 4     ->  ab ab c       ->  b
```

**Kyun ye example?** Ye top level par do tarah ke tukde dikhata hai: ek block (lambai `2 · 2 = 4`) aur ek letter (lambai 1). Position 4 block ke andar hai, doosri copy ki position 2 par. Kyunki har copy same hai, block ki position 4 `ab` ki position 2 hai.

```text
3[x2[yz]], p = 9  ->  xyzyz xyzyz xyzyz   ->  y
```

**Kyun ye example?** Isme do baar neeche utarna padta hai. Bahar wale block ka andar `x2[yz]` hai, lambai 5. Position 9 ek copy ki position 4 hai. Copy ke andar `x` position 1 kha leta hai, aur `2[yz]` (lambai 4) ki position 3 `yz` ki position 1 hai, jo `y` hai.

```text
a2[b], p = 5      ->  abb               ->  -
```

**Kyun ye example?** Pattern me sirf 3 characters hain. End se bahar chale bina `-` kehne ke liye pehle total lambai nikaalni padti hai.

Haath se chalane ke liye hum pehla sample, teeno lines, lenge.

Kuch observations:

- `p` kahan girta hai ye jaanne ke liye hume har tukde ki sirf **lambai** chahiye, uske characters nahi.
- Block ki lambai uske andar ki lambai par nirbhar hai, jo uske andar ke blocks par nirbhar hai. **Sabse andar** ke blocks pehle khatam hone chahiye. Yahi LIFO hai: stack.
- Block ki saari copies ek jaisi hain. To "`L` lambai ki `k` copies me position `p`" matlab "ek copy me position `((p - 1) mod L) + 1`".
- Har neeche ka kadam code ke ek chhote hisse me jaata hai. To hum code ke kisi character ko kabhi do baar nahi dekhte.

### Brute force

Sabse seedha idea hai poore pattern ko partial strings ke stack se decode karna: `[` par ek nayi khaali string push karo, `]` par use pop karo, `k` baar dohraao aur neeche wali string me jodo.

```python
for c in s:
    if c is a digit:  k = k * 10 + digit
    elif c == "[":    push ("", k); k = 0
    elif c == "]":    part, mult = pop(); top += part * mult
    else:             top += c
answer = text[p - 1] if p <= len(text) else "-"
```

Chhote tests ke liye yahi hamara brute solution hai, aur codes samajhne ka achha tareeka hai. Par `999[999[999[a]]]` hi lagbhag `10^9` characters ki string banata hai, aur hamare bade codes `10^21` aur usse zyada characters ki strings. Koi computer unhe nahi rakh sakta.

Ek zyada chalaak dikhne wala idea: string store mat karo, bas use **chalo**. "Main kis block me hoon, aur kitni copies bachi hain" ka ek stack rakho, aur `p` tak pahunchne tak characters gino. Isme kam memory lagti hai, aur ye sahi hai. Par isme lagbhag `p` steps lagte hain, aur `p` `10^18` ho sakta hai. Ek arab steps per second par ye lagbhag 30 saal hain.

Dono ideas pattern ke characters par time lagaate hain. Hume aisa idea chahiye jo **code** ke characters par time lagaaye: zyada se zyada `2 · 10^5`.

### Optimal

**Pass 1: stack ke saath lambaiyan.** Code par ek baar left se right chalo. `cur` rakho, abhi ke level ki ab tak ki decode lambai, aur frames ka ek stack. Frame wo yaad rakhta hai jo block ke `]` aane par use khatam karne ke liye chahiye: `[` kahan tha, block se pehle level ki lambai, aur multiplier.

- **Digit:** `k = k * 10 + digit`. (Kai digit wale multipliers yahin bante hain.)
- **Index `i` par `[`:** `(i, cur, k)` push karo. Andar shuru karo: `cur = 0`, `k = 0`.
- **Letter:** `cur = cur + 1` (capped).
- **Index `i` par `]`:** `(o, before, mult)` pop karo. Ab `cur` andar ki decode lambai hai. `match[o] = i` aur `body[o] = cur` save karo. Jis level par wapas aaye uski lambai ab `before + mult · cur` hai (capped).

Ant me `cur` total lambai hai.

**Pass 2: character dhoondho.** Agar `p > total`, jawab `-`. Warna code ki shuruaat se ek index `i` ke saath chalo:

- **Letter:** agar `p == 1`, yahi letter jawab hai. Warna `p = p - 1` aur aage badho.
- **Block** `k[` jiska `[` `o` par hai: uska size `k · body[o]` (capped) hai.
  - Agar `p ≤ size`, jawab andar hai. `p = (p - 1) % body[o] + 1` karo aur `i = o + 1` par koodo, andar ka pehla character.
  - Warna poora block laangho: `p = p - size`, `i = match[o] + 1`.

Pass 2 me ye jaanne ki zaroorat nahi ki block ka andar kahan khatam hota hai: andar utarne ke baad jawab andar hone ki guarantee hai, to walk `]` tak pahunchne se pehle hi apna letter dhoondh leti hai. Doosre shabdon me, pass 2 kabhi `]` se milta hi nahi: jis `]` se wo mil sakta tha wo ya to ek jump se laanghe gaye block ka hai, ya us block ka jisme wo utra aur jiska jawab us `]` se pehle hai.

Python me pass 1 ye hai:

```python
for i in range(n):
    c = s[i]
    if c.isdigit():
        k = k * 10 + int(c)
    elif c == "[":
        stack.append((i, cur, k))
        cur = 0
        k = 0
    elif c == "]":
        o, before, mult = stack.pop()
        match[o] = i
        body[o] = cur
        cur = min(CAP, before + min(CAP, mult * cur))
    else:
        cur = min(CAP, cur + 1)
```

Python me `mult * cur` overflow nahi ho sakta, to `min` kaafi hai. C++ aur Java me minimum lene se pehle hi `mult * cur` overflow ho sakta hai, isliye references ek helper `capMul(k, len)` use karte hain jo pehle `len > CAP / k` check karta hai aur us case me `CAP` lautata hai.

Chalo pehle sample par ise haath se chalate hain.

Line 1, `2[ab]c`, `p = 4`:

```text
pass 1
i=0 '2'   k = 2
i=1 '['   push (1, 0, 2); cur = 0
i=2 'a'   cur = 1
i=3 'b'   cur = 2
i=4 ']'   pop (1, 0, 2): body[1] = 2, match[1] = 4, cur = 0 + 2*2 = 4
i=5 'c'   cur = 5                                    total = 5
pass 2    p = 4 <= 5
i=0       block 2[ at o=1, size 2*2 = 4, p = 4 <= 4: p = (4-1) % 2 + 1 = 2, i = 2
i=2 'a'   p != 1: p = 1
i=3 'b'   p == 1: answer b
```

Line 2, `3[x2[yz]]`, `p = 9`:

```text
pass 1
'3' '[' at 1    push (1, 0, 3); cur = 0
'x'             cur = 1
'2' '[' at 4    push (4, 1, 2); cur = 0
'y' 'z'         cur = 2
']' at 7        pop (4, 1, 2): body[4] = 2, cur = 1 + 2*2 = 5
']' at 8        pop (1, 0, 3): body[1] = 5, cur = 0 + 3*5 = 15     total = 15
pass 2    p = 9
block 3[ at o=1, size 15, p <= 15: p = (9-1) % 5 + 1 = 4, i = 2
'x'       p = 3
block 2[ at o=4, size 4, p <= 4: p = (3-1) % 2 + 1 = 1, i = 5
'y'       p == 1: answer y
```

Line 3, `a2[b]`, `p = 5`:

```text
pass 1    'a' cur = 1; block 2[b]: body = 1, cur = 1 + 2 = 3      total = 3
pass 2    p = 5 > 3: answer -
```

Chaar `]` band hue, teen baar block me utre, do letters mile aur ek `-`: output `b`, `y`, `-` expected wala hi hai.

> **Note:** Line 2 ka andar wala `]` dekho: wo frame `(4, 1, 2)` pop karta hai, jiska `before = 1` wo `x` hai jo **bahar wale block ke andar** andar wale block se pehle aaya. Har frame apne level ki lambai yaad rakhta hai, jo theek wahi hai jo recursive decoder ka call frame yaad rakhta. Stack, recursion ko khol kar likha gaya roop hai.

### Decode karne wala stack aur naapne wala stack, agal-bagal

Brute decoder aur pass 1 ko saath dekhna madad karta hai, kyunki pass 1 wahi decoder hai jisme har string ki jagah uski lambai hai:

| event | decoding stack | measuring stack |
|---|---|---|
| letter `c` | top string me `c` jodo | `cur` me 1 jodo |
| `[` with multiplier `k` | nayi khaali string aur `k` push karo | `(o, cur, k)` push, `cur = 0` |
| `]` | `part` pop, neeche `part * k` jodo | pop, `cur = before + k * cur` |
| end | neeche wali string pattern hai | `cur` lambai hai |

Left column ko poore pattern ki memory chahiye. Right column ko har khule block ka ek number. Dono same kram me same pushes aur pops karte hain. Agar tumne pehle decoder likha hai, to pass 1 uska ek chhota sa badlaav hai.

### Stack apni sabse gehri jagah par

`2[a3[b2[c]]]` lo aur aakhri `c` padhte hi ruko:

```text
stack (bottom to top)        meaning
(1, 0, 2)                    outer block opened at index 1, nothing before it, 2 copies
(4, 1, 3)                    middle block at index 4, 'a' before it in its level, 3 copies
(7, 1, 2)                    inner block at index 7, 'b' before it in its level, 2 copies
cur = 1                      'c' read inside the inner block
```

Ab teen `]` aate hain. Pehla `(7, 1, 2)` pop karta hai: andar wala body 1, uska level `1 + 2 · 1 = 3` banta hai (`bcc`). Doosra `(4, 1, 3)` pop karta hai: beech wala body 3, level `1 + 3 · 3 = 10` (`a` aur teen `bcc`). Teesra `(1, 0, 2)` pop karta hai: bahar wala body 10, total `2 · 10 = 20`. Har frame theek utni der rukta hai jitni der uska block khula hai, aur sabse andar wala pehle khatam hota hai. Yahan stack sahi auzaar hone ki poori wajah yahi hai.

**Ye sahi kyun hai?** Pass 1 har block ke andar ki exact decode lambai nikaalta hai (ya cap, agar wo kam se kam `2 · 10^18` ho), kyunki block tabhi khatam hota hai jab uske andar ka sab khatam ho chuka ho, aur stack har `]` ko uske apne `[` ka frame deta hai. Pass 2 ek tathya sach rakhta hai: "jawab, index `i` se shuru hone wale aur abhi ke level ke ant tak ke `s` ke decode text ka `p`-va character hai". Jo letter jawab nahi hai wo aage se ek character hatata hai. Jo block position `p` nahi rakhta wo aage se `size` characters hatata hai. Jo block use rakhta hai wo `k` ek jaisi copies hai, to usme position `p` pehli copy me position `(p - 1) % L + 1` hai, jo `o + 1` se shuru hoti hai. Har kadam tathya ko sach rakhta hai, aur walk us letter par khatam hoti hai jahan `p` 1 hai.

**Cap surakshit kyun hai?** Capped lambai `C` ka matlab hai "asli lambai kam se kam `2 · 10^18` hai". Pass 2 me `p` hamesha zyada se zyada `10^18` hai. To jab block ka size capped ho, `p ≤ size` sach hai, aur asli size ke liye bhi sach hai: koi galti nahi. Jab `body[o]` capped ho, `(p - 1) % body[o] + 1 = p`, aur asli body (aur bhi lambi) ke liye bhi `p`. To har faisla wahi hai jo exact lambaiyon se hota.

#### Ek galat mod: ek-digit multipliers

Bahut se decoders multiplier ko "`[` se pehle ka character" padhte hain. `3[ab]` ke liye ye chalta hai. `12[a]b` ke liye ye `2` padhta hai, to pattern `aab` ban jaata hai aur position 13 `b` ki jagah `-` deti hai. `100[ab]` ke liye ye `0` padhta hai. **Seekh: `k` ko digit-digit banao, `k = k * 10 + digit`, aur har `[` ke baad 0 karo.**

#### Ek galat mod: koi cap nahi

Bina cap ke lambaiyan 64-bit numbers me rakhi jaati hain aur ghoom jaati hain. 70 levels wale `2[2[...2[q]...]]` ki asli lambai `2^70` hai, par 64-bit unsigned lambai 64 baar dugni hone ke baad 0 ban jaati hai. Phir pass 2 ko 0 size ke blocks dikhte hain, wo 0 body lambai se bhaag karta hai, ya maujood position ke liye `-` kehta hai. **Seekh: jab koi value bina seema badh sakti ho, tay karo ki tumhe uske baare me asal me kya jaanna hai. Yahan sirf "`p` se badi hai ya nahi", to cap kaafi hai.**

#### Ek galat mod: `(p - 1) % L + 1` ki jagah `p % L`

Yahan positions 1 se shuru hoti hain. `L` lambai ki copy me position `L` aakhri character hai. `p % L` use 0 bana deta hai, ek aisi position jo hai hi nahi, aur walk ko kabhi `p == 1` nahi milta. Surakshit nuskha: 0-based me badlo (`p - 1`), remainder lo, aur wapas badlo (`+ 1`). **Seekh: 1-based position ka remainder lete waqt 0-based se hokar jao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya multiplier apne saare digits se banta hai aur `[` ke baad reset hota hai? Haan.
- Kya har frame `[` ka index, usse pehle ki lambai, aur multiplier rakhta hai? Haan.
- Kya har lambai capped hai, aur kya `capMul` guna se pehle check karta hai? Haan.
- Kya pass 2 se pehle `p > total` check hota hai? Haan, to pass 2 ko hamesha letter milta hai.
- Kya block me utarne ka kadam `p = (p - 1) % body + 1` hai? Haan.
- Kya kahin recursion nahi hai? Haan: pass 1 me ek explicit stack, aur pass 2 me ek saada loop. JavaScript me lambaiyan `BigInt` hain, kyunki wo `2^53` se bahut aage jaati hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: strings ki jagah lambaiyan, cap, aur modulo wala kadam.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Frames har `]` ko apni lambai ke saath block band karte, har block me naye `p` ke saath utarte, aur har mile letter ko dikhate hain.

[[visual:rangoli-code-dry-run]]

### Time complexity kya hai?

Pass 1 code ke har character ko ek baar dekhta hai, aur har `[` ek baar push aur pop hota hai. Pass 2 sirf aage badhta hai, ya block me (aage) ya usse paar (aage) koodta hai, to wo bhi har character ko zyada se zyada ek baar dekhta hai. Time complexity har code ke liye `O(|s|)` aur kul `O(N)` hai, jahan `N ≤ 2 · 10^5`. Ye `p` ya decode lambai par bilkul nirbhar nahi.

### Space complexity kya hai?

Arrays `match` aur `body` me code ke har character ka ek cell hai, aur stack har khule block ka zyada se zyada ek frame rakhta hai. To `O(|s|)`. 50000 levels gehre code me sabse ooncha hone par 50000 frames hote hain, jo heap ke liye kuch nahi, jabki recursive decoder call stack par 50000 call frames rakhta.

### Dilchasp observations

- Jo stack pass string ko **decode** karta hai, wahi use **naap** bhi sakta hai. "String jodo" ko "lambai jodo" se, aur "`k` baar dohraao" ko "`k` se guna karo" se badlo.
- Jawab sirf top level se ek letter tak ke ek raaste ki lambaiyon ke modulo `p` par nirbhar hai. Baaki saare blocks akele numbers ki tarah laanghe jaate hain.
- Cap `2 · 10^18` sabse bade `p` ka dugna hai. `10^18` se upar koi bhi number chalta; ye sums ko `2^63` se neeche bhi rakhta hai, kyunki `CAP + CAP = 4 · 10^18 < 9.2 · 10^18`.
- Agar ek hi code ke liye kai positions poochhi jaayein, to pass 1 ek baar hota hai aur har sawaal par sirf pass 2 chalta hai.

### Aam galtiyan

- Decode hui string banana: turant memory khatam.
- Pattern ko character-character chalna: lagbhag `p` steps.
- Multiplier ka sirf ek digit padhna.
- Lambaiyon ko overflow hone dena, ya C++ aur Java me cap check se pehle guna karna.
- `(p - 1) % L + 1` ki jagah `p % L`.
- `p > total` check bhool jaana, to pass 2 code ke end se bahar chala jaata hai.
- 50000 nested blocks par recursive decoder: C++ aur Java me stack overflow, aur Python me recursion error.

### Hamare tests kaun se edge cases check karte hain

Bina blocks ke codes, ek akela letter, 1 wale multipliers, do-digit aur teen-digit multipliers (zero digit wale `100` samet), copy ke aakhri character wali positions, poore pattern ka bilkul aakhri character aur usse ek aage, aakhri position ke saath `2[` ke das levels, `2[` ke 70 levels (lambai `2^70`, `2^64` se aage), `999[` ke saat levels (lambai lagbhag `2 · 10^21`), lagbhag 50000 gehri chains, agal-bagal bahut se blocks, aur ek saath 10000 chhote codes.

### Ek lamba haath ka run: blocks laanghna

Sample kabhi koi block nahi laanghta, to yahan ek hai jo laanghta hai. Code `x3[y]z2[w]`, `p = 7`. Pass 1 dono blocks ke liye `body = 1` aur total `1 + 3 + 1 + 2 = 7` deta hai.

```text
'x'           p = 7 -> 6
block 3[y]    size 3, p = 6 > 3: skip it, p = 3, jump past its ']'
'z'           p = 3 -> 2
block 2[w]    size 2, p = 2 <= 2: p = (2-1) % 1 + 1 = 1, step in
'w'           p == 1: answer w
```

Laanghna hi wo jagah hai jahan `match` apni jagah kamaata hai: iske bina hume `3[y]` ke andar se chalkar dhoondhna padta ki wo kahan khatam hota hai, aur andar gehre blocks ke saath wo walk lambi ho sakti thi. `match` ke saath laanghna ek jump hai.

### Khud test karo: ek stress test

Pass 2 par bharosa karne se pehle use bahut se chhote random codes par brute decoder se milao: 1 se 4 tak ke multipliers, zyada se zyada teen levels, aur 1 se lambai plus 2 tak har `p`. Jab outputs alag hon, to code itna chhota hota hai ki do columns `p` aur `i` ke saath trace ho jaaye. Do jagahon ko khaas tests chahiye. Pehli, har wo `p` jo body lambai ka multiple hai (copy ka aakhri character), kyunki wahin `p % L` galat hota hai. Doosri, do-digit multiplier wala code, kyunki wahin ek-digit parsing galat hoti hai. Hamare edge tests dono jaan-boojh kar rakhte hain, taaki galat solution ek chhote, padhne layak test par jaldi fail ho.

### Har language me kya badalta hai

Paanchon references me idea same hai, par number types nahi. Python me integers kabhi overflow nahi hote, to cap sirf numbers chhote rakhne aur code ko baakiyon jaisa rakhne ke liye hai. C++ aur Java me `long long` aur `long` lagbhag `9.2 · 10^18` tak rakhte hain, to `2 · 10^18` ka cap do capped values ke ek jod ki jagah chhodta hai, aur guna check `len > CAP / k` se surakshit hai. C me wahi helper haath se likha hai. JavaScript me `Number` sirf `2^53 ≈ 9 · 10^15` tak exact hai, isliye lambaiyan aur `p` `BigInt` values hain; code `p` ko `BigInt(...)` se padhta hai aur `1n` se compare karta hai.

### Tests kaise bane

Generator khule blocks ke explicit stack ke saath codes likhta hai, taaki bina recursion 50000 levels gehri chains bana sake. Iske modes hain: chhote patterns (taaki brute force unhe check kar sake), random mix, 10 se 999 tak ke bade multipliers, gehri chains, aur sibling blocks ki chaudi lines. Har code ke liye wo capped lambai pass 1 ki tarah hi nikaalta hai aur phir `p` chunta hai: aam taur par andar, kabhi bilkul aakhri character, kabhi 1, aur kabhi end se theek aage. Bade aur gehre modes me `p` aam taur par `[1, min(length, 10^18)]` ke upar wale aadhe me hota hai, jahan character-character walk ka time khatam ho jaata hai.

### Khud jaancho

Upar wala `2[a3[b2[c]]]` lo (total lambai 20, pattern do baar `abccbccbcc` hai) aur sirf pass 2 se haath se ye dhoondho:

```text
p = 7     ->  c
p = 11    ->  a
p = 21    ->  -
```

`p = 7` ke liye: bahar wala block use rakhta hai, 10 lambai ki copy me `p` 7 hi rehta hai; `a` ek khata hai, to `p = 6`; beech wala block (size 9) use rakhta hai, `p = (6 - 1) % 3 + 1 = 3`; `b` ek khata hai, `p = 2`; andar wala block (size 2) use rakhta hai, `p = (2 - 1) % 1 + 1 = 1`; letter `c` hai. `p = 11` ke liye: `(11 - 1) % 10 + 1 = 1`, copy ka pehla letter, `a`. `p = 21` ke liye: total 20 hai, to pass 2 shuru hone se pehle hi `-`.

### Wahi walk, recursive roop me

Tulna ke liye, recursive function ke roop me pass 2 `find(level, p)` hota: is level ke tukdon par chalo; tukdon ko lambai se laangho; jab koi block `p` rakhe, `find(inside of that block, (p - 1) % body + 1)` lautao. Dhyaan do ki recursive call function ka **aakhri** kaam hai. Aisi "tail call" ko wapas aane ke liye koi frame nahi chahiye, isiliye hamara loop bas `i` aur `p` reset karke aage chal sakta hai, pass 2 me bina kisi stack ke. Pass 1 alag hai: block band hone ke baad bahar wale level ka kaam baaki hai (`before` jodna), isliye use asli frames chahiye, aur stack unhe rakhta hai.

### Interview follow-ups

- "Decode hui string print karo, wo chhoti hone ki guarantee hai." Tab partial strings ke stack wala brute force hi jawab hai; batao ki tum parts ki list rakh kar join karte ho, loop me `+=` nahi.
- "Ek code ke liye kai positions ka jawab do." Pass 1 ek baar karo; har sawaal ek pass 2, `O(|s|)`. Thodi aur mehnat se, har block ke liye uske bachchon ki lambaiyon ke prefix sums rakho aur binary search karo; tab ek sawaal `O(depth · log)` ka hai.
- "Gino ki letter `a` kitni baar aata hai." Lambaiyon ki jagah har letter ki ginti ke saath pass 1: `]` par har ginti ko `k` se guna karo.
- "Blocks ke andar uppercase letters ya digits allow karo." Digits code ko dohre matlab wala bana denge; poochho ki multiplier kaise pehchana jaata hai.
- "Ise recursive tareeke se karo." Uthle codes ke liye theek; 50000 levels ke liye explicit stack samjhao, ya recursion ko bade stack wale thread me chalao.

**Reflection ek naye idea ko purane se jodta hai: lesson ka bracket-matching stack har `[` ko uske `]` se jodta hai; yahan har jodi ek number bhi rakhti hai, apni decode lambai, aur stack andar ke numbers bahar ke blocks tak pahunchata hai. Banane ki jagah naapna hi ek namumkin string ko kuch laakh steps me badal deta hai.**
