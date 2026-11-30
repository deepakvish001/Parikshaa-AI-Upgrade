## Samasya

**Ek poora number `n` −10^18 se 10^18 tak. `if` / `else if` / `else` ladder se, agar wo 0 se upar hai to `POSITIVE`, 0 se neeche hai to `NEGATIVE`, aur 0 hai to `ZERO` chhapo.**

```text
Input:  -7
Output: NEGATIVE
```

Logic sabse chhoti ladder hai: 3 nateeje, 2 tests, 1 aakhri `else`. To phir ye problem kyun hai? 2 jaalon ki wajah se. Pehla jaal 0 hai: plain `if-else` me sirf 2 darwaze hain, aur 0 galat darwaze se nikal jaata hai. Doosra jaal size hai: 10^18 32-bit `int` me nahi aata, aur jo number bahut chhote box me padha jaaye uska sign tak badal sakta hai.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne use pehle se 64-bit variable me padh liya hai: C aur C++ me `long long`, Java me `long`, JavaScript me `BigInt`, aur Python me normal `int`, jisme koi size limit nahi.

- Kya `n` 0 ho sakta hai? **Haan.** Aisa account jisme koi badlav nahi. 0 na positive hai na negative, isliye wo `ZERO` chhapta hai.
- Kya `n` negative ho sakta hai? **Haan**, −10^18 tak.
- 10^18 kitna bada hai? Ye 1 ke baad 18 zero hai. 32-bit `int` 2147483647 par ruk jaata hai, jo sirf lagbhag 2 × 10^9 hai. 64-bit integer lagbhag 9.2 × 10^18 tak jaata hai, isliye 10^18 aa jaata hai.

**Output.** Ek shabd, capital letters me: `POSITIVE`, `NEGATIVE` ya `ZERO`.

**Process.** `n` ko 0 se compare karo, aur jis taraf wo hai us taraf ka shabd chhapo.

> **Note:** "Positive" ka matlab hai 0 se sach me zyada. "Negative" ka matlab hai 0 se sach me kam. Isliye dono tests strict sign use karte hain, `>` aur `<`, aur 0 `else` ke liye bach jaata hai.

## Hal tak pahuncho

Chalo ledger ki kuch lines haath se check karte hain.

**Udaharan 1:** `-7` → `NEGATIVE`

Kyun ye example? Ye pehla sample hai, aur ye 2 rungs neeche jaata hai. Kya −7 > 0? Nahi. Kya −7 < 0? Haan. Ye us nested ternary ko bhi pakadta hai jiske shabd galat jagah hain.

**Udaharan 2:** `5000000000` → `POSITIVE`

Kyun ye example? Ye doosra sample hai, aur ye 2147483647 se bada hai. Java me `nextInt()` ise parse nahi kar sakta, aur program crash ho jaata hai. `long` ke saath ye bas ek positive number hai.

**Udaharan 3:** `0` → `ZERO`

Kyun ye example? Ye wo case hai jo log bhool jaate hain. Sirf `if (n > 0) ... else ...` ke saath 0 `else` me girta hai aur `NEGATIVE` chhapta hai. Ladder ko teesra nateeja chahiye.

**Udaharan 4:** `1000000000000000000` → `POSITIVE`

Kyun ye example? Ye sabse bada input hai, 10^18. C me ise `%d` se `int` me padhne par sirf neeche ke 32 bits bachte hain. Wo bits sanyog se negative number jaise dikhte hain, isliye program ek bahut bade positive number ke liye `NEGATIVE` chhapta hai.

**Observations.**

- Bilkul 3 nateeje hain, aur har number ka bilkul ek nateeja hai.
- 2 tests kaafi hain. Agar `n > 0` false hai aur `n < 0` false hai, to sirf `n == 0` bachta hai, isliye `else` ko test nahi chahiye.
- Yahan 2 tests ka order fark nahi daalta, kyunki 3 groups overlap nahi karte. Pehle `n > 0` check karna bas aam aadat hai.
- Comparison khud 64 bits me sasta aur safe hai. Khatra sirf read me hai: value aise box me girni chahiye jo use rakh sake.

### Brute force

Text ko number me badlo hi mat. Bas uske characters dekho:

```text
READ the text t
IF the first character of t is "-": PRINT "NEGATIVE"
ELSE IF t is "0":                  PRINT "ZERO"
ELSE:                              PRINT "POSITIVE"
```

Ye isliye chalta hai kyunki input me leading zeros aur `-0` nahi hain. Ye kabhi overflow nahi ho sakta, kyunki ye kabhi number banata hi nahi. Size wale jaal ke liye ye accha checker hai, par ye exact text format par tika hai, isliye asli code me hum numbers aise compare nahi karte.

### Optimal

```text
READ n as a 64-bit integer
IF n > 0:        PRINT "POSITIVE"
ELSE IF n < 0:   PRINT "NEGATIVE"
ELSE:            PRINT "ZERO"
```

