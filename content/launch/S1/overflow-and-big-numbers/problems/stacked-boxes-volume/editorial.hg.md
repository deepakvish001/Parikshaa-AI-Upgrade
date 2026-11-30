## Samasya

**Farhan Bhiwandi me ek godown sambhalta hai. Wo uski length, width aur height centimetre me deta hai, har ek 10^6 tak. Volume `l * w * h` cubic centimetre me chhapo. Har side `int` me fit hoti hai, par volume 10^18 tak ja sakta hai. Poori seekh ye hai ki 64-bit cast kahan lagta hai.**

```text
Input:  100000 50000 4
Output: 20000000000
```

## Samasya samjho

Pehle bounds padho. Wahi type tay karte hain, aur yahan ye bhi ki cast kahan lagega.

**Input.** Ek line me 3 poore numbers `l w h`, single spaces se alag. Starter ne inhe pehle hi `int` variables me padh liya hai. Ye theek hai: har ek zyada se zyada 10^6 hai.

- Ek side kitni chhoti ho sakti hai? 1 cm. Sabse chhota volume 1 × 1 × 1 = 1.
- `l * w` kitna bada ho sakta hai? 10^6 × 10^6 = 10^12. Ye pehle hi 2147483647, sabse bade `int`, se aage hai.
- `l * w * h` kitna bada ho sakta hai? 10^18. `long long` / `long` lagbhag 9.2·10^18 rakhta hai, isliye ye fit hota hai.

**Output.** Ek line me volume. Aur kuch nahi.

**Process.** 2 multiply. Sawaal ye hai ki har multiply kis type me hota hai.

> **Note:** `a * b * c` jaisi chain left se right nikalti hai: pehle `a * b`, phir us result ko `c` se. Har `*` apni 2 sides ke types use karta hai. `=` ke left wale box se kabhi nahi poochha jaata.

To niyam seedha hai. **Pehla** multiply hi 64-bit value dekhe. Tab uska result 64-bit hoga, aur agla multiply bhi 64-bit value dekhega. C++ aur C me hum `1LL * l * w * h` likhte hain. `1LL` ek 64-bit 1 hai, isliye `1LL * l` 64-bit hai, aur baaki uske peeche chalta hai. Java me hum `(long) l * w * h` likhte hain. Cast sirf `l` par chipakta hai, kisi bhi multiply se pehle.

## Hal tak pahuncho

Chalo kuch godowns haath se try karte hain, aur har ek par poochte hain: "kya `l * w` `int` me fit hota hai?"

**Udaharan 1:** `200 150 300` → `9000000`

Kyun ye example? Ye pehla sample hai. Ek chhota kamra: 200 × 150 = 30000, aur 30000 × 300 = 9000000. Code likhne ka har tareeka ise sahi karta hai.

**Udaharan 2:** `100000 50000 4` → `20000000000`

Kyun ye example? Ye doosra sample hai. Yahan `l * w` = 5000000000 pehle hi `int` ki limit paar karta hai. Isliye `l * w * 1LL * h` bhi toot jaata hai, kyunki `1LL` pehle multiply ke baad aata hai.

**Udaharan 3:** `1000 1000 3000` → `3000000000`

Kyun ye example? `l * w` = 1000000 `int` me fit hota hai, aur sirf aakhri multiply limit paar karta hai. Der wala `1LL` yahan sanyog se chal jaata hai, aur isiliye wo khatarnaak hai. Wo kuch tests pass karta hai aur kuch fail.

**Udaharan 4:** `1000000 1000000 1000000` → `1000000000000000000`

Kyun ye example? Ye sabse bada case hai, 10^18. Ye jaanchta hai ki type sabse bade jawab ke liye kaafi chauda hai.

**Observations.**

- Khatre ki jagah pehla multiply hai, aakhri nahi.
- `1LL` ko aage le jaane me kuch kharcha nahi, aur har case theek ho jaata hai.
- Python me poore numbers zaroorat ke hisaab se badhte hain. JavaScript me jawab 2^53 − 1, lagbhag 9·10^15, paar kar sakta hai, isliye JavaScript ko `BigInt` chahiye.

### Brute force

Godown ko 1 cm ke cubes se bharo, lambe tareeke se. `l` cubes ki ek patti bichhao, phir floor dhakne ke liye `w` pattiyan, phir `h` floors upar rakho:

```text
floor ← 0
REPEAT w times: floor ← floor + l
vol ← 0
REPEAT h times: vol ← vol + floor
PRINT vol
```

