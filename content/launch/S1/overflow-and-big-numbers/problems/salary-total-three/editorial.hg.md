## Samasya

**Kaveri Steel ke 3 plants hain. Unke mahine ke salary bills `salem`, `hosur` aur `trichy` rupees hain, har ek 2·10^9 tak. Total chhapo. Total 6·10^9 tak ja sakta hai, isliye jodna `int` se bade box me hona chahiye.**

```text
Input:  1800000000 1700000000 900000000
Output: 4400000000
```

Sum to school ka ganit hai. Seekh ye hai ki kuch safe values ka sum unsafe ho sakta hai, aur type ke liye additions ka **kram** (order) maayne rakhta hai.

## Samasya samjho

Pehle bounds padho. Wahi type tay karte hain.

**Input.** Ek line me 3 poore numbers. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- Ek bill kitna bada ho sakta hai? 2·10^9 = 2000000000 tak. Sabse bada `int` 2147483647 hai. To har bill, akela, `int` me fit hota hai, par bas kinare par.
- Total kitna bada ho sakta hai? 3 × 2·10^9 = 6·10^9 tak. Ye `int` ki limit ka lagbhag 3 guna hai.
- Kya bill chhota ho sakta hai, jaise 1? **Haan.** Sabse chhota total 3 hai.

**Output.** Ek number, total. Aur kuch nahi.

**Process.** 2 additions. Unme se har ek 64-bit box me chalna chahiye.

> **Note:** Har bill `int` ki limit ke paas hai. Inme se 2 bhi, 2·10^9 + 2·10^9, pehle hi overflow kar dete hain. Jab inputs 2·10^9 ke aas-paas hon, to maan lo ki har sum ko 64 bits chahiye.

Overflow kaisa dikhta hai? `int` asli value ke sirf aakhri 32 bits rakhta hai. Total 4400000000 ke liye iska matlab 4400000000 − 4294967296 = 105032704 hai. Ye normal dikhne wala positive number hai. Bank ise khushi se de dega, aur workers crores se kam paayenge. Overflow ka galat jawab hamesha negative nahi hota, isliye minus sign dekh kar pakadne par bharosa mat karo.

## Hal tak pahuncho

Chalo kuch mahine haath se try karte hain aur har baar poochte hain: "kya ye total `int` me fit hota hai?"

**Udaharan 1:** `45000000 38000000 52000000` → `135000000`

Kyun ye example? Ye pehla sample hai. Chhote bills, isliye har type ise sahi karta hai. Ye jaanchta hai ki aap teeno, yaani 3 jodte ho aur result chhaapte ho.

**Udaharan 2:** `1800000000 1700000000 900000000` → `4400000000`

Kyun ye example? Ye doosra sample hai. Total 2147483647 se aage hai. `int` sum 105032704 deta hai, jo sach jaisa lagta hai. Isiliye overflow bugs ek jaldi nazar se bach nikalte hain.

**Udaharan 3:** `715827882 715827882 715827882` → `2147483646`

Kyun ye example? 3 barabar bills jinka total `int` ki limit se bas 1 kam hai. Ye abhi bhi fit hota hai. Har bill me 1 jodo, `715827883 715827883 715827883`, aur total 2147483649 fit nahi hota. Tests bilkul isi rekha par hote hain.

**Udaharan 4:** `1500000000 1000000000 1` → `2500000001`

Kyun ye example? Teesra bill chhota hai, par pehle 2 akele hi 2500000000 bana dete hain. Jo bhi program pehle 2 ko `int` me jodta hai wo yahan toot jaata hai, chahe teesre ke saath kitna bhi dhyan rakhe. Galat modon me hum ispar wapas aayenge.

Dry run me hum Udaharan 1 follow karte hain kyunki use mann me jaanchna aasaan hai. Type ke liye Udaharan 2 yaad rakho.

**Observations.**

- 3 values jo har ek `int` me fit hoti hain, phir bhi aisa total bana sakti hain jo fit nahi hota.
- 64-bit box lagbhag 9·10^18 tak rakhta hai, isliye 6·10^9 uske liye chhota hai.
- Python me overflow nahi hota. JavaScript ka `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai, isliye 6·10^9 wahan bhi safe hai.

### Brute force

Wahi karo jo accountant kaagaz ke khata-bahi me karta hai: 3 numbers ek ke neeche ek likho, right ke sire milao, aur right se column-by-column jodo. Har column ke sum ka aakhri digit likho aur baaki agle column me carry karo.

```text
pad all numbers with zeros on the left to the same length
carry ← 0
FOR each column from right to left:
    s ← sum of the 3 digits in this column + carry
    write the last digit of s, carry ← s without its last digit
