## Samasya

**Har code `x` me theek 32 bits hain, aage ke zeros bhi. Unka kram ulto, taaki bit `i` bit `31 - i` par jaaye, aur naya number print karo.**

```
Input:
2
1
13

Output:
2147483648
2952790016
```

Code 1 matlab 31 zeros aur uske baad bit 0 par akela 1. Ulatne par wo 1 bit 31 par baithta hai, to jawab `2^31 = 2147483648` hai. Code 13 neeche ke sire par `1101` hai. Ulatne par `1011` upar baithta hai, bits 31 se 28 par, aur uske baad 28 zeros: `2^31 + 2^29 + 2^28 = 2952790016`.

## Samasya samjho

Turant code par mat koodo. "Ulatna" shabd aasaan lagta hai, aur isiliye isme galti karna aasaan hai. Chalo pakka karte hain ki kya ulta jaata hai.

Bits **0 se gine jaate hain** (sabse neeche, keemat 1) **31 tak** (sabse upar, keemat `2^31`). Tiffin ki strip par hamesha **poore 32 nishaan** hote hain, aage ke khaali wale bhi. Strip ulatne se:

- bit 0 bit 31 par,
- bit 1 bit 30 par,
- ...,
- bit `i` bit `31 - i` par,
- ...,
- bit 31 bit 0 par jaata hai.

Sabse zaroori detail, bold me: **aage ke zeros bhi hissa lete hain.** Code 13 sirf `1101` nahi hai. Wo `00000000 00000000 00000000 00001101` hai, aur uska ulta `10110000 00000000 00000000 00000000` hai. Agar tum sirf `1101` ko `1011` me ulatte ho to 11 milta hai, jo galat hai.

Baaki details jo output tay karti hain:

- **Jawab ek 32-bit unsigned number hai,** 0 se 4294967295 tak. Har odd code me bit 0 set hai, to uske jawab me bit 31 set hai, jo `2^31 - 1` se upar hai.
- **Do baar ulatne se code wapas milta hai.** Apne program ke liye ye kaam ka self-check hai.
- **Kuch codes nahi badalte:** 0, saare ones, aur har wo code jo dono siron se same padha jaata hai.

Hal ka dhaancha, hal jaanne se pehle:

```
for each code x:
    y = 0
    for each position i from 0 to 31:
        put bit i of x at position 31 - i of y
    print y
```

Sabse accha code abhi nahi pata, par ye theek pata hai ki har bit ko kya karna hai.

> **Note:** Interview me har reverse problem ke liye poochho "value kitne bits chaudi hai?". 8 bits ulatna, 32 bits ulatna aur "sirf use hue bits" ulatna ek hi number ke 3 alag jawab dete hain.

### Input ke baare me sawaal

- Kitne codes? **1 se 5 · 10^4 tak.**
- Code kitna bada? **0 se 2^32 - 1 = 4294967295 tak.**
- Kya wo `int` me aata hai? **Nahi.** Signed 32-bit `int` 2147483647 par ruk jaata hai. C++ me `uint32_t` use karo. Java me `long` padho; phir 32 bits `int` me rakh sakte ho agar `>>>` se shift karo aur unsigned print karo.
- Kya code 0 ho sakta hai? **Haan.** Uska ulta 0 hai.

### Output ke baare me sawaal

- Kya jawab code se bahut bada ho sakta hai? **Haan.** 1 banta hai 2147483648.
- Kya chhota ho sakta hai? **Haan.** 2147483648 banta hai 1.
- Kya wo unique hai? **Haan.**

Chhote sawaal, par inme se 2 code ki shakal tay karte hain: saare 32 bits gino, aur sab kuch unsigned rakho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `1, 13` → `2147483648, 2952790016`.

**Kyun ye example?** 1 nishaan wala sabse chhota code hai, aur jawab turant dikhata hai ki aage ke zeros gine gaye ya nahi: wo `2^31` hona chahiye, 1 nahi. 13 me kai bits hain, to hum unke andar kram palatte dekh sakte hain, `1101` se `1011`.

**Example 2:** `0, 4294967295, 2147483648` → `0, 4294967295, 1`.