64-bit `floor` aur `vol` ke saath ye sahi hai. Ye sirf `+` use karta hai. Par isme loops chahiye, jo agle chapter me aate hain, aur ye `w + h` additions karta hai. Chhote sizes ke liye ye achha checker hai.

### Optimal

Seedha multiply karo, cast pehli value par:

```text
READ l, w, h                (already in int: each ≤ 10^6)
base ← 64-bit(l) * w        (up to 10^12)
vol ← base * h              (up to 10^18)
PRINT vol
```

**Ek galat mod.** "Main line me kahin `1LL` daal dunga." To koi `l * w * 1LL * h` likhta hai. Ye left se right padha jaata hai: `l * w` `int` me hota hai aur overflow hota hai, aur tab `1LL` judta hai. `100000 50000 4` par ye galat number chhaapta hai. Hal hai `1LL` ko bilkul aage le jaana.

**Ek aur galat mod.** "Maine cast lagaya, to safe hai." Java me `(long) (l * w * h)` **result** ko cast karta hai. Brackets `int` product ko pehle karwa dete hain, aur cast sirf tooti value ko chauda karta hai. C me `long long vol = l * w * h;` me yahi dikkat hai, bina kisi cast ke.

> **Note:** Cast ko ek value par lage sticker ki tarah padho. `(long) l` `l` par chipakta hai. `(long) (l * w * h)` ek aise jawab par chipakta hai jo pehle hi galat hai.

## Code likho

Kaam 1 line ka hai. Submit se pehle ye check karo:

- Kya chain ki sabse pehli value 64-bit hai: C, C++ me `1LL * l` ya Java me `(long) l`?
- Kya result `long long` / `long` me rakha hai?
- C me kya main `%lld` se chhaapta hoon?
- JavaScript me kya values `BigInt` hain?
- Kya maine `100000 50000 4` test kiya, jahan `l * w` pehle hi overflow hota hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `200 150 300` par dry-run karte hain.

[[visual:godown-volume-dry-run]]

| Step | l | w | h | base | vol |
|---|---|---|---|---|---|
| read | 200 | 150 | 300 | – | – |
| base | 200 | 150 | 300 | 30000 | – |
| volume | 200 | 150 | 300 | 30000 | 9000000 |
| print | 200 | 150 | 300 | 30000 | 9000000 |

Ab kaagaz par `100000 50000 4` ke liye karo. Base wali row me 5000000000 aana chahiye. Agar pehla multiply `int` me hota, to base wali row hi toot chuki hoti, aur uske baad kuch bhi use theek nahi kar sakta.

**Time complexity (samay) kya hai?** O(1). 2 multiply aur ek print, sizes chahe jitne hon. Brute force O(w + h) hai.

**Space complexity kya hai?** O(1): kuch hi boxes.

**Dilchasp observations.**

- Wahi 3 numbers alag order me der wale `1LL` ke saath pass ya fail ho sakte hain. Tests me bada `l * w` hona chahiye.
- 64-bit chain 64-bit hi rehti hai: ek baar ek side chaudi ho gayi, to har agla result chauda hai.
- Base area aur volume ko 2 lines me likhne se dry run me har step jaanchna aasaan hota hai.

**Aam galtiyan.**

- `l * w * 1LL * h`: cast pehle multiply ke baad aata hai.
- Java me `(long) (l * w * h)`: cast result ke chaaron taraf hai.
- C me `long long vol = l * w * h;`: koi cast hi nahi.
- C me `%lld` ki jagah `%d`.

> **Note:** Jab chain me chhoti aur badi values mili hon, to 64-bit wali sabse aage rakho. Ek niyam jo zor se bol sako: "`1LL` aage jaata hai."

**Related problems.** `cube-of-number` wahi chain hai, 3 barabar sides ke saath. `total-paise-from-rupees` ek badi value ko chhoti se multiply karta hai, isliye wahan input khud 64-bit hona chahiye.

**Interview follow-up.** Agar godown `a × b × c` size ke boxes se bhara jaaye, aur jaanna ho ki kitne boxes aayenge? Tab aap har side ko pehle divide karte: `(l / a) * (w / b) * (h / c)`, pehla multiply phir bhi 64 bits me. Wahan har side ko pehle divide karna sahi hai, kyunki boxes kaate nahi ja sakte.

**Multiply ki chain me pehla `*` sab tay karta hai: uski pehli value 64-bit banao, aur poori chain safe hai.**
