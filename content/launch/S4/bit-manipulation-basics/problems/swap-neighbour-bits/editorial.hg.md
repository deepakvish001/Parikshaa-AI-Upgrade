## Samasya

**Har mask `x` me 32 bits hain. Bit 0 ko bit 1 se badlo, bit 2 ko bit 3 se, aur aise hi bit 30 ko bit 31 se, aur naya mask print karo.**

```
Input:
4
6
1
10
2147483648

Output:
9
2
5
1073741824
```

Binary me `6` = `0110`. Bits 1 aur 0 `1 0` hain; badalne par `0 1`. Bits 3 aur 2 `0 1` hain; badalne par `1 0`. To jawab `1001` hai, yaani 9. Aakhri mask me sirf bit 31 set hai, aur badlaav use bit 30 par le jaata hai: `2^30 = 1073741824`.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki kaunsa bit kahan jaata hai, kyunki bit wala problem poori tarah positions ka khel hai.

Bits **0 se gine jaate hain**, sabse neeche wala bit, 31 tak, sabse upar wala. Ye **16 jodiyan** banate hain: `(0, 1)`, `(2, 3)`, ..., `(30, 31)`. Kahani me har jodi bus ki 1 row hai. Har jodi ke andar 2 bits jagah badalte hain. Koi bit apni jodi kabhi nahi chhodta.

Chalo 2 tarah ke bits ka naam rakhte hain:

- **Even bits:** 0, 2, 4, ..., 30. Har ek apni jodi ka neeche wala bit hai, to wo **1 jagah upar jaata hai**.
- **Odd bits:** 1, 3, 5, ..., 31. Har ek apni jodi ka upar wala bit hai, to wo **1 jagah neeche jaata hai**.

Ab wo details jo output tay karti hain:

- **2 barabar bits wali jodi nahi badalti.** `00` badal kar `00`, `11` badal kar `11`. Sirf `01` ya `10` jodi badalti hai.
- **Jawab ek 32-bit unsigned number hai.** Wo 4294967295 tak bada ho sakta hai. Wo kabhi negative nahi hota.
- **Chaudai 32 par fixed hai.** Agar `x = 1` bhi ho, uske 32 bits hain, jinme 31 zero. Bit 0 bit 1 par jaata hai, aur jawab 2 hai.

Hal ka dhaancha, hal jaanne se pehle:

```
for each mask x:
    y = x with every even bit moved up 1 and every odd bit moved down 1
    print y
```

Code abhi nahi pata, par kya andar jaata hai aur kya bahar aata hai, wo pata hai.

> **Note:** Interview me bit problem chhoone se pehle poochho "value signed hai ya unsigned, aur kitne bits chaudi?". Yahan wo unsigned aur theek 32 bits hai. Wo 1 jawab type aur shift operator dono tay karta hai.

### Input ke baare me sawaal

- Kitne masks? **1 se 5 · 10^4 tak.**
- Mask kitna bada? **0 se 2^32 - 1 = 4294967295 tak.**
- Kya wo `int` me aata hai? **Nahi.** Signed 32-bit `int` 2147483647 par ruk jaata hai. C++ me `unsigned int` (ya `uint32_t`) use karo. Java me use `long` ki tarah padho; phir uske 32 bits `int` me rakh sakte ho, bas shift `>>>` se karo.
- Kya 0 jaise khaas cases hain? **Haan:** 0, 0 hi rehta hai, aur 4294967295 (har bit set) waisa hi rehta hai.

### Output ke baare me sawaal

- Kya jawab input se bada ho sakta hai? **Haan.** 1 banta hai 2, aur 1431655765 banta hai 2863311530.
- Kya jawab 32 bits se aage ja sakta hai? **Nahi.** Bit 31 neeche jaata hai; bit 31 ke upar kuch nahi jaata.
- Kya jawab unique hai? **Haan.**

Chhote sawaal, par inme se 2 code badalte hain: type unsigned 32-bit honi chahiye, aur printing unsigned honi chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `6, 1, 10, 2147483648` → `9, 2, 5, 1073741824`.

