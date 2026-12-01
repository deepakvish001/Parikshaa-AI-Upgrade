## Samasya

**Bablu gaon ke kuen par, position 0 par khada hai. Move `i` par wo `i` metre chalta hai: odd moves east (+) jaate hain, even moves west (−). Har diye gaye `n` ke liye `n` moves ke baad uski position print karo, yaani 1 − 2 + 3 − 4 + … ± n. Yahan `n` 10^18 jitna bada ho sakta hai.**

```
Input:
4
1
2
5
6

Output:
1
-1
3
-3
```

1 move ke baad wo 1 metre east hai. 2 moves ke baad wo 1 − 2 = −1 par hai, yaani 1 metre west. 5 moves ke baad wo 1 − 2 + 3 − 4 + 5 = 3 par hai. 6 moves ke baad wo 3 − 6 = −3 par hai.

Hum ise is chapter ke 4 steps se hal karte hain: samjho, plan karo, code karo, jaancho. Is samasya ki jaan step 2 ka ek observation hai.

## Samasya samjho

**Step 1: samjho.** Kahani hata kar dobara bolo.

> **Note:** Restatement: "`n` tak 1 − 2 + 3 − 4 + … nikaalo, jahan odd numbers jude aur even numbers ghatein". Kuan, mandir aur Bablu sirf isliye hain ki signs aasaani se dikhein.

Statement ko tod kar dekho:

- **Move 1 east jaata hai.** To pehla term +1 hai, −1 nahi. Pehle term ka sign har jawab ka sign tay karta hai.
- **Position, doori nahi.** Jawab negative ho sakta hai.
- **Kai sawaal.** `n` ki 10^4 tak values, har line me ek jawab.

### Input ke sawaal

- `n` kitna chhota ho sakta hai? **1.** Jawab 1 hai.
- `n` kitna bada ho sakta hai? **10^18.** Ise padhne ke liye bhi 64-bit type chahiye: C++ me `long long`, Java me `long`.

### Output ke sawaal

- Bablu kuen se kitna door ja sakta hai? Lagbhag n/2, yaani kisi bhi taraf 5 · 10^17 metre tak. Iske liye bhi 64 bit chahiye.
- Kya jawab 0 ho sakta hai? Step 2 me dekhenge ki kabhi nahi hota.

Limit 10^18 pehle hi bahut kuch bata deti hai. Har move ke liye ek step wala loop ek sawaal ke liye 10^18 steps lega. Ye bahut dheema hai, isliye hume formula chahiye.

## Hal tak pahuncho

**Step 2: plan karo.** Chhote examples, edge cases, brute force, observation.

Chalo pehle 8 moves me se har ek ke baad ki position likhte hain:

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| position | 1 | −1 | 2 | −2 | 3 | −3 | 4 | −4 |

**Example 1:** `n = 1` → 1.

**Kyun ye example?** Ye sabse chhota input hai, aur pehla sign jaanchta hai. Jo program −1 se shuru kare, wo yahin fail hota hai.

**Example 2:** `n = 6` → −3.

**Kyun ye example?** Even `n` west wale move par khatam hota hai, isliye jawab negative hai.

**Example 3:** `n = 4294967295` → 2147483648.

**Kyun ye example?** Jawab 2^31 hai, sabse bade `int` se theek aage. Jo program jawab `int` me rakhe, wo yahan toot jaata hai.

Is step me mile edge cases:

- `n = 1`: sabse chhota input, jawab 1.
- Odd aur even `n`: jawabon ke sign alag hain.
- `n` 2^32 ke paas: jawab `int` ki range se bahar.
- `n = 10^18`: sabse bada input, jawab −5 · 10^17.

### Brute force

Har move chalo:

```
pos = 0
for i in 1 .. n:
    if i is odd: pos = pos + i
    else:        pos = pos - i
```

Ye sahi hai, aur baad me formula jaanchne ka sabse achha auzaar hai. Par isme `n` steps lagte hain. `n = 10^18` par, lagbhag 10^8 steps per second se, ye 300 saal se zyada hai.

### Optimal

**Observation:** moves ko jodiyon me rakho: (1 − 2), (3 − 4), (5 − 6), … Har jodi −1 hai. Yaani har 2 moves Bablu ko theek 1 metre west le jaate hain.