WHILE carry is left: write its digits in front
PRINT the written digits
```

3 numbers ke saath carry 2 bhi ho sakta hai, sirf 1 nahi, kyunki 9 + 9 + 9 + 2 = 29. Ye tareeka kabhi overflow nahi hota, kyunki ye akele digits par kaam karta hai. Ye achha checker hai, par lamba hai aur isme loop chahiye. Language hamare liye jod sakti hai, agar raaste ka har box 64-bit ho.

### Optimal

```text
READ salem, hosur, trichy        (already in long long / long)
total ← salem + hosur + trichy   (total is long long / long too)
PRINT total
```

**Ek galat mod.** "Har bill `int` me fit hota hai, to main `int` me padhta hoon aur sirf total bada rakhta hoon." C++ me: `int salem, hosur, trichy;` aur `long long total = salem + hosur + trichy;`. Additions `int` values par chalte hain, isliye `int` me hote hain aur overflow karte hain. Sirf toota hua result 64-bit box me copy hota hai.

**Ek aur galat mod, aur chalaak wala.** Java me, `int` bills ke saath, koi likhta hai `long total = salem + hosur + (long) trichy;`. Lagta hai cast laga diya. Par Java, C++ ki tarah, **left se right** jodta hai: pehle `salem + hosur`, phir us result me `trichy`. Pehle addition me 2 `int` values hain, isliye wo `int` me chalta hai. Udaharan 4 par ye 2500000000 deta hai, jo wrap ho jaata hai, aur `trichy` par cast madad ke liye bahut der se aata hai. Safe roop hain `(long) salem + hosur + trichy`, jahan sabse pehla addition hi 64-bit hai, ya bas saare 3 ko `long` me rakhna.

> **Note:** `a + b + c` jaisa expression asal me `(a + b) + c` hai. Har `+` apna type apni 2 sides se leta hai. Cast sirf un operations ki madad karta hai jo is kram me uske baad aate hain.

**Teesra galat mod.** Ek value bhool jaana: `trichy` ke bina `salem + hosur`. Ye bewakoofi lagti hai, par 3 ya zyada inputs ke saath hota hai. Statement phir padho aur jo inputs use kiye unhe gino.

## Code likho

Kaam 2 lines ka hai. Submit se pehle ye check karo:

- Kya saare 3 bills aur `total` `long long` (C, C++) ya `long` (Java) hain?
- Agar koi bill `int` hai, to kya **pehla** addition hi 64-bit hai?
- Kya maine saari 3 values jodi?
- C me kya main `scanf` aur `printf` me `%lld` use karta hoon?
- Kya maine `2000000000 2000000000 2000000000`, sabse bada mahina, test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `45000000 38000000 52000000` par dry-run karte hain.

[[visual:salary-total-dry-run]]

| Step | salem | hosur | trichy | total | printed |
|---|---|---|---|---|---|
| read | 45000000 | 38000000 | 52000000 | – | – |
| add | 45000000 | 38000000 | 52000000 | 135000000 | – |
| print | 45000000 | 38000000 | 52000000 | 135000000 | `135000000` |

Ab kaagaz par `1800000000 1700000000 900000000` trace karo. 64-bit boxes ke saath add wali row 4400000000 dikhati hai. `int` boxes ke saath ye 105032704 dikhati. Dhyan do ki doosri value ko sirf dekh kar aap nahi bata sakte the ki wo galat hai.

**Time complexity (samay) kya hai?** O(1). 2 additions aur ek print.

**Space complexity kya hai?** O(1): 4 boxes, har ek 8 bytes.

**Dilchasp observations.**

- Sabse bada total, 6000000000, 2^32 = 4294967296 ko bhi paar kar jaata hai. Isliye wrap hui `int` value 6000000000 − 4294967296 = 1705032704 hai: phir se positive.
- Cast ko aage le jaane se Java code theek ho jaata hai: `(long) salem + hosur + trichy`. Peeche le jaane se nahi.
- Seedha 64-bit boxes me padhna, jaisa starter karta hai, kram ka sawaal hi khatam kar deta hai.

**Aam galtiyan.**

- `int` bills ke saath `long long` total.
- Sirf aakhri value par cast.
- 3 bills me se ek bhool jaana.
- C me `%lld` ki jagah `%d`.
- Ye maan lena ki positive jawab sahi hi hoga.

> **Note:** Bade jawab par bharosa karne se pehle use mote taur par jaancho. Yahan 1.8 + 1.7 + 0.9 lagbhag 4.4 billion hai. Agar program lagbhag 0.1 billion chhaapta hai, to kuch overflow hua hai.

**Related problems.** `field-area-64bit` 2 safe sides ko multiply karke bada area banata hai. `seconds-in-days-big` dinon ki badi ginti ko 86400 se multiply karta hai, jahan cast ka kram phir maayne rakhta hai.

**Interview follow-up.** Agar 10^5 plants hote, har bill 2·10^9 tak? Total 2·10^14 tak pahunchta hai, jo 9·10^18 se bahut neeche hai, isliye `long long` / `long` kaafi hai, par unhe jodne ke liye loop chahiye hota. Agar har bill 10^18 tak ho sakta? Tab inme se 10 bhi 64 bits ko overflow kar dete, aur aapko big-number type chahiye hota.

**Har `+` apna type apni 2 sides se leta hai: values ko shuru se 64-bit rakho, kyunki safe bills ka sum bhi unsafe total ho sakta hai.**