**Kyun ye example?** Isme ek mask hai jisme dono tarah ke bits hilte hain (6), booking wala sabse chhota mask (1), sirf odd bits wala mask (10 = `1010`), aur sirf bit 31 wala mask. Aakhri wala wahi hai jahan signed shifts galat hote hain, aur chhote wale dimaag me check ho jaate hain.

**Example 2:** `0, 4294967295, 3` → `0, 4294967295, 3`.

**Kyun ye example?** Ye wo masks hain jo nahi badalte: koi bit nahi, saare bits, aur 1 poori jodi. Agar koi program inme se kisi ko badalta hai, to wo aise bits hilata hai jinhe rukna chahiye.

**Example 3:** `2863311530, 1431655765, 3221225472` → `1431655765, 2863311530, 3221225472`.

**Kyun ye example?** `2863311530` = `1010...10`, har odd bit, aur `1431655765` = `0101...01`, har even bit. Ye ek doosre me badal jaate hain. Ye 2 numbers theek wahi masks hain jo hum optimal hal me use karenge. Aakhri wale me bits 31 aur 30 hain, upar ki ek poori jodi, aur wo waisa hi rehta hai.

Chalo pehle mask, `x = 6 = 0110`, par bit 0 se shuru karte hain aur jodiyan haath se chalte hain:

- jodi `(0, 1)`: bit 0 = `6 & 1 = 0`, bit 1 = `(6 >> 1) & 1 = 1`. Badalne par: bit 0 ko 1 milta hai, bit 1 ko 0. Isse `2^0 = 1` judta hai.
- jodi `(2, 3)`: bit 2 = `(6 >> 2) & 1 = 1`, bit 3 = `(6 >> 3) & 1 = 0`. Badalne par: bit 2 ko 0 milta hai, bit 3 ko 1. Isse `2^3 = 8` judta hai.
- jodiyan `(4, 5)` se `(30, 31)`: saare bits 0 hain, kuch nahi judta.

Jawab `1 + 8 = 9` hai. Yahi shabdon me brute force hai.

Observations:

- **Har bit theek 1 jagah hilta hai.** Even bits upar, odd bits neeche. Aur kuch nahi hota.
- **2 groups kabhi takraate nahi.** Even bit `2k` `2k + 1` par jaata hai, ek odd jagah. Odd bit `2k + 1` `2k` par jaata hai, ek even jagah. To hilne ke baad purane odd bits even jagahon par baithte hain aur purane even bits odd jagahon par. Koi 2 bits ek jagah nahi girte.
- **Bits ke ek group ko 1 jagah hilana 1 shift hai,** agar pehle us group ko akela kaat sakein.
- **Group kaatna ek mask ke saath AND hai** jisme theek un bits par 1 hain jo hume chahiye.

### Brute force

Seedha tareeka 16 jodiyon ko 1-1 karke sambhalta hai.

```
for each mask x:
    y = 0
    for k = 0 to 15:
        low  = (x >> (2k)) & 1
        high = (x >> (2k + 1)) & 1
        y = y + high * 2^(2k) + low * 2^(2k + 1)
    print y
```

Ye saaf sahi hai: ye har jodi ke dono bits padhta hai aur unhe ulta likh deta hai.

Kya ye bahut dheema hai? Har mask par 16 kadam, to kul `16 · 5 · 10^4 = 8 · 10^5` kadam. Ye tez hai. Yahan brute force bilkul dheema nahi; bas ek loop hai jisme index ki galti (`2k` aur `2k + 1` me) aasaani se ho jaati hai. Ise hum checker ki tarah rakhte hain, `brute.py`, aur chhota aur surakshit tareeka dhoondhte hain.

> **Note:** 32 jaisi fixed chaudai ke liye bits par loop theory me har value ka O(1) hai. Mask trick seekhne ki wajah yahan speed nahi: ye ek pattern hai jo tum bits ulatne, bits ko ek saath ginne, aur aur bhi kaamon me dobara use karoge.

### Optimal

Observations kehte hain: even bits kaato, odd bits kaato, har group ko 1 jagah hilao, aur jod do. Chalo 2 masks banate hain.

**Odd-bit mask.** Hume bits 1, 3, 5, ..., 31 par 1 chahiye. Binary me, upar se 4 bits ek baar me: `1010 1010 ... 1010`. `1010` ka hex digit `A` hai, to mask `0xAAAAAAAA` hai, 32 bits ke liye 8 `A`. Decimal me ye 2863311530 hai, hamara Example 3.