- Agar `n` even hai, to n/2 poori jodiyan hain. Position −n/2 hai.
- Agar `n` odd hai, to (n − 1)/2 poori jodiyan hain, aur phir aakhri move `n` east jaata hai. Position −(n − 1)/2 + n = (n + 1)/2 hai.

Table se jaancho: `n = 6` deta hai −6/2 = −3. `n = 5` deta hai (5 + 1)/2 = 3. `n = 1` deta hai (1 + 1)/2 = 1. Sab sahi. Isse ye bhi dikhta hai ki jawab kabhi 0 nahi hota.

Ek lalchane wala galat raasta hai har `n` ke liye ek hi formula `(n + 1) / 2` likhna, kyunki wo pehle example par chal gaya. **Lekin ye galat jawab deta hai!** `n = 2` par ye 1 deta hai, par Bablu −1 par hai. Ek example kabhi kaafi nahi; odd aur even dono `n` jaancho.

> **Note:** Brute force bekaar mehnat nahi hai. Usi se table ka pattern mila, aur step 4 me usi se formula test hota hai.

## Code likho

**Step 3: code karo.** Helper ke saath pseudocode:

```
position(n):
    pairs = n / 2
    if n is even: return -pairs
    else:         return -pairs + n

read t
repeat t times: read n, print position(n)
```

Ye jaanch lo:

- Kya `n` har jagah **64-bit** hai? C++ me `long long n` aur `long long` return type. `int position(long long n)` jaisa function ab bhi jawab ko 32 bit me kaat deta hai. Java me `long`, aur `Long.parseLong`, `Integer.parseInt` nahi.
- JavaScript me 10^18 2^53 se upar hai, isliye `n` ko `BigInt` se padho aur arithmetic me `2n` use karo.
- Kya odd case `-pairs + n` hai, jahan `pairs = n / 2` integer division se hai? `n = 5` ke liye `pairs` 2 hai, aur −2 + 5 = 3.
- Kya output ek string me banakar ek baar print ho raha hai?

[[code-tabs]]

> **Note:** Yahan `n + 1` overflow nahi ho sakta: 10^18 + 1 9.2 · 10^18 se bahut neeche hai. Hamesha jaancho ki expression sabse badi kaunsi value tak jaata hai, sirf input nahi.

## Jaancho aur seekho

**Step 4: jaancho.** Samples chalao. Step 2 ke edge cases chalao. Phir stress test: 1 se 1000 tak har `n` ke liye `position(n)` ko brute force walk se milao. 1000 chhote cases pal bhar me chalte hain aur dono parity kai baar cover karte hain.

Agar stress test koi farak dhoondhe, to pehla `n` print karo jahan 2 programs alag jawab dete hain. Phir us `n` ko haath se karo. Chhota failing input bug dhoondhne ka sabse tez tareeka hai, code ko ghoorne se kahin tez.

Chalo code ko 3 sawaalon par dekhte hain: `n` = 5, 6 aur 1.

[[visual:sign-walk-dry-run]]

**Time complexity:** har sawaal O(1), kul O(t). Brute force har sawaal O(n) tha.

**Space complexity:** output ke alawa O(1).

Har step se kya mila:

- **Samjho** ne pehla sign pakka kiya aur dikhaya ki 10^18 loop ko mana karta hai.
- **Plan** ne 8 values ki table ko jodi wale observation me badla.
- **Code** ne formula ko 64-bit types wale chhote helper me rakha.
- **Jaancho** ne `n` ki 1000 values par formula ko brute force se milaya.

Aam galtiyan:

- +1 ki jagah −1 se shuru karna: har jawab ka sign ulta.
- Even `n` ke liye bhi odd wala formula lena.
- `n` ya jawab ko 32-bit `int` me rakhna.

Is chapter ke related problems: `handshake-count` (closed form wala sum) aur `equalise-by-increments` (ek aur ginti jo ek observation se milti hai).

Interview follow-ups:

- 1² − 2² + 3² − … ± n² kitna hai? Phir se jodiyan banao: (2k − 1)² − (2k)² = −(4k − 1). Jodne par ± n(n + 1)/2 milta hai, odd `n` ke liye plus sign.
- Agar Bablu sirf move `a` se move `b` tak chale? position(b) − position(a − 1) lo.

**Jab input itna bada ho ki ek ek karke na chal sako, to terms ko group karo jab tak pattern na dikhe.**
