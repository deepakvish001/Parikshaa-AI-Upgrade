## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Program `x = 1; count = 0; while (x <= n) { x = 2 * x + 1; count = count + 1; }` chalao aur aakhri `x` aur `count` chhapo.**

```text
Input:  20
Output: 31 4
```

Ye sawaal lesson ki ek skill par hai: loop ko trace karna. Program sirf 4 lines ka hai, par uska result andaaze se nikalna mushkil hai. Daksh chahte hain ki class andaaza lagana band kare aur loop ko kaagaz par chalaye, har round ki ek row. Phir code board ki seedhi copy hai, bas do jaal dekhne hain: condition me `<=`, aur `x` ka size.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne use pehle se ek 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Tab `1 <= 0` turant false hai. Loop 0 round chalta hai aur output `1 0` hai.
- Kya `x` bilkul `n` ke barabar ho sakta hai? **Haan,** jaise `n` = 7. Tab `7 <= 7` true hai, isliye loop 1 round aur chalta hai.
- Kya loop hamesha khatam hota hai? **Haan.** `x` har round me dugne se zyada badhta hai, isliye zyada se zyada 59 round me kisi bhi `n` ko paar kar leta hai.
- Kya `x` 2^31 − 1 ko paar kar sakta hai? **Haan.** `n` = 10^18 ke liye aakhri `x` lagbhag 1.15 × 10^18 hai.

**Output.** Ek line: aakhri `x`, ek space, aur aakhri `count`.

**Process.** `x = 1` aur `count = 0` se shuru karo. Jab tak `x <= n` hai, `x` ko `2 * x + 1` banao aur `count` me 1 jodo. Loop rukne par dono chhapo.

> **Note:** `x` ki values 1, 3, 7, 15, 31, aur aage hain. Har ek 2 ki kisi power se 1 kam hai. Trace table ye pattern 3 ya 4 rows ke baad dikha deti hai. Andaaza lagbhag kabhi nahi dikhata.

## Hal tak pahuncho

Chalo board wale program ko `n` ki kuch values ke liye trace karte hain.

**Udaharan 1:** `20` → `31 4`

Kyun ye example? Ye pehla sample hai. Loop 4 round chalta hai: `x` 1, 3, 7, 15, 31 banta hai. Sirf 31 hi 20 se upar hai, isliye loop wahin rukta hai.

**Udaharan 2:** `7` → `15 3`

Kyun ye example? Yahan `x` bilkul 7 ban jaata hai. Check `7 <= 7` true hai, isliye ek round aur chalta hai aur `x` 15 ban jaata hai. `x < n` wala program jaldi ruk jaata hai aur `7 2` chhapta hai.

**Udaharan 3:** `0` → `1 0`

Kyun ye example? Ye sabse chhota input hai. Loop ki body kabhi nahi chalti, isliye jawab shuruaati values hain. Loop 0 baar bhi chal sakta hai, aur program ko phir bhi kuch chhapna hai.

**Udaharan 4:** `10^18` → `1152921504606846975 59`

Kyun ye example? Ye sabse bada input hai. Aakhri `x` 2^60 − 1 hai, 2^31 − 1 se bahut upar. `int` me program toot jaata hai. 64-bit type me sab theek hai, kyunki 2 × 10^18 + 1 abhi bhi lagbhag 9.2 × 10^18 ki 64-bit seema se neeche hai.

**Observations.**

- Loop `n` tak ginta nahi. Wo chhalaang lagata hai. Sabse bade `n` ke liye bhi wo sirf 59 round chalta hai.
- Loop us pehle `x` par rukta hai jo `n` se **upar** ho. Isliye chhapa hua `x` hamesha `n` se bada hota hai.
- `count` `x` ki un values ki ginti hai jo `n` ya usse kam thi.
- Sabse bada mumkin `x` 2 × `n` + 1 hai. Ye tab hota hai jab purana `x` bilkul `n` tha. Yahi seema batati hai ki kaunsa type safe hai.

### Brute force

Trace table ek pattern dikhati hai: `c` round ke baad `x` 2^(c+1) − 1 hai. To hum program chhod kar `c` ki values test kar sakte hain:

```text
READ n
c ← 0
WHILE 2^(c+1) - 1 <= n:
    c ← c + 1
PRINT 2^(c+1) - 1, c
```

Ye sahi hai, par sirf isliye chalta hai kyunki humne pehle pattern dhoondh liya. Agar Daksh board par ek line badal dein, to pattern bhi badal jaata hai. `+ 1` ko galat jagah rakhna bhi aasaan hai.

### Optimal

Board wala program bilkul waisa hi copy karo, bas sahi types chuno:

```text
READ n
x ← 1
count ← 0
WHILE x <= n:
    x ← 2 * x + 1
    count ← count + 1
PRINT x, count
```

Dono tareeke O(log n) round lete hain. Copy behtar hai, kyunki wo haath se dhoondhe kisi pattern par tiki nahi hai. Jab poocha jaaye "ye loop kya chhapta hai?", to sabse safe code khud wahi loop hai.