**Kyun ye example?** 0 aur saare ones khud apna ulta hain. `2147483648` me sirf bit 31 hai, jise bit 0 par aana chahiye. Jo loop 32 ki jagah 31 baar chalta hai wo bit 31 kabhi nahi padhta aur yahan 0 print karta hai.

**Example 3:** `6, 65535, 2863311530` → `1610612736, 4294901760, 1431655765`.

**Kyun ye example?** 65535 neeche ke 16 bits hain, aur uska ulta upar ke 16 bits. `2863311530` = `1010...10`, har odd bit; kyunki `i` odd ho to `31 - i` even hai, uska ulta har even bit hai, `0101...01 = 1431655765`. Ye patterns check karte hain ki har bit, sirf neeche wale nahi, sahi jagah jaata hai.

Chalo code 13 par bit 0 se shuru karte hain aur jawab haath se banate hain. Idea: `x` ke bits bit 0 se upar ki taraf padho, aur har ek ko `y` me daayein se dhakelo, har baar `y` ko left shift karke. Jo bit sabse pehle andar jaata hai wo sabse zyada shift hota hai, 31 baar, to wo bit 31 par khatam hota hai.

- `i = 0`: 13 ka bit 0 1 hai. `y = (0 << 1) | 1 = 1`.
- `i = 1`: bit 1 0 hai. `y = (1 << 1) | 0 = 2` (binary `10`).
- `i = 2`: bit 2 1 hai. `y = (2 << 1) | 1 = 5` (`101`).
- `i = 3`: bit 3 1 hai. `y = (5 << 1) | 1 = 11` (`1011`).
- `i = 4` se `31`: saare bits 0 hain. Har round sirf `y` ko left shift karta hai: 28 aur shifts.

`i = 3` ke baad hamare paas `1011` hai, jo 13 ke 4 bits ulte hain. 28 extra shifts code ke aage ke zeros hain, jo ab peeche hain. `11 · 2^28 = 2952790016`. Yahi jawab hai.

Observations:

- **Loop theek 32 baar chalna chahiye.** Har round 1 bit rakhta hai. Jaldi rukna, jaise `x` ke 0 hone par, aage ke zeros gira deta hai.
- **Har round 1 shift aur 1 OR hai.** Ye sasta hai: har code ke 32 round.
- **Ulatna positions ki ek fixed adla-badli hai.** Bit `i` hamesha `31 - i` par jaata hai, value kuch bhi ho. To hum masks se kai bits ek saath hila sakte hain, jaise humne padosi bits badle the.
- **Do baar ulatne se `x` wapas milta hai.** Isse hum test kar sakte hain.

### Brute force

Sabse seedha tareeka string use karta hai.

```
for each code x:
    s = x written in binary with exactly 32 digits (leading zeros added)
    reverse s
    y = s read back as a binary number
    print y
```

Ye saaf sahi hai, bas string me sach me 32 digits hone chahiye. Kai bhashayein binary bina aage ke zeros ke print karti hain (Python me `bin(13)` `0b1101` hai), to padding wo 1 kadam hai jo bhoolna nahi hai.

Kya ye bahut dheema hai? 32 characters ki string banana, ulatna aur padhna har code par lagbhag 100 kadam hain, to `5 · 10^4` codes ke liye lagbhag `5 · 10^6` kadam. Ye theek hai. Yahan brute force bahut dheema nahi, bas ghoom-ghaam kar hai: wo bits ki duniya chhodta hai, string banata hai, aur wapas aata hai. Yahi hamara checker hai, `brute.py`.

> **Note:** Jab atak jao to string me badalna accha pehla jawab hai, kyunki use check karna aasaan hai. Phir use behtar karo. Interviewer aksar agla sawaal poochhta hai: "kya sirf bit operations se kar sakte ho?"

### Optimal

**Tareeka 1: 32 kadam ka loop.** Ise hum haath se chala chuke hain.

```
y = 0
for i = 0 to 31:
    y = (y << 1) | ((x >> i) & 1)
```

`(x >> i) & 1` `x` ka bit `i` padhta hai. `y << 1` neeche jagah banata hai, aur `| bit` bit wahan rakhta hai. 32 round ke baad pehle padha gaya bit, bit 0, 31 jagah upar bit 31 tak pahunch chuka hai, aur aakhir me padha gaya bit, bit 31, bit 0 par baitha hai. Yahi theek `i → 31 - i` hai. Har code O(32), seedha, aur is problem ke liye kaafi tez.