**Even-bit mask.** Bits 0, 2, 4, ..., 30 par 1: `0101 0101 ... 0101`. `0101` ka hex digit `5` hai, to mask `0x55555555` hai. Decimal me ye 1431655765 hai.

Phir:

```
odd_part  = x & 0xAAAAAAAA      // keeps only the odd bits
even_part = x & 0x55555555      // keeps only the even bits
y = (odd_part >> 1) | (even_part << 1)
```

`>> 1` har odd bit ko 1 jagah neeche le jaata hai. `<< 1` har even bit ko 1 jagah upar. `|` (OR) 2 groups ko jodta hai; kyunki wo kabhi ek jagah nahi girte, OR jodne ke barabar hai.

Chalo Example 1 chalate hain:

- `x = 6 = 0110`: `odd_part = 0010 = 2`, `even_part = 0100 = 4`. `2 >> 1 = 1`, `4 << 1 = 8`, `1 | 8 = 9`.
- `x = 1`: `odd_part = 0`, `even_part = 1`. `0 | 2 = 2`.
- `x = 10 = 1010`: `odd_part = 10`, `even_part = 0`. `10 >> 1 = 5`.
- `x = 2147483648`: sirf bit 31, ek odd bit. `odd_part = 2147483648`, `even_part = 0`. `2147483648 >> 1 = 1073741824`.

Expected output wale wahi 4 jawab.

Chalo Example 3 ke 2 masks bhi check karte hain, kyunki wo kinaaron par hain. `x = 1431655765` me har even bit set hai aur koi odd bit nahi, to `odd_part = 0` aur `even_part = x`. Use 1 jagah upar shift karne se bit 30 bit 31 par aur bit 0 bit 1 par jaata hai, aur 2863311530 milta hai. Ye jawab `2^31 - 1` se upar hai: signed 32-bit `int` me ye negative number padha jaata, jo value ko unsigned rakhne ki 1 aur wajah hai. `x = 2863311530` ke liye ulta hai: `even_part = 0`, aur `odd_part >> 1` bit 31 ko bit 30 par aur bit 1 ko bit 0 par le jaata hai, aur 1431655765 deta hai. 32 bits ke dono kinaare use hote hain, aur kuch nahi girta.

**Ye sahi kyun hai?** `x` ka bit `2k` even mask se bachta hai aur `<< 1` ke baad `2k + 1` par girta hai. Bit `2k + 1` odd mask se bachta hai aur `>> 1` ke baad `2k` par girta hai. Un 2 jagahon par koi aur bit nahi girta, to OR ke baad `y` ka bit `2k` purana bit `2k + 1` hai, aur `y` ka bit `2k + 1` purana bit `2k`. Yahi badlaav hai, saari 16 jodiyon ke liye ek saath. Aur kinaare surakshit hain: `<< 1` bit 30 ko bit 31 par le jaata hai, kabhi aage nahi, kyunki bit 31 odd hai aur kaat diya gaya; `>> 1` bit 1 ko bit 0 par le jaata hai, aur bit 0 kaat diya gaya, to sire se kuch nahi girta.

Ab lalchaane wale galat raaste.

**Galat raasta 1: Java me signed shift.** Java me unsigned `int` nahi hota, to bahut log mask ko `int` me rakhte hain. AND, OR aur `<<` ke liye ye chalta hai. **Lekin ye galat jawab hai!** Jab bit 31 set ho, `int` negative hota hai, aur `>>` ek **arithmetic** shift hai: wo naye upar wale bit ko sign bit ki copy se bharta hai. To bit 31 set hone par `(x & 0xAAAAAAAA) >> 1` bit 31 rakhta hai aur bit 30 jod deta hai. `2147483648` par ye 1073741824 ki jagah 3221225472 print karta hai. Seekh: Java me `>>>` use karo, **logical** shift, jo hamesha 0 se bharta hai. C++ me unsigned type use karo, jahan `>>` pehle se 0 se bharta hai.