**Ek galat mod: `x < n`.** Jab tum program yaad se type karte ho, `<` aur `<=` ek jaise dikhte hain. Fark sirf tab padta hai jab `x` bilkul `n` ho. `n` = 20 ke liye dono `31 4` dete hain, isliye pehla sample pass ho jaata hai. `n` = 7 ke liye `<` wala version `7 2` chhapta hai. Ye ek typical off-by-one hai: zyaadatar inputs par sahi, bilkul kinaare par galat.

**Ek aur galat mod: `x` ke liye `int`.** 2^31 − 1 se upar ke `n` ke liye `x` 2147483647 tak pahunchta hai aur loop abhi bhi chalta hai. Phir `2 * x + 1` fit nahi hota. Java me wo -1 ban jaata hai, aur `-1 <= n` hamesha true hai, isliye program kabhi khatam nahi hota.

> **Note:** Type chunne se pehle poochho "ye variable sabse badi kaunsi value rakh sakta hai?" Yahan wo 2 × `n` + 1 hai, `n` nahi. Jo variable badhta hai, use bada type chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya `x` aur `count` 1 aur 0 se shuru hote hain, bilkul board jaise?
- Kya condition `x <= n` hai, barabar ke nishaan ke saath?
- Kya `x` 64-bit type hai (`long long`, `long`, ya JavaScript me `BigInt`)?
- Kya loop ke andar kram board jaisa hi hai?
- Kya `x` aur `count` loop ke baad chhapte hain, ek line par ek space ke saath?

[[code-tabs]]

JavaScript tab `BigInt` use karta hai, har number ke baad `n` likh kar, jaise `2n`. Saada `Number` har poora number sirf 2^53 tak sahi rakhta hai, aur hamara `x` lagbhag 2^60 tak jaata hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `20`, par dry-run karte hain.

[[visual:doubling-dry-run]]

| Round | pehle x | x <= 20? | baad me x | baad me count |
|---|---|---|---|---|
| 1 | 1 | haan | 3 | 1 |
| 2 | 3 | haan | 7 | 2 |
| 3 | 7 | haan | 15 | 3 |
| 4 | 15 | haan | 31 | 4 |
| 5 | 31 | nahi: ruko | – | – |

Round 4 ke baad `x` 31 hai. Check `31 <= 20` false hai, isliye program `31 4` chhapta hai.

**Time complexity (samay) kya hai?** O(log n): `x` har round lagbhag dugna hota hai, isliye rounds ki ginti `n` ke binary digits ke saath badhti hai, yahan zyada se zyada 59.

**Space complexity kya hai?** O(1): sirf 3 variables.

**Dilchasp observations.**

- Chhapa hua `count` `n + 1` ke binary digits ki ginti minus 1 hai. Is baat ki zaroorat nahi, par trace table se hi tum ise dhoondhoge.
- `n` ki values jaise 1, 3, 7, 15 aur 63 khatarnak tests hain, kyunki `x` bilkul unhi par aata hai. Loop ke acche tests uske kinaare par hote hain.
- Loop ko kabhi 59 se zyada round nahi chahiye, isliye speed kabhi dikkat nahi. Sirf sahi hona dikkat hai.

**Aam galtiyan.**

- `x <= n` ki jagah `x < n` likhna.
- `x` ko `int` me rakhna, jisse wo wrap hota hai aur loop hamesha chalta rehta hai.
- JavaScript me `BigInt` ki jagah `Number` use karna, jo aakhri digits badal deta hai.
- Loop ke andar print karna, jisse ek ki jagah bahut si lines aati hain.
- Body ki do lines ki jagah badalna. Yahan jawab nahi badalta, par board program me kram waisa hi copy karo.

> **Note:** `n` = 7 ke saath trace 1 minute leta hai aur `<` wala bug pakad leta hai. `n` = 20 ke saath trace nahi pakadta. Hamesha wo case trace karo jahan loop variable bilkul seema par aata hai.

**Related problems.** `fix-the-sum-loop` tumhe ek off-by-one bug wala loop deta hai jise trace karke dhoondhna hai. `lift-floors-passed` loop ke dono sire bilkul sahi set karne ko kehta hai, upar ya neeche jaate hue.

**Interview follow-up.** Agar line `x = 3 * x + 1` hoti to? `n` = 20 ke liye trace karo aur check karo ki `n` = 10^18 ke liye 64-bit type abhi bhi safe hai ya nahi. Sabse bada `x` lagbhag 3 × 10^18 ban jaata hai, jo abhi bhi fit hota hai. Phir poochho ki `n` ki kaunsi seema par ye overflow karega.

**Loop kya chhapta hai ye jaanne ke liye use row dar row trace karo, wo case check karo jahan variable seema ke barabar ho, aur badhne wale variable ko uski aakhri value jitna bada type do.**
