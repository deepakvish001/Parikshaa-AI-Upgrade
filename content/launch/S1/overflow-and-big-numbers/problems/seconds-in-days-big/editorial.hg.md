## Samasya

**Visitor `days` type karta hai, 10^9 tak. Big Time board ko utne dinon ke seconds dikhane hain, `days × 86400`. Jawab 8.64·10^13 tak ja sakta hai, isliye multiply ko `int` se bada box chahiye.**

```text
Input:  30000
Output: 2592000000
```

Formula ek line ka hai. Seekh us line ke chhupe saathi ke baare me hai: number 86400 ka bhi ek type hota hai.

## Samasya samjho

Bounds se shuru karo.

**Input.** Ek poora number, `days`. Starter ne ise pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- `days` kitna bada ho sakta hai? 10^9 = 1000000000 tak. Ye `int` me fit hota hai, jiski sabse badi value 2147483647 hai.
- Jawab kitna bada ho sakta hai? 10^9 × 86400 = 86400000000000 tak, lagbhag 8.64·10^13. Ye `int` ki limit ka lagbhag 40000 guna hai.
- Kya `days` 1 ho sakta hai? **Haan.** Tab jawab 86400 hai, jo aaram se fit hota hai.

**Output.** Ek number, seconds. Aur kuch nahi.

**Process.** Ek fixed number se ek multiply. 86400 kahan se aata hai? 1 din = 24 ghante, 1 ghanta = 60 minute, 1 minute = 60 seconds, isliye 24 × 60 × 60 = 86400.

> **Note:** `int` todne ke liye kitne din kaafi hain? Bhaag do: 2147483647 / 86400 lagbhag 24855 hai. To sirf 24856 din, lagbhag 68 saal, pehle hi overflow kar dete hain. Jab aap kisi bade fixed number se multiply karte ho, to limit chhoone ke liye bahut bada input nahi chahiye.

Overflow kaisa dikhta hai? Java me `int` arithmetic aakhri 32 bits rakhta hai. 30000 din ke liye asli jawab 2592000000, -1702967296 ban jaata hai. 49711 din ke liye asli jawab 4295030400, 2^32 = 4294967296 se bas aage hai, isliye `int` result 63104 hai: seconds ka ek chhota positive number, ek din se bhi kam. Us output me kuch bhi aapko chetavni nahi deta.

## Hal tak pahuncho

Chalo kuch inputs try karte hain aur har baar poochte hain: "kya jawab `int` me fit hota hai?"

**Udaharan 1:** `7` → `604800`

Kyun ye example? Ye pehla sample hai. Ek hafte me 604800 seconds hote hain. Chhota, isliye har type ise sahi karta hai. Ye jaanchta hai ki aap 86400 use karte ho, koi aur number nahi.

**Udaharan 2:** `30000` → `2592000000`

Kyun ye example? Ye doosra sample hai. Input sirf 5 digits ka hai, par jawab 2147483647 paar kar jaata hai. Java me `int` multiply -1702967296 deta hai.

**Udaharan 3:** `24855` → `2147472000`

Kyun ye example? Ye dinon ki sabse badi ginti hai jiske seconds abhi bhi `int` me fit hote hain. 1 din aur, `24856`, 2147558400 deta hai aur toot jaata hai. Edge tests bilkul yahin rakhe jaate hain.

**Udaharan 4:** `49711` → `4295030400`

Kyun ye example? Yahan `int` result 63104 hota, ek positive number jo maasoom dikhta hai. Ye dikhata hai ki overflow ka galat jawab chhota aur positive bhi ho sakta hai, sirf negative nahi.

Dry run me hum Udaharan 1 follow karte hain. Type ke liye Udaharan 2 yaad rakho.

**Observations.**