**Tareeka 2: badlaav ke 5 round.** Ye ek saaf idea hai jisme loop nahi chahiye. Pehle 8 bits `abcdefgh` dekho:

- Padosi bits badlo: `ab cd ef gh` → `ba dc fe hg`.
- Padosi jodiyan badlo: `badc fehg` → `dcba hgfe`.
- 4 ke 2 aadhe hisse badlo: `dcbahgfe` → `hgfedcba`.

3 round, aur 8 bits ulat gaye. 32 bits ke liye 5 round chahiye: 1, 2, 4, 8 aur 16 bits ke blocks badlo. Har round 1 mask use karta hai jo blocks ki har jodi ka neeche wala block chunta hai:

```
y = ((y >> 1)  & 0x55555555) | ((y & 0x55555555) << 1)    // blocks of 1 bit
y = ((y >> 2)  & 0x33333333) | ((y & 0x33333333) << 2)    // blocks of 2 bits
y = ((y >> 4)  & 0x0F0F0F0F) | ((y & 0x0F0F0F0F) << 4)    // blocks of 4 bits
y = ((y >> 8)  & 0x00FF00FF) | ((y & 0x00FF00FF) << 8)    // blocks of 8 bits
y = (y >> 16) | ((y & 0x0000FFFF) << 16)                   // the 2 halves
```

Masks hex me padhna aasaan hai. `5` = `0101`: har doosra bit. `3` = `0011`: har doosri jodi. `0F` = `00001111`: 4 ka har doosra group. `00FF` har doosra byte hai, aur `0000FFFF` neeche ka aadha. Har line me daayan hissa neeche ke blocks leta hai aur unhe upar le jaata hai; baayan hissa sab kuch neeche le jaata hai aur sirf wahi rakhta hai jo neeche ke blocks me girta hai. Pehli line theek `swap-neighbour-bits` wala padosi badlaav hai.

Chalo code 1 ko 5 round se chalate hain. Uska akela bit bit 0 se shuru hota hai:

- round 1: bit 0 1 upar bit 1 par jaata hai, `y = 2`.
- round 2: bit 1 neeche wali jodi me hai, 2 upar bit 3 par jaata hai, `y = 8`.
- round 3: bit 3 4 ke neeche wale group me hai, 4 upar bit 7 par jaata hai, `y = 128`.
- round 4: bit 7 neeche wale byte me hai, 8 upar bit 15 par jaata hai, `y = 32768`.
- round 5: bit 15 neeche wale aadhe me hai, 16 upar bit 31 par jaata hai, `y = 2147483648`.

Kul `1 + 2 + 4 + 8 + 16 = 31` jagah: bit 0 se bit 31 tak. Sahi.

**Ye sahi kyun hai?** Position `i` ko 5 binary digits me likho. Round 1 har position ka sabse neeche wala digit palatta hai (bit 0 ↔ 1, 2 ↔ 3, ...). Round 2 doosra digit palatta hai, round 3 teesra, aur aise hi. Saare 5 round ke baad `i` ka har digit palat chuka hai, aur 0 se 31 ke number ke saare 5 digits palatne se `31 - i` milta hai. To bit `i` `31 - i` par girta hai.

Ab lalchaane wale galat raaste.

**Galat raasta 1: `x` 0 hone tak loop.** `while (x > 0) { y = (y << 1) | (x & 1); x >>= 1; }` kisi number ke "digits" ulatne ka jaana-maana tareeka hai, aur kaagaz par sahi lagta hai. **Lekin ye galat jawab hai!** Code 13 ke liye ye 4 round ke baad ruk jaata hai aur 11 print karta hai, kyunki 28 aage ke zeros ko kabhi unke round nahi milte. Seekh: jab chaudai fixed ho, to round ki ginti bhi fixed hai, 32, value kuch bhi ho.