**Galat raasta 2: masks ke saath galat shifts.** `((x & 0x55555555) >> 1) | ((x & 0xAAAAAAAA) << 1)` pehli nazar me wahi lagta hai. Par ye even bits ko neeche le jaata hai, to bit 0 gir jaata hai, aur odd bits ko upar, to bit 31 bit 32 par chala jaata hai. `x = 1` par ye 0 print karta hai. `x = 1` se ek jaldi check (jawab 2 hona chahiye) ise pakad leta hai. Seekh: pehle shabdon me bolo kaunsa group kis taraf jaata hai, phir code likho.

**Galat raasta 3: bahut chhote masks.** `0xAAAA` aur `0x5555` me sirf 4 hex digits hain, 16 bits. Seats 16 se 31 ki har booking kho jaati hai. Digits gino: 32-bit mask ko 8 hex digits chahiye.

**C++: unsigned 32-bit, taaki `>>` 0 se bhare.**

```cpp
const uint32_t ODD = 0xAAAAAAAAu;
const uint32_t EVEN = 0x55555555u;
unsigned long long in;
cin >> in;
uint32_t x = (uint32_t)in;
uint32_t odd_part = x & ODD;
uint32_t even_part = x & EVEN;
uint32_t y = (odd_part >> 1) | (even_part << 1);
cout << y << '\n';
```

Literals ke aakhir ka `u` unhe jaan-boojh kar unsigned banata hai. `uint32_t` ke saath `even_part << 1` undefined behaviour me overflow nahi ho sakta: unsigned hisaab wrap hota hai, aur waise bhi `even_part` ka bit 31 0 hai.

**Java: 32 bits rakhne wala `int`, `>>>` se shift.**

```java
final int ODD = 0xAAAAAAAA;
final int EVEN = 0x55555555;
int x = (int) in.nextLong();
int odd_part = x & ODD;
int even_part = x & EVEN;
int y = (odd_part >>> 1) | (even_part << 1);
out.append(Integer.toUnsignedString(y)).append('\n');
```

Yahan 3 details zaroori hain. `in.nextLong()`, kyunki `Integer.parseInt("4294967295")` exception phenkta hai. Cast `(int)` theek neeche ke 32 bits rakhta hai. Aur `Integer.toUnsignedString(y)`, kyunki `int` ki tarah `y` khud negative ho sakta hai, jabki jawab unsigned print hona chahiye. Java `int` literal ki tarah `0xAAAAAAAA` negative hai, aur ye theek hai: uske 32 bits sahi hain.

## Code likho

Agar masks saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya value unsigned 32-bit type me rakhi gayi (C++), ya `>>>` se shift hui (Java)?
- Kya odd mask `0xAAAAAAAA` `>> 1` ke saath hai, aur even mask `0x55555555` `<< 1` ke saath?
- Kya dono masks me 8 hex digits hain?
- Kya jawab unsigned print hua?
- Kya `x = 1` 2 deta hai aur `x = 2` 1 deta hai?

[[code-tabs]]

Saare 5 programs wahi 2 AND, 2 shifts aur 1 OR karte hain. C `unsigned int` ko `%u` ke saath use karta hai. Python ke integers ki koi fixed chaudai nahi, par jawab phir bhi 32 bits me aata hai kyunki bit 31 sirf neeche jaata hai. JavaScript ke bit operators 32-bit signed numbers par chalte hain, jo theek hamari chaudai hai, to wo `>>>` aur aakhir me `>>> 0` use karta hai taaki nateeja unsigned number bane. Java aur C++ saari output lines 1 buffer me banate hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur 2 groups ko hilte dekhte hain.

[[visual:pair-swap-dry-run]]

6 ke liye odd hissa 2 neeche jaakar 1 banta hai aur even hissa 4 upar jaakar 8, to jawab 9 hai. 2147483648 ke liye akela bit odd hai aur bit 30 par neeche jaata hai. Har mask ko wahi 5 operations chahiye, uske bits kuch bhi hon.

