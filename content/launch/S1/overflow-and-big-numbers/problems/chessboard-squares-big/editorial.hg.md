## Samasya

**Ek board me n × n cells hain, n 10^6 tak. Uske har square ko gino, 1 × 1 se n × n tak har size ka. Jawab `n × (n + 1) × (2n + 1) / 6` hai. Beech ka product lagbhag 2·10^18 tak jaata hai, isliye use 64-bit box chahiye, aur 6 se division aakhir me aana chahiye.**

```text
Input:  3
Output: 14
```

Ye problem ek saath 3 cheezein sikhata hai. Pehli, chhote cases gin kar formula kaise dhoondhein. Doosri, us formula ka beech wala hissa kitna bada hota hai. Teesri, `/ 6` ki jagah badalne se jawab kyun badal jaata hai.

## Samasya samjho

Shabdon se shuru karo. Yahan "square" cells ka koi bhi aisa block hai jisme aadi aur khadi taraf barabar cells hon, aur jiski sides board ki lines par chalti hon. Ek akela cell 1 × 1 square hai. 2 cells by 2 cells ka block 2 × 2 square hai. Poora board ek n × n square hai. Squares ek doosre par chadh sakte hain: ek hi cell kai squares ka hissa ho sakta hai.

**Input.** Ek line me ek poora number `n`, board ki side. Starter ne ise pehle hi `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) me padh liya hai.

- Sabse chhota board n = 1 hai. Uspar bilkul 1 square hai.
- Sabse bada board n = 10^6 hai. Ye 10^12 cells wala ek bahut bada mat hai.

**Output.** Ek line me ek poora number: squares ki kul ginti.

**Process.** Statement formula de deta hai. Hamara kaam ye samajhna hai ki wo sahi kyun hai, uske steps kitne bade hote hain, aur un steps ko aise order me likhna jisme kuch na khoye.

> **Note:** Statement me diya formula bhi ek chhote case par haath se jaanchne layak hai. Agar aap aankh band karke bharosa karo aur galat copy karo, jaise `2n + 1` ki jagah `2n − 1`, to bade inputs par kitna bhi test karo, ye nahi pata chalega ki kyun.

Chalo code se pehle hi numbers ka size dekhte hain. n = 10^6 ke liye:

- `n` 10^6 hai.
- `n + 1` lagbhag 10^6 hai.
- `2n + 1` lagbhag 2·10^6 hai.
- 3 ka product lagbhag 10^6 × 10^6 × 2·10^6 = 2·10^18 hai. Exact value 2000003000001000000 hai.

Ise limits se compare karo:

- `int` 2147483647, lagbhag 2.1·10^9, tak rakhta hai. Product lagbhag ek arab guna bada hai.
- JavaScript ka `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai. Product ab bhi bahut bada hai.
- `long long` / `long` lagbhag 9.2·10^18 tak rakhta hai. Product fit hota hai, lagbhag 4 guna aur ki jagah ke saath.

To 64 bits chahiye, aur 64 bits kaafi hain. Aakhri jawab chhota hai, lagbhag 3.3·10^17, par wo bhi `int` me fit nahi hota.

## Hal tak pahuncho

Formula par bharosa karne se pehle, chalo use khud dhoondhte hain. Chhote boards par squares haath se gino, ek size ek baar me.

**Udaharan 1:** n = 1 → 1

Kyun ye example? Ye sabse chhota board hai. Ek cell hai aur wahi akela square hai. Har formula ko yahan 1 dena chahiye.

**Udaharan 2:** n = 2 → 5

Kyun ye example? Ye pehla board hai jisme 2 sizes hain. 4 chhote 1 × 1 squares hain aur 1 bada 2 × 2 square: 4 + 1 = 5. Ye dikhata hai ki bade squares bhi gine jaate hain.

**Udaharan 3:** n = 3 → 14

Kyun ye example? Ye pehla sample hai, aur pehla board jahan beech ka size aata hai. 2 × 2 squares dhyaan se gino. 2 × 2 block ka top-left cell column 1 ya 2 me, aur row 1 ya 2 me ho sakta hai. Ye 2 × 2 = 4 jagah hain. To size 1 ke 9 squares, size 2 ke 4 aur size 3 ka 1 hai: 9 + 4 + 1 = 14.

