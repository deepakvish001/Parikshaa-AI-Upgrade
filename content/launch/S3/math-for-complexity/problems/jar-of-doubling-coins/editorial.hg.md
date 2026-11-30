## Samasya

**Day 0 par Meher apne gullak me 1 sikka daalti hai, aur day `i` par `2^i` sikke. Har din `k` ke liye print karo ki day `k` ke baad kul kitne sikke hain, day 0 se `k` tak gin kar.**

```
Input:
3
0
1
4

Output:
1
3
31
```

Day 0 ke baad 1 sikka. Day 1 ke baad 1 + 2 = 3. Day 4 ke baad 1 + 2 + 4 + 8 + 16 = 31.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. "k kitna bada ho sakta hai?" aur "kya day k khud gina jaata hai?" yahi do sawaal is samasya ka faisla karte hain.

Statement ko tod kar dekho:

- **Day 0 par 1 sikka, day `i` par `2^i`.** To din 1, 2, 4, 8, 16, aur aage aise hi jodte hain.
- **Day `k` ke baad, day 0 se `k` tak gin kar.** Day `k` khud shaamil hai. Yaani kul `k + 1` din.
- **Har `k` ka jawab.** Kul `t` sawaal hain, har line me ek jawab.

Hal pata nahi, par dhaancha pata hai:

```
jar_total(k) -> 1 + 2 + 4 + ... + 2^k
```

### Input ke sawaal

- Kya `k` 0 ho sakta hai? **Haan.** Jawab 1 hai.
- `k` kitna bada ho sakta hai? **62 tak.**
- Kitne sawaal? **1 se 100.**

### Output ke sawaal

- Sabse bada jawab kitna? Hum dekhenge ki ye 2^63 − 1 = 9223372036854775807 hai. Ye **theek** signed 64-bit `long long` (C++) ya `long` (Java) ki sabse badi value hai. Java me iska naam bhi hai: `Long.MAX_VALUE`.
- To jawab aata hai, par bilkul bhi jagah nahi bachti. Koi bhi kadam jo isse 1 bhi upar jaaye, overflow karta hai.

Ab input, output aur khatra pata hai: aakhri jawab bilkul kinaare par baitha hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `k = 0` → 1.

**Kyun ye example?** Ye sabse chhota din hai. Jo program day `k` khud ginna bhool jaata hai, wo yahan 0 print karta hai.

**Example 2:** `k = 1` → 1 + 2 = 3. `k = 2` → 1 + 2 + 4 = 7. `k = 3` → 1 + 2 + 4 + 8 = 15.

**Kyun ye example?** Chhote totals pattern dikhate hain: 1, 3, 7, 15, 31. Har ek me 1 jodo to milta hai 2, 4, 8, 16, 32: powers of two. To day `k` ke baad total **2^(k+1) − 1** jaisa dikhta hai.

**Example 3:** `k = 30` → 2^31 − 1 = 2147483647.

**Kyun ye example?** Ye theek sabse bada 32-bit `int` hai. Ek din aur, `k = 31`, aur `int` total overflow ho jaata hai.

Ab pattern ko sirf andaaze se nahi, proof se pakka karte hain. Dekho day `k` se theek pehle gullak me kya hai, aur day `k` kya jodta hai:

- Day 1 se pehle gullak me 1 hai. Day 1 2 jodta hai, jo 1 se 1 zyada hai.
- Day 2 se pehle gullak me 1 + 2 = 3 hai. Day 2 4 jodta hai, jo 3 se 1 zyada hai.
- Day 3 se pehle gullak me 7 hai. Day 3 8 jodta hai, jo 7 se 1 zyada hai.

To **har din ke sikke gullak me pehle se pade sab sikkon se 1 zyada hain**. Ye hamesha sach kyun hai? Maan lo day `k` se pehle gullak me `2^k − 1` sikke hain (`k = 0` ke liye sach: 0 hain). Day `k` `2^k` jodta hai. Naya total `2^k − 1 + 2^k = 2 · 2^k − 1 = 2^(k+1) − 1` hai, wahi roop, ek din baad. To ye har din ke liye sach hai:

**1 + 2 + 4 + … + 2^k = 2^(k+1) − 1.**

Binary me bhi dikhta hai: 1 + 2 + 4 + 8 binary me `1111` hai, aur 1 jodne par `10000` milta hai, jo 16 hai.

Observations:

- Day `k` ke baad ka total, akele day `k` ke sikkon ke do gune se zara kam hai. Aakhri term poore jod ka lagbhag aadha hai.
- `k = 62` ke liye jawab 2^63 − 1 hai, sabse badi signed 64-bit value.
- Har sawaal ko zyada se zyada 63 jod chahiye, to loop bhi sasta hai. Khatra overflow ka hai, samay ka nahi.

### Brute force

Din ba din jodo:

