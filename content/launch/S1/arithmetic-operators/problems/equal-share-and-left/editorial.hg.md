## Samasya

**Ek jar me `s` toffees hain (0 ≤ s ≤ 10^6) aur ek class me `k` bachche (1 ≤ k ≤ 1000). Har bachche ko barabar toffees milti hain, jitni zyada ho sake. Har bachche ka hissa aur jar me bachi toffees chhapo.**

```text
Input:  17 5
Output: 3 2
```

Barabar baantna division ka sabse purana use hai. Nayi baat ye hai ki bacha hua hissa utna hi zaroori hai jitna har ek ka hissa.

## Samasya samjho

Bounds dheere padho. Har ek code ke baare me kuch batata hai.

**Input.** 2 poore numbers, `s` aur `k`, aapke liye pehle se padhe hue.

- Kya `s` 0 ho sakta hai? **Haan.** Khaali jar se hissa 0 aur bacha 0.
- Kya `k` 0 ho sakta hai? **Nahi.** Sabse chhoti class me 1 bachcha hai. Ye zaroori hai, kyunki 0 se bhaag dena runtime error hai.
- Kya `s`, `k` se chhota ho sakta hai? **Haan.** Tab kisi ko toffee nahi milti, aur saari jar me reh jaati hain.
- Kya values `int` me fit hoti hain? **Haan.** Sabse badi 1000000 hai.

**Output.** Ek space ke saath 2 numbers: hissa, phir bachi toffees.

**Process.** Rounds me socho. Ek round me Mrs. Fernandes saare `k` bachchon ke paas se guzarti hain aur har ek ko 1 toffee deti hain. Poora round tabhi ho sakta hai jab jar me abhi bhi kam se kam `k` toffees hon. Poore rounds ki ginti hissa hai. Jab wo rukti hain tab jar me jo hai, wo bacha hua hai.

> **Note:** "Jitni zyada ho sake" hi jawab ko ek banata hai. 17 toffees aur 5 bachchon me har ek ko 2 dena aur 7 rakhna bhi fair hai, par wo jitna ho sake utna nahi. Bacha hua hamesha `k` se chhota hona chahiye. Agar wo `k` ya zyada hota, to wo ek round aur kar sakti thi.

## Hal tak pahuncho

Chalo kaagaz par kuch jar baantte hain.

**Udaharan 1:** `17 5` → `3 2`

Kyun ye example? Ye pehla sample hai. 3 rounds me 15 toffees lagti hain aur 2 bachti hain. Dono hisse 0 se upar, normal case.

**Udaharan 2:** `3 7` → `0 3`

Kyun ye example? Ye doosra sample hai. Toffees bachchon se kam hain. Integer division 3 / 7 = 0 deta hai, aur saari 3 toffees bachti hain.

**Udaharan 3:** `20 4` → `5 0`

Kyun ye example? Toffees bilkul barabar bant jaati hain. Remainder 0 hai, aur humein use chhapna hai.

**Udaharan 4:** `19 5` → `3 4`

Kyun ye example? Normal maths me 19 / 5 3.8 hai. Jo program round karta hai, wo har ek ko 4 dega, jisme 20 toffees chahiye. Jar me sirf 19 hain. Ye case rounding pakadta hai.

**Observations.**

- Hissa quotient `s / k` hai. Bacha hua remainder `s % k` hai.
- `share * k + left` hamesha wapas `s` deta hai. Isi se jawab jaanchte hain.
- Kyunki `k` kam se kam 1 hai, yahan `/` aur `%` hamesha safe hain.

### Brute force

Bilkul wahi karo jo teacher karti hain, round by round.

```text
share ← 0
WHILE s ≥ k:
    s ← s − k          (one round: 1 toffee to each child)
    share ← share + 1
PRINT share, s
```

Jab loop rukta hai, jar me `k` se kam toffees hoti hain, to `s` hi bacha hua hai. Ye sahi hai aur bharosa karna aasaan hai. Par jab `k` chhota ho to ye dheema hai: 1000000 toffees aur 1 bachche ke saath ye 1000000 rounds chalta hai. Isme loop bhi chahiye, jo baad me aayega. Division saare rounds ek step me gin leta hai.

### Optimal