**Udaharan 4:** n = 4 → 30

Kyun ye example? Ye pattern pakka karta hai. Size 1: 16. Size 2: top-left cell 3 columns aur 3 rows me ho sakta hai, to 9. Size 3: 2 × 2 = 4. Size 4: 1. Total 16 + 9 + 4 + 1 = 30.

Ab har size ki ginti dekho. 4 × 4 board par wo 16, 9, 4, 1 hain. Ye 4², 3², 2², 1² hain. Ye ittefaq nahi hai. k × k square ko aadi taraf k cells chahiye. Uska left edge column 1, 2, aur aise hi column `n − k + 1` tak shuru ho sakta hai, kyunki uske baad wo board se bahar nikal jaayega. To aadi taraf `n − k + 1` jagah hain, aur khadi taraf bhi utni hi. Isse size k ke `(n − k + 1)²` squares milte hain.

Jab k 1 se n tak chalta hai, to `n − k + 1` n se 1 tak neeche aata hai. To total bas ye hai:

```text
squares(n) = 1² + 2² + 3² + ... + n²
```

Ab tak ki table, statement ke formula ke saath:

| n | count by hand | n × (n + 1) × (2n + 1) | divided by 6 |
|---|---|---|---|
| 1 | 1 | 6 | 1 |
| 2 | 5 | 30 | 5 |
| 3 | 14 | 84 | 14 |
| 4 | 30 | 180 | 30 |
| 5 | 55 | 330 | 55 |

Haath ki ginti 1, 5, 14, 30, 55 aur formula har row par milte hain. Har nayi row agla square jodti hai: 5 = 1 + 4, 14 = 5 + 9, 30 = 14 + 16, 55 = 30 + 25.

**Formula aata kahan se hai?** Ek chhota tareeka, sirf us algebra se jo aap jaante ho. Ek cube kholo:

```text
(k + 1)³ − k³ = 3k² + 3k + 1
```

Ye line k = 1, 2, ..., n ke liye likho aur saari lines jodo. Left side par lagbhag sab kat jaata hai: 2³ − 1³, phir 3³ − 2³, aur aise hi. Sirf (n + 1)³ − 1 bachta hai. Right side par hume apne sum S ka 3 guna milta hai, plus (1 + 2 + ... + n) ka 3 guna, plus n. Sum 1 + 2 + ... + n, n(n + 1) / 2 hai. S ke liye solve karo, aur algebra saaf karne ke baad S = n(n + 1)(2n + 1) / 6 milta hai. Contest me ise dobara karne ki zaroorat nahi. Par ye dikhata hai ki formula jaadu nahi hai: ye squares ka sum hai, 3 multiply aur 1 divide me band kiya hua.

> **Note:** Chhote cases ginna aur unhe table me rakhna is poore course ki sabse kaam ki aadat hai. Ye patterns dhoondhti hai, formulas jaanchti hai, aur muft me aise test cases deti hai jinke jawab pata hain.

**Observations.**

- Ginti bahut tezi se badhti hai, lagbhag n³ / 3 ki tarah. n dugna karne se ye lagbhag 8 guna ho jaati hai. Isiliye 10^6 wala board 3.3·10^17 ke paas jawab deta hai.
- Product `n × (n + 1) × (2n + 1)` hamesha 6 ka multiple hai, isliye aakhir me aane par `/ 6` kabhi remainder nahi chhodta.
- Hamesha 6 ka multiple kyun? n aur n + 1 me se ek even hai, to product 2 ka multiple hai. Aur n, n + 1, 2n + 1 me se ek 3 ka multiple hai. Agar n ko 3 se divide karne par remainder 0 bachta hai, to n khud hai. Agar 2 bachta hai, to n + 1 hai. Agar 1 bachta hai, to 2n + 1 ka remainder 2 + 1 = 3 hota hai, to 2n + 1 hai.

### Brute force

Brute force seedha ginti wale idea ko follow karta hai. Har size k ke liye `(n − k + 1)²` jodo:

```text
total ← 0
FOR k FROM 1 TO n:
    total ← total + (n − k + 1) × (n − k + 1)
PRINT total
```

