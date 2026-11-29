## Samasya

**Do raffle tickets ko unke digits ke sum se compare kiya jaata hai. Har jode ke liye `FIRST`, `SECOND` ya `EQUAL` print karo, aur iske liye function `digitSum(n)` likho jise dono tickets ke liye bulaoge.**

```text
Input        Output
3            EQUAL
42 15        SECOND
1000 9       FIRST
381 29
```

Jode 1 me dono digit sums 6 hain. Jode 2 me 1000 ka digit sum 1 hai aur 9 ka digit sum 9, isliye doosra ticket jeetta hai, jabki uska number chhota hai. Jode 3 me 12, 11 ko hara deta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan "ticket kitna bada ho sakta hai?" wala sawaal data type tay karta hai, aur galat data type tumhare logic ke chalne se pehle hi program tod deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume tickets ke `t` **jode** milte hain, har line me ek joda.
- Har ticket ka hume **digit sum** chahiye, khud number nahi.
- Hum **dono digit sums** ki tulna karte hain aur **teen shabdon** me se ek print karte hain: `FIRST`, `SECOND` ya `EQUAL`.
- Samasya **ek function** maangti hai, `digitSum`, aur hum use har jode ke liye **do baar** bulaate hain. Yahi asli seekh hai: digit wala loop ek baar likho, kai baar use karo.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int digitSum(long long n) {
    // return the sum of the digits of n
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek bada poora number), bahar kya aata hai (ek chhota poora number), aur `main` ise `a` ke liye aur `b` ke liye bulayega.

### Tickets ke baare me sawaal

- Kya ticket 0 ho sakta hai? **Nahi**. Sabse chhota ticket 1 hai.
- Ticket kitna bada ho sakta hai? **10^18 tak.** Khud 10^18 me 19 digits hain.
- Kya ye 32-bit `int` me aata hai? **Nahi**. `int` 2147483647 par ruk jaata hai, lagbhag 2·10^9. Hume C aur C++ me `long long` aur Java me `long` chahiye. JavaScript me `Number` sirf 2^53 tak exact hai, isliye hum tickets ko `BigInt` ki tarah padhte hain.
- Digit sum kitna bada ho sakta hai? **Zyada se zyada 162**, atharah 9s ke liye. To `digitSum` ka **jawab** aaram se `int` me aa jaata hai. Sirf **parameter** bada hona chahiye.

> **Note:** Yahan ek hi function me do alag size rehte hain: bahut bada input aur bahut chhota output. Dono ka type alag-alag socho.

### Output ke baare me sawaal

- Agar digit sums barabar hon to? **`EQUAL` print karo.**
- Kya sums print karne hain? **Nahi**, sirf shabd.
- Har jode ke liye ek line, input ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
381 29   ->  12 vs 11  ->  FIRST
```

**Kyun ye example?** Ye seedha case hai: sums alag hain, aur pehla jeetta hai. Ye itna chhota hai ki dimaag me hi jod sakte hain.

```text
1000 9   ->  1 vs 9    ->  SECOND
```

**Kyun ye example?** Bada number haar jaata hai. Ye dikhata hai ki `a` aur `b` ko seedha compare nahi karna, aur 1000 ke zero kuch nahi jodte.

```text
5 14     ->  5 vs 5    ->  EQUAL
```

**Kyun ye example?** Ek digit wala ticket, do digit wale ticket ke saamne, aur sum barabar. Jo code pehla digit bhool jaata hai, wo ticket 5 ke liye 0 nikaalta hai aur galat shabd print karta hai.

`digitSum` ko haath se chalane ke liye hum 381 lenge. Isme teen alag digits hain, to har digit ko judte hue dekh sakte hain.

Kuch observations:

- `n % 10` se `n` ka **aakhri digit** milta hai. 381 ke liye ye 1 hai.
- `n / 10` (poore number wala division) **aakhri digit hata deta hai**. 381, 38 ban jaata hai.
- Agar ye do kadam baar-baar karein, to har digit right se left tak aata hai, aur aakhri digit ke baad `n` 0 ho jaata hai.
- `d` digits wale number ko `d` round chahiye, to 10^18 ko bhi sirf 19 round chahiye.

### Brute force

Digits ka sum tum S1 me pehle hi `main` ke andar likh chuke ho. Sabse seedha idea ye hai ki wahi loop **do baar** likho, har ticket ke liye ek:

```python
sa = 0
while a > 0:
    sa += a % 10
    a //= 10
sb = 0
while b > 0:
    sb += b % 10
    b //= 10
```

Ye sahi hai. Par dono loops ek doosre ki copy hain. Agar ek me bug mila, to doosre ko theek karna yaad rakhna padega. Aur agar stall baad me teen tickets compare kare, to teesri copy chahiye.

### Optimal

Chalo loop ko ek function me daalte hain aur use do baar bulaate hain. **Key insight: function ek aisa loop hai jo ek baar likha jaata hai aur naam se bulaya jaata hai; har call ko apna `n` aur apna `total` milta hai.**

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
```

