## Samasya

**Harjeet Kaur ka khet ek rectangle hai, `length` metre lamba aur `width` metre chauda, har side 10^6 tak. Uska area, `length × width`, chhapo. Area 10^12 tak ja sakta hai, isliye multiply ko `int` se bada box chahiye.**

```text
Input:  80000 50000
Output: 4000000000
```

Poora program ek multiply hai. Seekh ye hai ki wo multiply kahan hota hai: 32-bit box me ya 64-bit box me.

## Samasya samjho

Bounds se shuru karo. Code likhne se pehle hi wo aapko type bata dete hain.

**Input.** Ek line me 2 poore numbers, `length` aur `width`. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- Ek side kitni badi ho sakti hai? 10^6 = 1000000 tak. Sabse bada `int` 2^31 − 1 = 2147483647 hai. To har side, akeli, `int` me aaram se fit hoti hai.
- Area kitna bada ho sakta hai? 10^6 × 10^6 = 10^12 tak. Ye `int` ki limit ka lagbhag 465 guna hai.
- Kya side 1 ho sakti hai? **Haan.** 1 metre chaudi patti bhi khet hai. Sabse chhota area 1 hai.

**Output.** Ek number, area. Na unit, na label.

**Process.** Ek multiplication. Par product sum se bahut tez badhta hai. Do 7-digit numbers ka product 13 digits ka ho sakta hai.

> **Note:** Chapter ka niyam: dekho ki **jawab** sabse bada kitna ho sakta hai. Yahan inputs chhote hain, aur jawab bahut bada. Sum me jawab lagbhag inputs jitna hota hai; product me inputs ke digits jud jaate hain.

Yahan overflow kaisa dikhta hai? Java me jab `int` multiply 2147483647 paar karta hai, to sirf aakhri 32 bits bachte hain aur value wrap ho jaati hai. `80000 50000` par ye -294967296 deta hai: asli khet ka negative area. C++ me signed overflow undefined behaviour hai, isliye aap ye bhi bharosa nahi kar sakte ki kaunsa galat number niklega. Dono me koi error message nahi aata.

## Hal tak pahuncho

Chalo kuch khet haath se try karte hain aur har baar poochte hain: "kya ye area `int` me fit hota hai?"

**Udaharan 1:** `300 200` → `60000`

Kyun ye example? Ye pehla sample hai. Chhota khet. Har type ise sahi karta hai, isliye ye sirf jaanchta hai ki aap multiply karke chhaapte ho.

**Udaharan 2:** `80000 50000` → `4000000000`

Kyun ye example? Ye doosra sample hai. 4000000000, 2147483647 se bada hai. Java me `int` multiply yahan -294967296 deta hai. Sides maasoom dikhti hain, aur jawab fit nahi hota.

**Udaharan 3:** `46340 46340` → `2147395600`

Kyun ye example? 46340 sabse badi square side hai jiska area abhi bhi `int` me fit hota hai. Ek kadam aage, `46341 46341`, 2147488281 deta hai, aur `int` toot jaata hai. Isse dikhta hai ki khatre ki rekha kitni neeche hai: sirf lagbhag 46000 ki sides.

**Udaharan 4:** `65536 65536` → `4294967296`

Kyun ye example? 65536 = 2^16, isliye area 2^32 hai. `int` sirf aakhri 32 bits rakhta hai, aur wo sab 0 hain, isliye wrap hua `int` area `0` chhaapta hai. Galat jawab ka negative hona zaroori nahi.

Dry run me hum Udaharan 1 follow karenge, kyunki use mann me jaanchna aasaan hai. Type chunte waqt Udaharan 2 yaad rakho.

**Observations.**

- 2 sides jo `int` me fit hoti hain, phir bhi aisa area bana sakti hain jo fit nahi hota.
- 64-bit box lagbhag 9·10^18 tak rakhta hai, isliye 10^12 uske liye chhota hai.
- Python ke poore numbers zaroorat ke hisaab se badhte hain. JavaScript ka `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai, isliye 10^12 wahan bhi safe hai.

### Brute force

Area waise gino jaise farsh par tiles ginte ho. Khet me `length` rows hain, aur har row me `width` square metre. 0 se shuru karo aur har row ke liye `width` ek baar jodo.

```text
area ← 0
REPEAT length times:
    area ← area + width