Ye sahi hai aur ispar bharosa karna aasaan hai, kyunki ye bilkul wahi hai jo humne haath se kiya. Iski har value aakhri jawab se zyada nahi hoti, isliye `total` ke liye `long long` / `long` chahiye, par koi bahut bada beech ka product nahi. Isme loop chahiye, jo aap course me baad me miloge, aur ye n steps leta hai. n = 10^6 ke liye ye das lakh steps hain: computer ke liye theek, par 3 multiply se kahin zyada kaam. Hum ise chhote boards par checker ki tarah use karte hain.

### Optimal

Formula use karo, 64-bit box me, division aakhir me:

```text
READ n                         (already in long long / long / BigInt)
product ← n × (n + 1) × (2n + 1)
squares ← product / 6          (exact: product is a multiple of 6)
PRINT squares
```

Ab operations ka order, dhyaan se. C, C++, Java, Python aur JavaScript me `*` aur `/` ki priority barabar hai, aur wo left se right hote hain. To `n * (n + 1) * (2 * n + 1) / 6` ka matlab hai: pehle `n * (n + 1)`, phir `(2 * n + 1)` se guna, phir 6 se divide. `n + 1` aur `2 * n + 1` ke brackets bhi maayne rakhte hain: unke bina `n * n + 1` ka matlab (n × n) + 1 ho jaata.

Har step apni 2 sides ke type me hota hai. Kyunki `n` `long long` / `long` hai, har step 64-bit hai, aur sabse badi value, poora product, fit hoti hai.

**Ek galat mod: jaldi divide karna.** "Product bahut bada hai, to chhota rakhne ke liye pehle 6 se divide kar deta hoon: `n / 6 * (n + 1) * (2 * n + 1)`." Poore-number division usi pal remainder gira deta hai. n = 3 ke liye `3 / 6` 0 hai, aur program 14 ki jagah 0 chhaapta hai. n = 7 ke liye `7 / 6` 1 hai, aur ye 140 ki jagah 1 × 8 × 15 = 120 chhaapta hai. Ye sirf tab chalta hai jab n khud 6 ka multiple ho, isliye n = 6 jaisa test aapko bewakoof bana sakta hai. Alag n ke liye 6 un 3 factors me alag tareeke se bata hota hai, isliye aap divide karne ke liye koi ek factor nahi chun sakte.

**Ek aur galat mod: der se cast.** "Maine `n` ko `int` me padha, par jawab bade box me rakha": `long long squares = n * (n + 1) * (2 * n + 1) / 6;`. Right side pehle nikalti hai, `int` me, kyunki uske saare hisse `int` hain. n = 1024 ke liye product 2150630400 hai, jo pehle hi 2147483647 se aage hai, isliye wrap hota hai. Toota value 6 se divide hota hai aur tab jaakar 64-bit box me copy hota hai. Left ka box right side ke hisaab ka tareeka nahi badalta.

**Teesra galat mod, JavaScript me.** Saada `Number` 2^53 − 1 paar karne ke baad product ko sirf lagbhag rakhta hai. Neeche ke digits round ho jaate hain, aur 6 se divide ke baad ginti thodi si galat aati hai. Thodi si galat ginti bhi Wrong Answer hai. `BigInt` use karo (number literals par `n` suffix dhyaan rakho, jaise `6n`).

> **Note:** Agar beech ki value ko safe tareeke se chhota karna hai, to wahan divide karo jahan exact hona pakka ho: `n * (n + 1) / 2 * (2 * n + 1) / 3`. Yahan `n * (n + 1)` hamesha even hai, aur uske baad product hamesha 3 ka multiple hai. Ye wahi jawab deta hai, lagbhag 3 guna chhoti beech ki value ke saath.

## Code likho

Code me kaam ki 2 lines hain, par har character maayne rakhta hai. Submit se pehle ye check karo:

- Kya `n` (aur isliye har step) `long long` (C, C++) ya `long` (Java) hai?
- JavaScript me kya `n` `BigInt` hai, aur constants `1n`, `2n`, `6n` likhe hain?
- Kya brackets sahi hain: `(n + 1)` aur `(2 * n + 1)`, `2 * n - 1` nahi?
- Kya `/ 6` bilkul aakhri step hai, poore product ke baad?
- C me kya main `%lld` se chhaapta hoon?
- Python me kya maine `//` use kiya taaki jawab `14` chhape, `14.0` nahi?
- Kya maine n = 3, n = 7, n = 1024 aur n = 1000000 test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample n = 3 par dry-run karte hain.