**Ek galat mod: sirf 2 darwaze.** Bahut se beginners likhte hain:

```text
IF n > 0: PRINT "POSITIVE"
ELSE:     PRINT "NEGATIVE"
```

Ye poora lagta hai, kyunki har number "positive hai ya nahi". Par "positive nahi" aur "negative" ek cheez nahi hai. 0 ke liye ye `NEGATIVE` chhapta hai, jo galat hai. 3-tarfa jawab ko 3-tarfa ladder chahiye.

**Ek aur galat mod: 32-bit read.** Java me `int n = in.nextInt();` `5000000000` par error throw karta hai, isliye program crash hota hai. C me `int n; scanf("%d", &n);` crash nahi hota. Wo chupchaap neeche ke 32 bits rakh leta hai, aur 10^18 ke liye isse negative `int` banta hai. Uske baad ka logic bilkul sahi hai, phir bhi jawab galat hai.

**Teesra galat mod: ulta-pulta ternary.** Ternary poori ladder 1 line me likh sakta hai: `n > 0 ? "POSITIVE" : n < 0 ? "NEGATIVE" : "ZERO"`. Par ternary ke andar ternary galat padhna aasaan hai. Aakhri 2 shabd badal do aur −7 `ZERO` chhapta hai jabki 0 `NEGATIVE` chhapta hai. 3 nateejon ke liye ladder zyada saaf hai.

> **Note:** Type padhte waqt chuno, baad me nahi. Agar value 2147483647 se aage ja sakti hai, to use seedha `long long` ya `long` me padho. Ek baar digits chhote box me kho gaye, to baad ka koi code unhe waapas nahi la sakta.

## Code likho

Submit se pehle ye check karo:

- Kya `n` 64-bit type hai (`long long`, `long`, ya JavaScript me `BigInt`)?
- C me kya format `%lld` hai, `%d` nahi?
- Kya pehla test `n > 0` hai, strict `>` ke saath?
- Kya doosra test `else if (n < 0)` hai, strict `<` ke saath?
- Kya aakhri `else` `ZERO` chhapta hai?
- Kya 3 shabd capital letters me hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `-7`, par dry-run karte hain.

[[visual:sign-dry-run]]

| Step | n | ans | kya hota hai |
|---|---|---|---|
| read | −7 | – | number padha gaya |
| pos | −7 | – | −7 > 0 false hai |
| neg | −7 | – | −7 < 0 true hai |
| pick | −7 | NEGATIVE | `else` chhoot jaata hai |
| print | −7 | NEGATIVE | `NEGATIVE` chhapta hai |

0 ke liye dono tests false hain aur program `else` tak pahunchta hai. 5000000000 ke liye pehla test hi true hai.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 2 comparisons. Brute force 1 ya 2 characters dekhta hai, wo bhi O(1).

**Space complexity kya hai?** O(1): 8 bytes ka 1 number.

**Dilchasp observations.**

- JavaScript me normal `Number` sirf lagbhag 9 × 10^15 tak exact hai. Sirf sign ke liye rounded value bhi sahi rehti, par `BigInt` aadat ko imaandaar rakhta hai: `0n` se compare karo, `0` se nahi.
- 3-tarfa compare har jagah aata hai: train jaldi hai, time par hai ya late; daam badha, wahi raha ya ghata. Ladder ki shakal hamesha wahi rehti hai.
- C wala bug khatarnak kism ka hai: na crash, na run time par warning, bas kuch inputs par galat shabd.

**Aam galtiyan.**

- 2-tarfa `if-else` use karna, jisse 0 `NEGATIVE` ya `POSITIVE` chhapta hai.
- Pehle test me `>=` use karna, jisse 0 `POSITIVE` chhapta hai.
- `nextInt()` ya `%d` se `int` me padhna.
- C me `%d` likhna jabki variable `long long` hai.
- Ternaries nest karna aur shabd badal dena.

> **Note:** Sign wali problem ke acche tests hain 0, 1, −1, sabse bada aur sabse chhota input, aur 2147483647 se thode aage ke numbers. Yahan iska matlab hai 10^18, −10^18, 2147483648 aur 4294967296.

**Related problems.** `grade-from-marks` 5 bands wali lambi ladder hai, jahan rungs ka order sach me maayne rakhta hai. `traffic-light-char` bhi 4 me se ek jawab chunta hai, par exact values se, `switch` ke saath.

**Interview follow-up.** 2 bade numbers `a` aur `b` ko isi tarah compare karke kaise batoge ki kaunsa bada hai? 64 bits me `a - b` mat nikaalo: −10^18 aur 10^18 ke saath fark theek hai, par `long long` ke bilkul kinare par wo overflow ho sakta hai. `a > b` aur `a < b` seedha compare karo, jo kabhi overflow nahi hota.

**3-tarfa jawab ke liye 2 strict tests aur ek aakhri `else` use karo, aur value ko shuru se hi 64-bit type me padho.**