PRINT area
```

Agar `area` 64-bit box ho to ye sahi jawab deta hai. Par ye 10^6 tak additions karta hai, aur isme loop chahiye, jo course me baad me aata hai. Multiplication bilkul yahi hai: "`width` ko `length` baar jodo", ek hi kadam me.

### Optimal

Sab kuch 64 bits me rakho:

```text
READ length, width     (already in long long / long)
area ← length × width  (area is long long / long too)
PRINT area
```

**Ek galat mod.** "Har side `int` me fit hoti hai, to main unhe `int` me padhunga aur sirf jawab bada rakhunga." C++ me ye `int length, width;` aur phir `long long area = length * width;` hai. Ye safe dikhta hai, kyunki left wala box 64-bit hai. Par hai nahi. Computer pehle 2 `int` values ko **`int` me** multiply karta hai. Wo product overflow hota hai. Uske baad hi tooti hui value bade box me copy hoti hai.

**Ek aur galat mod.** Java me: `int` sides ke saath `long area = (long) (length * width);`. Brackets ki wajah se `int` multiply pehle hota hai, aur cast us value par lagta hai jo pehle hi wrap ho chuki hai. Sahi tareeka multiply se **pehle ek side** ko cast karna hai: `(long) length * width`. C++ me yahi fix `1LL * length * width` hai.

> **Note:** `=` ke left wale box ka type ye nahi badalta ki right side kaise compute hoti hai. Operation ki values ke types faisla karte hain. `*` chalne se pehle kam se kam ek ko 64-bit banao.

**Teesra galat mod.** C me area sahi `long long` hai, par `printf("%d", area)` se chhapa gaya. `%d` `int` ka format hai, isliye bade areas ke liye chhapa number galat aata hai. `%lld` use karo.

## Code likho

Kaam 2 lines ka hai. Submit se pehle ye check karo:

- Kya `length`, `width` aur `area` sab `long long` (C, C++) ya `long` (Java) hain?
- Agar koi side `int` hai, to kya multiply se **pehle** cast hai?
- C me kya main `scanf` aur `printf` dono me `%lld` use karta hoon?
- Kya main sirf number chhaapta hoon, bina `sq m` ya label ke?
- Kya maine `1000000 1000000`, sabse bada khet, test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `300 200` par dry-run karte hain.

[[visual:field-area-dry-run]]

| Step | length | width | area | printed |
|---|---|---|---|---|
| read | 300 | 200 | – | – |
| multiply | 300 | 200 | 60000 | – |
| print | 300 | 200 | 60000 | `60000` |

Ab kaagaz par `80000 50000` trace karo. Table me wahi 3 rows hain, area 4000000000 ke saath. `int` multiply ke saath multiply wali row -294967296 dikhati. Wahi ek row poora bug hai.

**Time complexity (samay) kya hai?** O(1). Ek multiply aur ek print, sides kuch bhi hon.

**Space complexity kya hai?** O(1): 3 boxes, har ek 8 bytes.

**Dilchasp observations.**

- Wrap hui value asli value me se 2^32 ka koi multiple ghataane par milti hai. 4000000000 − 4294967296 = -294967296.
- Jab dono sides 10^6 hon, to asli area 10^12, 2^32 ka lagbhag 232 guna hai. Tab wrap hui `int` value ek normal number jaisi dikhti hai, aur aap bug ko aankh se nahi pakad sakte.
- Shuru se 64-bit me padhna, jaisa starter karta hai, cast ke sawaal se bachne ka sabse aasaan tareeka hai.

**Aam galtiyan.**

- `int` sides ke saath `long long area = length * width;`.
- Galat jagah cast: `(long) (length * width)`.
- C me `%lld` ki jagah `%d`.
- Unit chhaapna, jaise `60000 sq m`.
- Pehle sample par bharosa, jo overflow ke liye bahut chhota hai.

> **Note:** Products ke liye aadat banao: digits gino. 7-digit number guna 7-digit number me 13 digits ho sakte hain. `int` sirf 10 digits rakhta hai, aur har 10-digit number bhi nahi.

**Related problems.** `salary-total-three` 2 numbers multiply karne ki jagah 3 bade numbers jodta hai. `product-of-two-big` 10^9 tak ke 2 numbers multiply karta hai, jahan product 10^18 tak pahunchta hai aur JavaScript ko bhi `BigInt` chahiye.

**Interview follow-up.** Agar khet ek cube jaisa tank hota aur aapko `length × width × height` chahiye hota, har ek 10^6 tak? Jawab 10^18 tak pahunchta hai, jo lagbhag 9.2·10^18 se abhi bhi neeche hai, isliye 64 bits bas kaafi hai. Har ek 10^7 tak hota, to ye 10^21 hota, aur 64 bits bhi overflow ho jaate.

**Left wala box aapko nahi bachata: multiply ko hi 64-bit banao, kyunki 2 chhoti sides bhi bahut bada area bana sakti hain.**