[[visual:chess-squares-dry-run]]

| Step | n | product | squares | printed |
|---|---|---|---|---|
| read | 3 | – | – | – |
| product | 3 | 84 | – | – |
| divide | 3 | 84 | 14 | – |
| print | 3 | 84 | 14 | `14` |

Dekhne wali row product wali hai. n = 3 ke liye ye 3 × 4 × 7 = 84 hai. n = 100000, doosre sample, ke liye ye 2000030000100000 hai, aur n = 1000000 ke liye 2000003000001000000. `int` box ke saath ye row 1024 se upar ke kisi bhi n ke liye wrap hua number dikhati. Jaldi division ke saath product wali row `n / 6` se banti aur pehle hi bahut chhoti hoti.

Ye ek doosra trace hai, n = 7 ke liye, sahi order aur jaldi-division wale order ki tulna:

| Version | first step | product | answer |
|---|---|---|---|
| divide last | 7 × 8 = 56 | 56 × 15 = 840 | 840 / 6 = 140 |
| divide first | 7 / 6 = 1 | 1 × 8 × 15 = 120 | 120 |

**Time complexity (samay) kya hai?** O(1): 3 multiply, kuch additions aur 1 division, n kuch bhi ho. Brute force O(n) hai.

**Space complexity kya hai?** O(1): 3 boxes.

**Dilchasp observations.**

- n = 1023 aakhri board hai jiska product, 2144338944, ab bhi `int` me fit hota hai. n = 1024 pehla hai jo tootta hai. To `int` program 1023 tak ke har board par pass hota hai aur 1024 se fail. Chhota sample ise poori tarah chhupa leta hai.
- 8 × 8 chessboard ka jawab 204 hai. Bahut log 64 sochte hain, phir 65. Size se ginne par 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 milta hai.
- Yahi "poora product banao, aakhir me divide" niyam har us formula me aata hai jiske aage fraction ho, jaise handshakes ya 1 + 2 + ... + n ke liye n(n + 1) / 2.

**Aam galtiyan.**

- `int` input, ya `int` right side ke saath `long long squares = ...`.
- 6 se bahut jaldi divide karna.
- JavaScript me saada `Number`, ya `BigInt` ko `6` jaise saade numbers ke saath milana (ye TypeError hai).
- `2 * n + 1` ki jagah `2 * n - 1`. Formula ko n = 2 par jaancho: use 5 dena chahiye.
- C me `%lld` ki jagah `%d`.
- Python ka `/`, jo `14.0` chhaapta hai aur bade n ke liye round kiya hua float.

> **Note:** Har type ke dono kinare test karo: aakhri input jo `int` me fit hota hai (yahan 1023) aur pehla jo nahi hota (1024). Phir sabse bada input test karo. Ye 3 tests lagbhag har overflow bug pakad lete hain.

**Related problems.** `product-mod-billion` me 10^18 tak ka 2-factor product aur ek remainder hai. `handshakes-big` is formula ka chhota rishtedaar, n(n − 1) / 2, use karta hai, jahan division ko bhi aakhir me aana hai.

**Interview follow-up.** "Agar n 2·10^6 tak ho sakta?" Tab poora product lagbhag 1.6·10^19 hai, jo `long long` ki limit, lagbhag 9.2·10^18, paar karta hai. Fix Note wala safe jaldi division hai: `n * (n + 1) / 2 * (2 * n + 1) / 3`. Iski sabse badi beech ki value lagbhag 2·10^12 × 4·10^6 = 8·10^18 hai, jo ab bhi fit hoti hai, bas thodi si jagah se. Aur bade n ke liye aapko 128-bit type chahiye, jaise GCC me `__int128`, ya `BigInt` / Python ke bade integers. Ek doosra follow-up: "Board par kitne rectangles hain?" Usi tareeke se gino: n + 1 khadi lines me se 2 chuno aur n + 1 aadi lines me se 2.

**Pattern dhoondhne ke liye chhote boards gino, code se pehle poore product ka size dekho, aur 6 se sirf bilkul aakhir me divide karo.**