```text
READ s, k
share ← s / k       (whole-number division)
left  ← s % k       (remainder)
PRINT share, " ", left
```

**Ek galat mod.** Rounding. "19 / 5 3.8 hai, jo 4 ke paas hai, to har bachche ko 4." Python me `round(s / k)` yahi karta hai. Tab bacha hua 19 − 4 × 5 = −1 hai, toffees ki negative ginti. Integer division decimal hissa jaan-boojhkar kaatta hai. Barabar baantne me jar se zyada kabhi nahi dena chahiye.

**Ek aur galat mod.** `left = s - share`. Ye ek bachche ka hissa ghatata hai, poori class ka nahi. `17 5` ke liye ye `3 14` chhaapta hai. Sahi roop `s - share * k` hai, jo `s % k` jaisi hi value deta hai.

**Teesra galat mod.** `/` aur `%` ulte karna, to `17 5` `2 3` chhaapta hai. Ek jaldi check: bacha hua `k` se chhota hona chahiye. Agar aapka doosra number nahi hai, to phir se dekho.

> **Note:** 2 inputs ka order maayne rakhta hai. `s / k` hai "har bachche ki toffees". `k / s` ek alag sawaal hai, aur jab `s` 0 ho to ye runtime error ke saath crash hota hai.

## Code likho

Kaam 2 lines ka hai. Submit se pehle check karo:

- Kya hissa `s / k` (C, C++, Java), `s // k` (Python) ya `Math.trunc(s / k)` (JavaScript) hai?
- Kya bacha hua `s % k` hai?
- Kya dono operators ke left me `s` hai, aur right me `k`?
- Kya main pehle hissa, phir bacha hua, ek space ke saath chhaapta hoon?
- Kya maine `0 1`, `3 7`, `19 5` aur `1000000 1` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `17 5` par dry-run karte hain.

[[visual:toffee-share-dry-run]]

| Step | s | k | share | left | printed |
|---|---|---|---|---|---|
| read | 17 | 5 | – | – | – |
| share | 17 | 5 | 3 | – | – |
| left | 17 | 5 | 3 | 2 | – |
| print | 17 | 5 | 3 | 2 | `3 2` |

Ulta jaancho: 3 × 5 + 2 = 17, aur 2, 5 se chhota hai. Dono niyam sahi hain, to jawab sahi hai.

**Time complexity (samay) kya hai?** O(1). Ek division, ek remainder aur ek print. Brute force O(s / k) hai: ye har round ke liye ek baar chalta hai.

**Space complexity kya hai?** O(1): 4 boxes, `s`, `k`, `share` aur `left`.

**Dilchasp observations.**

- Jab `k` 1 ho, to hissa `s` hai aur kuch nahi bachta. Ek bachcha poora jar le leta hai.
- Jab `s`, `k` ka multiple ho, to bacha hua 0 hai. To `s % k == 0` "bilkul barabar bantta hai" ka test hai, jo aap aksar use karoge.
- Yahi 2 lines minutes ko ghanton me, digits ko das me, aur dinon ko hafton me todti hain. Sirf group ka size badalta hai.

**Aam galtiyan.**

- Hisse ko kaatne ki jagah round karna.
- `s - share * k` ki jagah `s - share` likhna.
- `/` aur `%` ko ulta karna, ya `s` aur `k` ko ulta karna.
- Python me `/` use karna, jo `3` ki jagah `3.4` chhaapta hai.

> **Note:** Negative bacha hua, ya `k` ya zyada bacha hua, pakka bug ka nishaan hai. Haath se try kiye har test par ye 2 limits jaancho.

**Related problems.** `last-digit-and-rest` yahi baantna 10 ke groups ke saath hai. `days-to-weeks-days` dinon ko 7 ke hafton me baantta hai.

**Interview follow-up.** Agar Mrs. Fernandes chahti hain ki har toffee de di jaaye, to kuch bachchon ko 1 extra mile? Tab `s % k` bachchon ko `share + 1` milti hain aur baaki ko `share`. `17 5` ke liye: 2 bachchon ko 4 aur 3 bachchon ko 3, aur 2 × 4 + 3 × 3 = 17. Yahi 2 operators iska jawab dete hain.

**Barabar hissa `s / k` hai, bacha hua `s % k` hai, aur bacha hua hamesha `k` se chhota hota hai.**