**Galat raasta 2: 31 round.** Aadat se `i < 31` ya `i <= 30` likhne se 1 round kho jaata hai. Har bit 1 jagah neeche girta hai, `30 - i` par, aur code ka bit 31 kabhi padha nahi jaata. Code `2147483648` 0 print karta hai. Ginti check karo: positions 0 se 31, yaani 32 positions.

**Galat raasta 3: Java me signed `int` print karna.** Bits sahi hain, par jab jawab ka bit 31 set ho (har odd code), Java `int` ko negative number print karta hai: code 1 -2147483648 print karta hai. `Integer.toUnsignedString(y)` use karo, ya jawab `long` me rakho.

**Galat raasta 4: Java mask version me `>>`.** `y` negative ho to `y >> 1` bit 31 ko bit 30 me copy karta hai, aur pehla round hi galat ho jaata hai. Phir masks nuksaan ka kuch hissa chhupa dete hain, jisse bug dekhna mushkil hota hai. `>>>` use karo.

**C++: unsigned 32-bit, 5 round.**

```cpp
unsigned long long in;
cin >> in;
uint32_t y = (uint32_t)in;
y = ((y >> 1) & 0x55555555u) | ((y & 0x55555555u) << 1);
y = ((y >> 2) & 0x33333333u) | ((y & 0x33333333u) << 2);
y = ((y >> 4) & 0x0F0F0F0Fu) | ((y & 0x0F0F0F0Fu) << 4);
y = ((y >> 8) & 0x00FF00FFu) | ((y & 0x00FF00FFu) << 8);
y = (y >> 16) | ((y & 0x0000FFFFu) << 16);
cout << y << '\n';
```

`uint32_t` ke saath `>>` 0 se bharta hai aur `<<` bit 31 ke upar ka sab gira deta hai, jo theek problem ki 32-bit duniya hai.

**Java: `>>>` wala `int`, unsigned print.**

```java
int y = (int) in.nextLong();
y = ((y >>> 1) & 0x55555555) | ((y & 0x55555555) << 1);
y = ((y >>> 2) & 0x33333333) | ((y & 0x33333333) << 2);
y = ((y >>> 4) & 0x0F0F0F0F) | ((y & 0x0F0F0F0F) << 4);
y = ((y >>> 8) & 0x00FF00FF) | ((y & 0x00FF00FF) << 8);
y = (y >>> 16) | ((y & 0x0000FFFF) << 16);
out.append(Integer.toUnsignedString(y)).append('\n');
```

Java me ek library call bhi hai, `Integer.reverse(x)`, jo yahi 32-bit ulta karti hai. Ye jaanna accha hai ki wo maujood hai, aur ye bhi ki andar wo kaise kaam karti hai: bilkul aise.

## Code likho

Agar round saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya tareeka saare 32 bits ginta hai, aage ke zeros bhi?
- Agar loop hai, to kya wo theek 32 baar chalta hai?
- Kya value unsigned 32-bit hai (C++), ya `>>>` se shift hui (Java)?
- Kya 5 masks aur shifts sahi jode gaye: 1 ke saath `0x55555555`, 2 ke saath `0x33333333`, 4 ke saath `0x0F0F0F0F`, 8 ke saath `0x00FF00FF`, 16 ke saath `0x0000FFFF`?
- Kya jawab unsigned print hua?
- Kya code 1 2147483648 deta hai, aur 2147483648 1 deta hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs 5 round use karte hain. C program doosra tareeka dikhata hai, theek 32 shifts ka loop, `unsigned int` ke saath. Python ki koi fixed chaudai nahi, par har round value ko 32 bits ke andar rakhta hai, kyunki har mask bits ko sirf 32 se neeche ki jagahon par jaane deta hai. JavaScript ke bit operators 32-bit hain, to wo `>>>` use karta hai aur aakhir me `>>> 0` se nateeja unsigned padhta hai. Java aur C++ saari output lines 1 buffer me jama karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur bits ka safar dekhte hain.

[[visual:mirror-dry-run]]

Code 1 ke liye akela bit 1, 2, 4, 8 aur 16 jagah chadhta hai, kul 31, bit 0 se bit 31 tak. 13 ke liye round 14, 11, 176 aur 45056 se guzarte hain, phir aadhon ka aakhri badlaav `1011` ko upar rakh deta hai: 2952790016.

