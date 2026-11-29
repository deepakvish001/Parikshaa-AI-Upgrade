## Samasya

**Ek knockout carrom tournament `n` players se shuru hota hai. Har round me players ke jode bante hain, har haarne wala bahar jaata hai, aur jo player akela bachta hai use agle round ka bye milta hai. Har `n` ke liye print karo ki 1 champion bachne tak kitne round lage, aur kul kitne match khele gaye.**

```
Input:
3
8
5
1

Output:
3 7
3 4
0 0
```

8 players ke saath round aise chalte hain: 8 → 4 → 2 → 1: 3 round aur 4 + 2 + 1 = 7 match. 5 players ke saath 5 → 3 → 2 → 1: phir se 3 round, par sirf 2 + 1 + 1 = 4 match. 1 player ke saath khelne ko kuch nahi.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. "n kitna bada ho sakta hai?" batata hai ki kya tum har match ek-ek karke khel sakte ho.

Statement ko tod kar dekho:

- **Players ke jode bante hain, haarne wale bahar.** `n` players wale round me `n / 2` match hote hain (integer division).
- **Akele player ko bye milta hai.** Jab `n` odd hai, 1 player bina khele aage jaata hai.
- **To ek round ke baad** bache players hain `n / 2` jeetne wale aur bye wala, agar hai. Ye integer division me `(n + 1) / 2` hai, yaani ceil(n / 2).
- **Do jawab:** rounds ki ginti aur matches ki ginti.

Hal pata nahi, par dhaancha pata hai:

```
answer(n) -> (rounds, matches)
```

### Input ke sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab jawab `0 0` hai.
- `n` kitna bada ho sakta hai? **10^18 tak.** Iske liye `long long` (C++) ya `long` (Java) chahiye.
- Kitne sawaal? **1 se 100.**

### Output ke sawaal

- Sabse zyada match kitne? **10^18 − 1**, to iske liye bhi 64-bit type chahiye.
- Sabse zyada round kitne? **60**, jaise hum dekhenge.

Hum 10^18 match ek-ek karke nahi khel sakte. Par shayad zaroorat hi nahi.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 1` → 0 round, 0 match.

**Kyun ye example?** Ye sabse chhota input hai. Jo program hamesha kam se kam 1 round khelta hai, wo `1 0` print karke fail hota hai.

**Example 2:** `n = 8` → 8 → 4 → 2 → 1: 3 round, 7 match.

**Kyun ye example?** 8 ek power of 2 hai. Kabhi bye nahi milta, aur har round players ko theek aadha karta hai.

**Example 3:** `n = 5` → 5 → 3 → 2 → 1: 3 round, 4 match.

**Kyun ye example?** 5 power of 2 nahi hai. Pehle round ka bye 3 players rakhta hai, 2 nahi, isliye seedhe aadha karne se 1 round zyada lagta hai.

**Example 4:** `n = 6` → 6 → 3 → 2 → 1: 3 round, 3 + 1 + 1 = 5 match.

**Kyun ye example?** Yahan bye doosre round me aata hai, pehle me nahi. Bye kisi bhi round me aa sakta hai.

Matches wala column dekho: 8 players → 7, 5 players → 4, 6 players → 5, 1 player → 0. Hamesha `n − 1`. Kyun?

- Har match theek 1 player ko ghar bhejta hai.
- Bye kisi ko ghar nahi bhejta.
- Aakhir me theek 1 player bachta hai, to theek `n − 1` players ghar gaye.

To theek `n − 1` match hue. Koi simulation chahiye hi nahi. Matches aur byes ka kram isse nahi badalta.

Ab rounds. Sabse bada `n` likho jo `r` round me khatam hota hai:

| rounds | sabse bada n |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| r | 2^r |

To `n` ko theek `r` round tab lagte hain jab **2^(r−1) < n ≤ 2^r**. Yaani **rounds = ceil(log2 n)**. Wajah ye hai. Maan lo 2^(r−1) < n ≤ 2^r. 1 round ke baad ceil(n / 2) players hain, aur 2^(r−2) < ceil(n / 2) ≤ 2^(r−1). To 1 round hame table me theek 1 row upar le jaata hai. `r` round ke baad 1 player bachta hai.

`n ≤ 10^18` aur 2^60 ≈ 1.15 · 10^18 ke saath, zyada se zyada 60 round hain.

### Brute force

Tournament ko round dar round khelo:

```
rounds = 0, matches = 0
while n > 1:
    matches = matches + n / 2
    n = n / 2 + n % 2
    rounds = rounds + 1