**Time complexity:** O(q). Har mask fixed 5 operations leta hai. Brute force O(16 · q) hai, wo bhi theek, par lamba.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Mask se tum kai bits par ek saath kaam kar sakte ho.** 1 AND 16 bits chunta hai, 1 shift saare 16 hilata hai. Kai tez bit tricks ke peeche yahi idea hai.
- **`0xA` = `1010` aur `0x5` = `0101`.** Kuch hex digits yaad hon to masks likhna aur check karna aasaan hai.
- **Jo groups kabhi takraate nahi unhe OR se joda ja sakta hai.** Yahan even aur odd bits jagah badalte hain, to unki shift ki hui copies kabhi overlap nahi karti.
- **Signed shifts sign bit copy karte hain.** Java ka `>>` aur negative signed number par C++ ka `>>` 1s se bharte hain. Bit patterns ke liye Java me `>>>` aur C++ me unsigned types use karo.
- **`x = 1` aur `x = 2^31` se test karo.** Sabse neeche aur sabse upar ke bits zyaadatar galtiyan pakadte hain.

Humne ise kaise test kiya:

- Brute force, jodi-jodi badal kar, har chhote test ko check karta hai.
- Bit 31 set aur bit 30 khaali wale tests Java ka signed `>>` pakadte hain.
- `x = 1` wale tests, aur bit 0 aur bit 31 set wale masks, ulte masks pakadte hain.
- Sirf seats 16 se 31 me booking wale tests 16-bit masks pakadte hain.
- Jahan har jodi `00` ya `11` hai, wo tests check karte hain ki jo nahi hilna chahiye wo nahi hilta.
- 2^31 - 1 se upar ke jawab unsigned printing check karte hain.

Aam galtiyan:

- Bit 31 set wale Java `int` par `>>` use karna.
- Kaunsa mask kis shift ke saath, ye ulat dena.
- Kam hex digits wala mask likhna.
- 4294967295 ko `Integer.parseInt` se ya C++ `int` me padhna.
- Java `int` ko signed print karna.
- JavaScript me `>>> 0` bhoolna, jo negative number chhod deta hai.

Is chapter ke related problems: `signed-pattern-reader` (ek hi bits ki signed aur unsigned padhaai), `mirror-32-bit-code` (saare 32 bits ulatna, jo isi jaise badlaavon se ban sakta hai), `lamp-row-toggle` (1 bit set, clear aur flip karna), aur `flip-bit-range-mask` (bits ki ek range ke liye mask banana).

Interview follow-ups:

- **64 bits ke liye yahi kaise karoge?** 16 hex digits aur 64-bit unsigned type use karo: C++ me `unsigned long long` ke saath `0xAAAAAAAAAAAAAAAAULL` aur `0x5555555555555555ULL`; Java me `>>>` ke saath `0xAAAAAAAAAAAAAAAAL` aur `0x5555555555555555L`. Java me `L` zaroori hai: uske bina literal ek `int` hai aur compile nahi hota. C++ me `ULL` jaan-boojh kar unsigned 64-bit type batata hai, taaki kisi ko andaaza na lagana pade ki compiler ne kaunsa type chuna.
- **Padosi bits ki jodiyon ko, 2 ek saath, kaise badloge?** Wahi idea masks `0xCCCCCCCC` (`1100` dohraaya) aur `0x33333333`, aur 2 ke shifts ke saath.
- **2 akele bits `i` aur `j` kaise badloge?** Agar wo alag hain, to dono palto: `x ^= (1u << i) | (1u << j)`. Agar barabar hain, to kuch nahi badalta.
- **Ye saare 32 bits ulatne me kaise madad karta hai?** Padosi badlo, phir jodiyan, phir 4, 8 aur 16 ke groups. Aise 5 kadam ke baad bits ulat jaate hain. `mirror-32-bit-code` hal karne ka ye ek tez tareeka hai.
- **Kya bina masks ke kar sakte ho?** Haan, brute-force loop se, par mask wale version me na loop hai na koi index jo galat ho.

**Revision card:** `y = ((x & 0xAAAAAAAA) >> 1) | ((x & 0x55555555) << 1)`; odd bits neeche, even bits upar; C++ me unsigned 32-bit, Java me `>>>` aur `Integer.toUnsignedString`; har mask O(1).

**Mask 16 chhoti chaalon ko 1 shift bana deta hai: group chuno, hilao, aur groups ko OR se jodo, aur hamesha poochho ki tumhara shift sign bit copy karta hai ya nahi.**