- Chhota input guna bada fixed number utni hi aasaani se overflow kar sakta hai jitna 2 bade inputs.
- 64-bit box lagbhag 9·10^18 rakhta hai, isliye 8.64·10^13 wahan safe hai.
- Python me overflow nahi hota. JavaScript me `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai, aur 8.64·10^13 usse neeche hai, isliye saada `Number` chal jaata hai.

### Brute force

Kadam-dar-kadam badlo, jaise kisi chhote student ko samjhaoge: pehle din se ghante, phir ghante se minute, phir minute se seconds.

```text
READ days
hours   ← days × 24
minutes ← hours × 60
seconds ← minutes × 60
PRINT seconds
```

Ise jaanchna aasaan hai aur ye wahi jawab deta hai. Asli matlab me ye dheema nahi hai, par isme 1 ki jagah 3 multiplies hain, aur raaste ka **har** box 64-bit hona chahiye. Akela `hours` 2.4·10^10 tak pahunchta hai, aur `minutes` 1.44·10^12 tak. Zyada kadam matlab zyada jagah jahan `int` chupke se ghus sakta hai.

### Optimal

```text
READ days               (already in long long / long)
seconds ← days × 86400  (seconds is long long / long too)
PRINT seconds
```

Reference code 86400 ko uske apne 64-bit box, `perDay`, me rakhta hai. Tab `days * perDay` pakka 64-bit hai.

**Ek galat mod.** "`days` `int` me fit hota hai, to main use `int` me padhta hoon." C++ me: `int days;` phir `long long seconds = days * 86400;`. Yahan `*` ki dono sides `int` hain: `days` `int` hai, aur saada number 86400 bhi `int` hai. Isliye multiply `int` me hota hai, overflow karta hai, aur uske baad hi bade box me copy hota hai.

> **Note:** Code me likha number, jaise 86400, C++ aur Java me default roop se `int` hota hai. Use 64-bit banane ke liye suffix lagao: C++ me `86400LL`, Java me `86400L`. Ya use pehle `long long` / `long` variable me rakho, jaisa reference karta hai.

**Ek aur galat mod.** Java me, `int days` ke saath `long seconds = days * 24 * 60 * 60;`. Ye bahut saaf dikhta hai, aur galat hai. Chain left se right compute hoti hai: `days * 24`, phir uska 60 guna, phir uska 60 guna. Har kadam `int` guna `int` hai. 30000 din ke liye ye -1702967296 chhaapta hai.

Jab `days` `long` ho to ye kyun chalta hai? Jab operation ki 2 sides ke types alag hon, to chhota wala pehle bada kiya jaata hai. `long * int` ko `long * long` ki tarah kiya jaata hai. Isliye 64-bit `days`, jaisa starter me hai, chain ke har kadam ko safe bana deta hai.

**Teesra galat mod.** `days * 24 * 60`. Ye minute hain, seconds nahi. Har factor ki unit zor se bolo: din, din me ghante, ghante me minute, minute me seconds. 4 factors, 3 nahi.

## Code likho

Kaam 2 lines ka hai. Submit se pehle ye check karo:

- Kya `days` `long long` / `long` hai, ya `*` ki doosri side 64-bit hai?
- Kya jawab `long long` / `long` me rakha hai?
- Kya maine 86400 se multiply kiya, 3600 ya 1440 se nahi?
- C me kya main `scanf` aur `printf` me `%lld` use karta hoon?
- Kya maine `1000000000`, sabse bada input, test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `7` par dry-run karte hain.

[[visual:seconds-days-dry-run]]

| Step | days | perDay | seconds | printed |
|---|---|---|---|---|
| read | 7 | – | – | – |
| perday | 7 | 86400 | – | – |
| multiply | 7 | 86400 | 604800 | – |
| print | 7 | 86400 | 604800 | `604800` |

Ab kaagaz par `30000` trace karo. Multiply wali row 2592000000 dikhati hai. `int days` aur `int` 86400 ke saath wo row -1702967296 dikhati. Har baar multiply wali row par ruko aur poochho: "kya dono sides 64-bit hain, ya kam se kam ek?"

**Time complexity (samay) kya hai?** O(1). Ek multiply aur ek print.

**Space complexity kya hai?** O(1): 3 boxes, har ek 8 bytes.

**Dilchasp observations.**

- 2^31 / 86400 lagbhag 24855 hai, isliye `int` second counter lagbhag 68 saal baad toot jaata hai. Asli computer clocks jo seconds 32 bits me ginti hain, bilkul isi tarah ki limit se takraati hain.
- Jawab hamesha `00` par khatam hota hai, kyunki 86400 `00` par khatam hota hai. Output ke liye ek jaldi sanity check.
- `days * 86400` aur `86400 * days` same type dete hain: maayne ye rakhta hai ki 2 me se ek 64-bit ho.

**Aam galtiyan.**

- `int days` ke saath `long long seconds = days * 86400;`.
- Chain `days * 24 * 60 * 60` jahan har value `int` hai.
- Ek factor bhool kar minute ya ghante chhaapna.
- C me `%lld` ki jagah `%d`.

> **Note:** Har unit conversion ke liye coding se pehle sabse bada jawab likho: sabse bada input × factor. Yahan 10^9 × 86400 = 8.64·10^13 > 2147483647, to 64-bit hi sahi.

**Related problems.** `salary-total-three` 3 badi values jodta hai, jahan cast ka kram maayne rakhta hai. `total-paise-from-rupees` ek aur fixed factor wala unit change hai, rupees se paise, jahan wahi `int` jaal intezaar karta hai.

**Interview follow-up.** Agar board milliseconds ginta, `days × 86400000`, `days` 10^9 tak? Jawab 8.64·10^16 tak pahunchta hai: abhi bhi 64 bits ke andar, par ab 2^53 − 1 ke paar, isliye JavaScript ko `BigInt` chahiye hota. Aur agar `days` 10^14 tak jaata? Tab 8.64·10^18, 64-bit limit ke bahut paas hai, aur aap ise dhyan se check karte.

**86400 jaisa saada number bhi `int` hai: multiply chalne se pehle ek side ko 64-bit banao, aur chain ka har kadam safe rehta hai.**