```
total = 0
coins = 1
for day from 0 to k:
    total = total + coins
    coins = coins * 2
print total
```

Python me ye sahi hai, kyunki uske integers kabhi overflow nahi hote. C++ ya Java me ek chhupa jaal hai: aakhri din `k = 62` par, jodne ke baad, loop `coins` ko ek baar aur double karke 2^63 bana deta hai. Ye `long long` me nahi aata. Java me ye chupchaap negative number ban jaata hai; C++ me signed overflow undefined behaviour hai. Yahan total ko nuksaan nahi hota, par ye ek bug hai jo hone ka intezaar kar raha hai. Aakhri din ke baad double karna roko.

C++ ya Java me ek lalchane wala shortcut hai seedhe shift ke saath formula: `long long total = (1 << (k + 1)) - 1;`. **Lekin ye galat jawab deta hai!** `1` ek `int` hai, isliye shift 32 bit me hota hai. `k = 31` par program 0 print karta hai, aur `k = 62` par 2147483647. Result ko `long long` me rakhne se kuch nahi hota: nuksaan assignment se pehle hi ho chuka hai.

> **Note:** `1 << x` ka type `1` ka type hai. Jab bhi result 2^31 se aage ja sakta ho, C++ me `1LL << x` aur Java me `1L << x` likho.

### Optimal

Formula lo, par use aise nikalo ki 2^63 kabhi na bane. Seedha code `(1LL << (k + 1)) - 1` `k = 62` par `1LL << 63` banata hai, aur 2^63 signed 64-bit type me nahi aata. C++ me ye undefined behaviour hai. Java me ye sanyog se `Long.MIN_VALUE` deta hai, aur 1 ghatane par ghoom kar sahi jawab aa jaata hai, par ye kismat hai, plan nahi.

Iski jagah, ise waise todo jaise proof todta hai:

```
top = 1LL << k          // 2^k, at most 2^62
total = (top - 1) + top // 2^(k+1) - 1, at most 2^63 - 1
```

Raaste ki har value 2^63 − 1 ya usse neeche rehti hai. Java me wahi `1L << k` se likho, ya chaaho to `k = 62` ke liye seedha `Long.MAX_VALUE` print karo. JavaScript me `Number` sirf 2^53 tak exact hai, to `BigInt` lo: `(1n << BigInt(k + 1)) - 1n`.

> **Note:** Jab jawab theek kisi type ki sabse badi value ho, to sirf aakhri value nahi, beech ki har value jaancho. Upar nikalne wala ek kadam hi sab tod dene ke liye kaafi hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya day `k` khud gina gaya (day 0 se `k`, yaani `k + 1` din)?
- Kya har shift **64-bit** shift hai (`1LL`, `1L`)? JavaScript me kya ye `BigInt` hai?
- Kya code `k = 62` par 2^63 banane se bachta hai?
- Kya har sawaal ki ek output line hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko do sawaalon, `k = 0` aur `k = 3`, par chalate hain aur `top`, `before` aur `total` dekhte hain.

[[visual:jar-dry-run]]

**Time complexity (samay):** formula se har sawaal O(1), loop se O(k); kul zyada se zyada 63 · 100 kadam.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Doubling wale jod par aakhri term haavi hota hai.** Aakhri din kul daale gaye sikkon ka lagbhag aadha jodta hai.
- **Isi liye kuch recursions saste hain.** Agar har level par kaam aadha ho (n + n/2 + n/4 + …), to kul 2n se kam hai, isi formula ko ulta padh kar.
- **Type ki limit par theek baithna sabse mushkil case hai.** Jawab aata hai, par tabhi jab raaste ka koi kadam usse aage na jaaye.

Aam galtiyan:

- Day `k` bhool kar 2^k − 1 print karna.
- `int` shift ya `int` total use karna.
- `(1LL << (k + 1)) - 1` likhna aur `k = 62` par 2^63 banana.

Is chapter ke related sawaal: `rumour-doubling` (ek power of two, ek hi din ke sikke) aur `stair-sum-queries` (closed formula wala ek aur jod, is baar 1 + 2 + … + n).

Interview follow-ups:

- Agar sikke har din teen guna hote? Tab 1 + 3 + 9 + … + 3^k = (3^(k+1) − 1) / 2, usi "guna karo aur ghatao" idea se.
- Agar `k` 100 tak ho sakta? Tab jawab 64 bit me nahi aata; big-integer type lo, ya kisi prime ke modulo me kaam karo.

**Revision card:** 1 + 2 + … + 2^k = 2^(k+1) − 1, kyunki har power of two apne se chhoti sab powers ke jod se 1 zyada hai; `k = 62` ke liye `(1LL << k) - 1 + (1LL << k)` nikalo aur 2^63 kabhi mat banao.

**Jab jawab kisi type ke bilkul kinaare par ho, to raaste ka har kadam bhi uske andar rehna chahiye.**