**Time complexity:** O(q). Har code 5 round leta hai, har round me kuch operations, lagbhag 25 operations; loop wala tareeka 3 operations ke 32 round leta hai. Dono har code ke liye constant hain. String wala brute force bhi O(q · 32) hai, bas bade constant ke saath.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Fixed chaudai matlab round ki fixed ginti.** Kab rukna hai, ye value tay nahi karti.
- **Ulatna position ka har binary digit palatta hai.** `31 - i` `i` hai jiske 5 digits palte hue hain, isiliye 5 round kaafi hain.
- **Divide and conquer bits par bhi chalta hai.** Aadhon ke aadhon ke aadhe badlo: 32 bits ke liye 5 round, 64 ke liye 6.
- **Pehla round padosi badlaav hai.** Is chapter ke problems ek doosre par bante hain.
- **Do baar ulatna identity hai.** Kisi bhi reverse code ke jaldi test ke liye ise use karo.

Humne ise kaise test kiya:

- Brute force, 32-digit string ke zariye, har chhote test ko check karta hai.
- Bahut se aage ke zeros wale chhote codes "0 hone tak loop" galti pakadte hain.
- Bit 31 set wale codes 31-round loop pakadte hain.
- Odd codes, jinke jawab me bit 31 hai, Java ka signed print pakadte hain.
- Random jagah par akele bit wale codes check karte hain ki har position sahi girti hai.
- Jo codes dono taraf se same padhe jaate hain, unhe bina badle wapas aana chahiye.

Aam galtiyan:

- Sirf use hue bits ulatna.
- Loop 31 baar chalana.
- Java me negative number print karna.
- Java me `>>>` ki jagah `>>` use karna.
- Mask ko galat shift ke saath jodna, jaise `0x33333333` ko 4 ke shift ke saath.
- Binary string use karte waqt padding bhoolna.

Is chapter ke related problems: `swap-neighbour-bits` (is problem ka round 1 akele), `signed-pattern-reader` (wahi 32 bits signed aur unsigned padhna), `highest-bit-of-ids` (sabse upar ka set bit, jise ulatna sabse neeche ka set bit bana deta hai), aur `flip-bit-range-mask` (bits ki ranges ke liye masks).

Interview follow-ups:

- **64 bits kaise ulatoge?** Ek 6th round jodo jo 32 bits ke 2 aadhe badle, aur har mask ko 16 hex digits tak chauda karo, 64-bit unsigned type me: C++ me `unsigned long long` aur `0x5555555555555555ULL` jaise literals; Java me `long` ke saath `0x5555555555555555L` aur `>>>`. Java me `L` zaroori hai, warna literal compile nahi hota. Java me `Long.reverse(x)` bhi hai.
- **Agar laakhon codes ulatne hon aur speed maayne rakhe to?** Har byte ke ulte ki table banao (256 entries), phir code ke 4 bytes ulto aur har ek ko table me dekho: har code par 4 lookups.
- **Kaise check karoge ki code dono taraf se same padha jaata hai?** Use uske ulte se milao: `reverse(x) == x`.
- **Sirf neeche ke `k` bits ulatne hon to?** Saare 32 bits ulto, phir `32 - k` se right shift karo. `k = 0` par dhyaan rakho, jahan shift 32 hoga, jo C++ me 32-bit type par allowed nahi.
- **Kya sabse upar wale bit se koi rishta hai?** Haan. Ulatne ke baad jawab ka sabse neeche set bit `31 - h` par hai, jahan `h` `x` ka sabse upar set bit hai. To reverse plus `x & -x` upar wala bit dhoondh leta hai, halaanki aur seedhe tareeke bhi hain.

**Revision card:** theek 32 baar loop, `y = (y << 1) | ((x >> i) & 1)`; ya masks `0x55555555`, `0x33333333`, `0x0F0F0F0F`, `0x00FF00FF`, `0x0000FFFF` aur shifts 1, 2, 4, 8, 16 ke saath 5 round; unsigned 32-bit; Java `>>>` aur `Integer.toUnsignedString`; har code O(1).

**Ulta tabhi tay hota hai jab chaudai tay ho: har aage ka zero gino, aur kitne round chalane hain ye chaudai tay kare, value nahi.**