```

Ye pehle se tez hai: har round `n` ko aadha karta hai, to loop zyada se zyada 60 baar chalta hai. Ye brute force sirf isliye hai kyunki matches ke liye `n − 1` use karne ki jagah har round khelta hai.

Rounds ke liye ek lalchane wala shortcut hai "gino ki `n` ko kitni baar aadha kar sakte ho", `n = n / 2` se. **Lekin ye galat jawab deta hai!** Wo loop bye wale player ko phenk deta hai. `n = 5` par wo 5 → 2 → 1 chalta hai aur 2 round print karta hai. Asli tournament ko 3 chahiye. Seedha aadha karna floor(log2 n) deta hai, aur hame ceil(log2 n) chahiye. Dono sirf tab barabar hain jab `n` power of 2 ho.

Doosra shortcut hai C++ me `ceil(log2((double)n))`. Ye bhi galat hai, zyada chupe tareeke se. `n = 2^50 + 1 = 1125899906842625` lo. log2(n) ki asli value lagbhag 50.0000000000000013 hai. Uske sabse paas ka `double` theek 50 hai, to `ceil` 50 deta hai, par jawab 51 hai.

> **Note:** 50 ke paas `double` sirf lagbhag 7 · 10^(−15) ki chhalang me badh sakta hai. Usse chhota koi bhi extra hissa kho jaata hai. Chhote tests ye kabhi nahi dikhate, isliye bug tab tak bacha rehta hai jab tak power of 2 ke paas bade `n` wala test na aaye.

### Optimal

Dono jawab integers se nikalo:

```
rounds = 0
while n > 1:
    n = (n + 1) / 2     (integer division: the winners plus the bye)
    rounds = rounds + 1
matches = original n - 1
```

Har sawaal me loop zyada se zyada 60 baar chalta hai. Matches ek subtraction hai.

> **Note:** `(n + 1) / 2` ceil(n / 2) likhne ka integer tareeka hai. `n = 10^18` par `n + 1` aaram se 64-bit type me aata hai, to overflow nahi hota.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `n` **64-bit** me padha gaya (`long long`, `long`), aur kya matches 64-bit me print hote hain?
- Kya loop `(n + 1) / 2` use karta hai, `n / 2` nahi?
- Kya `n = 1` par `0 0` aata hai?
- Kya matches ke liye asli `n` bacha kar rakha, loop ke badalne se pehle?
- JavaScript me kya `n` ek `BigInt` hai? 10^18 2^53 se bahut upar hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko do tournaments, `n = 1` aur `n = 6`, par chalate hain aur players ko ghat-te dekhte hain.

[[visual:knockout-dry-run]]

**Time complexity (samay):** rounds ke liye har sawaal O(log n): zyada se zyada 60 kadam, to kul zyada se zyada 60 · 100 kadam. Matches O(1) hain.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Jo gayab hota hai use ginna aksar jo hota hai use ginne se aasan hai.** Har match 1 player hatata hai, to matches bina simulation ke `n − 1` hain.
- **Bye ke saath aadha karna ceil hai, floor nahi.** `(n + 1) / 2` bye wale player ko rakhta hai; `n / 2` use kho deta hai.
- **Rounds log2 n ki tarah badhte hain.** 10^18 players ko bhi sirf 60 round chahiye. Isiliye aadha karne wale loops itne saste hain.

Aam galtiyan:

- `n / 2` use karna aur bye bhool jaana (har us `n` par galat jo power of 2 nahi).
- `double` par `ceil(log2(n))` lagana (2^50 + 1 jaisi values par galat).
- Matches ko `int` me rakhna.

Is chapter ke related sawaal: `halving-steps` (bina bye ke aadha karna, jo floor wala version hai) aur `rumour-doubling` (wahi powers of 2, upar ki taraf padhi hui).

Interview follow-ups:

- Agar sab ek doosre se ek baar khelen (league, knockout nahi)? Tab n · (n − 1) / 2 match hain. `n = 10^18` par ye lagbhag 5 · 10^35 hai, 64 bits se bahut aage.
- Kul kitne bye diye gaye? Har round jisme players odd hain, 1 bye deta hai. Unhe usi loop me gino.

**Revision card:** rounds = ceil(log2 n), integers me `n = (n + 1) / 2` se nikalo; matches = `n − 1` kyunki har match theek 1 player hatata hai.

**Jab har kadam theek ek cheez hatata hai, to kadmon ki ginti bas utni hai jitni cheezon ko jaana tha.**