Chalo 381 par haath se chalate hain, pehle round se shuru karke:

- `n = 381`: kya `381 > 0`? Haan. `total = 0 + 1 = 1`, aur `n` 38 ban jaata hai.
- `n = 38`: kya `38 > 0`? Haan. `total = 1 + 8 = 9`, aur `n` 3 ban jaata hai.
- `n = 3`: kya `3 > 0`? Haan. `total = 9 + 3 = 12`, aur `n` 0 ban jaata hai.
- `n = 0`: kya `0 > 0`? Nahi. Loop khatam aur hum 12 lautate hain.

Phir `main` yahi 29 ke liye karta hai, 11 paata hai, dekhta hai ki `12 > 11`, aur `FIRST` print karta hai.

> **Note:** `digitSum` ke andar `n` badalne se `main` ka `a` nahi badalta. Function value ki apni copy par kaam karta hai. Isiliye hum ise `a` par bula kar bhi baad me `a` ko print ya dobara use kar sakte hain.

Ek galat raasta jo dekhna chahiye: loop ko `while n > 9` likh do. Ye sahi lagta hai, kyunki "ek digit wala number to ho gaya". Par 381 par chalao: ye 1 jodta hai, phir 8, aur jab `n` 3 hota hai to ruk jaata hai, kyunki `3 > 9` false hai. 3 kabhi nahi judta, to ye 12 ki jagah 9 lautata hai. Ticket 5 par ye kuch nahi jodta aur 0 lautata hai. **Seekh: loop ke baad dekho ki `n` me kya bacha hai. Agar kuch bacha hai, to loop ek round pehle ruk gaya.**

Doosra galat raasta: loop sahi rakho, par parameter `int n` likh do. C++ me call `digitSum(a)` phir bhi compile hoti hai, par 4294967296 jaisa ticket 32 bits me fit hone ke liye kat jaata hai, aur function kisi aur number ke digits jodta hai. **Seekh: bada value function ke andar tak bada rehna chahiye, sirf `main` me nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `digitSum` ka parameter `long long` / `long` hai (ya JavaScript me `BigInt`)? Haan.
- Kya loop **`n > 0` tak** chalta hai, taaki pehla digit bhi jude? Haan.
- Kya `total` function ke **andar** 0 se shuru hota hai, taaki har call nayi shuruaat kare? Haan.
- Kya dono sums barabar hone par `EQUAL` print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam loop ki condition aur types ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har jode ke dono digit sums, aur kaunsa shabd print hua.

[[visual:ticket-sum-dry-run]]

### Time complexity kya hai?

`digitSum` har digit ke liye ek baar chalta hai, aur ticket me zyada se zyada 19 digits hain, to har call asal me `O(1)` hai. Har jode me do calls, to kul time complexity `O(t)` hai, ya agar `d` digits gino to `O(t · d)`.

### Space complexity kya hai?

`O(1)` extra: function sirf `n` aur `total` rakhta hai. Output ka text `O(t)` characters hai.

### Dilchasp observations

- Number ka size aur uske digit sum ka size bahut alag hain. 19 digit wale ticket ka digit sum zyada se zyada 162 hai.
- Kyunki har call ka apna `total` hai, hum `digitSum` ko jitni baar chahein bula sakte hain, haath se kuch reset nahi karna padta.
- `n % 10`, `n / 10` wala loop ek auzaar hai jo tum phir use karoge: number ulta karne, digits ginne, ya palindrome jaanchne me.

### Aam galtiyan

- `while n > 0` ki jagah `while n > 9`: pehla digit kabhi nahi judta.
- C++ ya Java me `int` parameter ya `int` me padhna: 2147483647 se bade tickets galat sum dete hain, ya `Integer.parseInt` crash ho jaata hai.
- Digit sums ki jagah seedha `a` aur `b` compare karna.
- JavaScript me tickets ko `Number` se padhna: 2^53 ke upar aakhri digits kho jaate hain.

### Edge cases jo hamare tests jaanchte hain

Ek digit wale tickets, bahut saare zero wale tickets, sabse bada ticket 10^18, atharah 9s (digit sum 162), 2^31 aur 2^32 ke aas-paas ki values, aise jode jo sirf pehle digit me alag hain, aise jode jinke digits wahi hain par alag kram me, aur lambe tickets ke 10,000 jode.

### Interview follow-ups

- "Kya `n` badle bina digit sum nikaal sakte ho?" Pehle use ek local variable me copy karo; asal me parameter pehle se hi ek copy hai.
- "Digits tab tak jodte raho jab tak ek digit na bache. Kya milega?" Jab tak result 9 se bada hai, `digitSum` ko baar-baar bulao.

**Reflection naye idea ko purane se jodta hai: S1 ka digit wala loop bilkul nahi badla; use function me daalne se wo dobara use hone layak bana, aur uske types ek aisa faisla ban gaye jo ek hi baar likha jaata hai.**
