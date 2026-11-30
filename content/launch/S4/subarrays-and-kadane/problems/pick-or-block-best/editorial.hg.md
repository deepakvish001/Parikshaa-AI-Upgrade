## Samasya

**`n` rounds ke scores `v[1..n]` diye hain (kuch negative ho sakte hain). 2 numbers print karo: ek subsequence (koi bhi rounds, kram same, kam se kam 1) ka sabse bada total, aur ek subarray (lagaatar rounds, kam se kam 1) ka sabse bada total.**

```
Input:
5
3 -4 2 -1 4

Output:
9 5
```

Pick me hum rounds chhod sakte hain, to hum rounds 1, 3 aur 5 lete hain: `3 + 2 + 4 = 9`. Block me hum block ke andar kuch nahi chhod sakte. Rounds 1 se 5 ka total `3 - 4 + 2 - 1 + 4 = 4` hai, aur sabse accha block rounds 3 se 5 hai: `2 - 1 + 4 = 5`. To hum `9 5` print karte hain.

## Samasya samjho

Turant code par mat koodo. Ye samasya lesson ke 2 shabdon ko saath-saath rakhti hai, aur poori baat unke farak ki hai.

- **Subsequence** rounds ka koi bhi chunaav hai, unke asli kram me. Rounds 1, 3 aur 5 ek subsequence hain. Tum jitne chaho rounds chhod sakte ho, par kam se kam 1 rakhna hoga.
- **Subarray** **lagaatar** rounds ka ek block hai: ek pehla round `lo`, ek aakhri round `hi`, aur beech ka har round. Rounds 3, 4, 5 ek subarray hain. Rounds 1, 3, 5 nahi, kyunki wo 2 aur 4 chhodte hain.

To har subarray ek subsequence bhi hai, par ulta nahi. Isse code se pehle hi ek muft fact milta hai: **pick ka jawab hamesha block ke jawab jitna ya usse bada hai**. Jo bhi block sabse accha ho, coach theek wahi rounds pick bhi kar sakti hai.

Pick me ek chhupi detail bhi hai: kram rakha jaata hai, par **jod** ke liye kram maayne nahi rakhta. `3 + 2 + 4` wahi hai jo `4 + 2 + 3`. To pick asal me "rounds ka koi bhi khaali-nahi set chuno aur jodo" hai.

Ab wo details jo output tay karti hain:

- **Har ek me kam se kam 1 round.** Khaali pick ya khaali block allowed nahi. Yahi is samasya ka jaal hai: jab har score negative ho, to jawab 0 nahi hai.
- **Scores 0 ho sakte hain.** 0 total ko na badhata hai na ghataata.
- **Hum 1 line par 2 numbers print karte hain:** pehle pick, phir block.

Hal ka dhaancha, hal jaanne se pehle:

```
read v -> best pick total -> best block total -> print "pick block"
```

> **Note:** "Subsequence" aur "subarray" milte-julte lagte hain aur jaldi me aasaani se adla-badli ho jaate hain. 1 sawaal poocho: **kya main beech ke items chhod sakta hoon?** Haan matlab subsequence (ya subset, agar kram bhi maayne na rakhe). Nahi matlab subarray. Baaki hal is jawab se nikalta hai.

### Input ke baare me sawaal

- Kitne rounds? **1 se 2 · 10^5 tak.**
- Ek score kitna bada? **-10^9 se 10^9 tak.** Negative, 0 aur positive sab allowed hain.
- Ek total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 rounds hi `int` ki seema paar kar dete hain.

### Output ke baare me sawaal

- Kya jawab negative ho sakta hai? **Haan,** jab har score negative ho. Tab dono jawab sabse bada akela score hain.
- Kya 2 jawab barabar ho sakte hain? **Haan,** jaise jab saare scores positive hon (dono sab kuch lete hain) ya saare negative (dono 1 round lete hain).
- Kya block pick se bada ho sakta hai? **Kabhi nahi,** kyunki har block ek pick bhi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 5`, scores `3 -4 2 -1 4` → `9 5`.

**Kyun ye example?** 2 jawab alag hain, aur ye dikhata hai kyun. Pick -4 aur -1 ke upar se koodta hai. Block kood nahi sakta; wo sirf tay kar sakta hai ki kahan shuru ho aur kahan ruke. Sabse accha block -1 ko rakhta hai kyunki uske baad ka 4 uski keemat chuka deta hai.

**Example 2:** `n = 4`, scores `-6 -2 -9 -3` → `-2 -2`.

**Kyun ye example?** Har round me marks kat-te hain. Dono jawabon me phir bhi kam se kam 1 round hona chahiye, to dono -2 hain, akela round 2. Jo program sirf positive scores jodta hai wo pick ke liye 0 print karta hai, aur 0 se shuru hone wala textbook Kadane block ke liye 0 print karta hai. Yahan dono galat hain.

**Example 3:** `n = 6`, scores `-1 5 -8 3 3 -2` → `11 6`.

**Kyun ye example?** Ye dikhata hai ki block ko kab **naya shuru** karna padta hai. 5 accha hai, par uske baad ka -8 jitna bura hai utna 5 accha nahi. Jo bhi block 5 aur dono 3 rakhta hai use -8 chukaana padta hai aur total sirf `5 - 8 + 3 + 3 = 3` aata hai. Round 4 se dobaara shuru karne par `3 + 3 = 6` milta hai.

Chalo Example 1 par index 0 se shuru karte hain aur pehle pick ke baare me sochte hain. Round dar round chalo aur poocho: "Kya ye round pick me hona chahiye?"

- Round 1, score 3: ise jodne se koi bhi total bada hota hai. Le lo.
- Round 2, score -4: ise jodne se koi bhi total chhota hota hai. Chhod do.
- Round 3, score 2: le lo. Round 4, score -1: chhod do. Round 5, score 4: le lo.

Total `3 + 2 + 4 = 9`. Pick ke liye har round **apne aap** tay hota hai, kyunki chhodna muft hai.

Ab block. Har block haath se likhein? Example 1 me `5 · 6 / 2 = 15` block hain. Jo maayne rakhte hain: rounds 1 se 1 = 3, 3 se 5 = 5, 1 se 5 = 4, 5 se 5 = 4. Sabse accha 5 hai.

Observations:

- **Pick har positive score leta hai aur kuch nahi,** jab tak kam se kam 1 positive score ho.
- **Agar koi score positive nahi, to pick 1 round hai:** sabse bada score. Non-positive scores ke 2 rounds lena kabhi bade wale ko akela lene se behtar nahi.
- **Block chhod nahi sakta, to har round apne padosiyon par asar daalta hai.** Block ko alag idea chahiye.
- **Block ka jawab pick ke jawab se zyada nahi hota.** Kisi bhi output ke liye accha self-check.

### Brute force

Seedha tareeka sab kuch aazmaata hai.

Pick ke liye rounds ka har khaali-nahi set aazmao: aise `2^n - 1` hain. Block ke liye har jodi `lo ≤ hi` aazmao, aisi `n(n + 1)/2` hain, aur har block shuru se jodo.

```
pick = -infinity
for every non-empty set S of rounds:
    pick = max(pick, sum of v over S)
block = -infinity
for lo = 1 to n:
    for hi = lo to n:
        block = max(block, v[lo] + ... + v[hi])
print pick, block
```

Ye saaf taur par sahi hai: ye har mumkin chunaav dekhta hai aur sabse accha rakhta hai. Ye sab-negative wala case bhi sahi karta hai, kyunki ye "minus infinity" se shuru hota hai aur sirf khaali-nahi chunaav dekhta hai.

Ye kitna dheema hai? `2^n` bekaar hai: `n = 60` par hi ye lagbhag 10^18 hai. Block wala hissa `n(n + 1)/2` block me se har ek ko `n` kadam tak me jodta hai, lagbhag `n^3 / 6`, jo `n = 2 · 10^5` ke liye lagbhag 1.3 · 10^15 hai. Prefix sums ke saath bhi, har block O(1) me, ye phir bhi `n^2 / 2 = 2 · 10^10` kadam hai, C++ me bhi kai second. Limit 1 second hai. Hamara `brute.py` theek yahi karta hai, isliye wo sirf `n ≤ 16` wale tests par chalta hai.

### Optimal

**Pick.** Haath wale run ne niyam pehle hi de diya. Ek sabse acche pick ko dekho. Agar usme ek negative score hai, to use hataane se total bada hota hai, jab tak wo akela round na ho. Agar usme koi positive score chhoota hai, to use jodne se total bada hota hai. To sabse accha pick, jab koi score positive ho, theek **saare positive scores** hain (zeros maayne nahi rakhte). Jab koi score positive nahi, tab bhi pick me 1 round hona chahiye, aur sabse accha 1-round pick **sabse bada score** hai; aur non-positive scores jodne se wo sirf ghat sakta hai.

```
posSum = sum of all v[i] > 0
top = largest v[i]
pick = (top > 0) ? posSum : top
```

1 pass, 2 variables. Jab `top` theek 0 ho, dono taraf 0 aata hai, to niyam phir bhi chalta hai.

**Block: Kadane.** Ye lesson wala idea hai. "Sabse accha block kya hai?" poochne ki jagah, har round `i` ke liye ek chhota sawaal poocho:

**Theek round `i` par khatam hone wale block ka sabse accha total kya hai?** Ise `cur(i)` kaho.

Round `i` par khatam hone wala block ya to akela round `i` hai, ya round `i - 1` par khatam hone wala block jisme round `i` joda gaya. Doosri tarah ka sabse accha, round `i - 1` par khatam hone wala sabse accha block use karta hai, jo `cur(i - 1)` hai. To:

```
cur(1) = v[1]
cur(i) = max(v[i], cur(i - 1) + v[i])     // start fresh, or extend
best   = max of all cur(i)
```

Har block kahin na kahin khatam hota hai, to sabse accha block saare `cur(i)` me sabse accha hai. Shabdon me: **har round par, ya to yahan naya block shuru karo, ya pichle round par khatam hue block ko badhao, jo bhi bada ho.** Tum theek tab badhaate ho jab `cur(i - 1)` negative na ho, kyunki negative running total naye round ko sirf neeche kheenchta hai.

Chalo Example 1, `3 -4 2 -1 4`, chalaate hain:

- Round 1: `cur = 3`, `best = 3`.
- Round 2, score -4: `max(-4, 3 + (-4)) = -1`. `best` 3 hi rehta hai.
- Round 3, score 2: `max(2, -1 + 2) = 2`. Purana block negative hai, to naya shuru karo. `best` 3 hi rehta hai.
- Round 4, score -1: `max(-1, 2 + (-1)) = 1`. Badhao. `best` 3 hi rehta hai.
- Round 5, score 4: `max(4, 1 + 4) = 5`. Badhao. `best = 5`.

Aur Example 3, `-1 5 -8 3 3 -2`: `cur` chalta hai -1, 5, -3, 3, 6, 4. Round 4 par purana block (-3) negative hai, to block 3 se naya shuru hota hai, aur `best` 6 par khatam hota hai.

Example 2, sab negative, `-6 -2 -9 -3`: `cur` chalta hai -6, -2, -9, -3. Har baar purana `cur` negative hai, to har round naya shuru karta hai, aur `cur` bas score hai. `best` -2 hai. Koi special case nahi chahiye, **jab tak `cur` aur `best` `v[1]` se shuru hon.**

**Ye sahi kyun hai?** `i` par induction se: `cur(1) = v[1]` round 1 par khatam hone wala akela block hai. Agar `cur(i - 1)` round `i - 1` par khatam hone wale block ka sabse accha total hai, to `i` par khatam hone wala koi bhi block ya to akela `[i]` hai, total `v[i]` ke saath, ya `i - 1` par khatam hone wala koi block plus `v[i]`, jiska sabse accha `cur(i - 1) + v[i]` hai. In 2 ka max `i` par khatam hone wala sabse accha block hai. Kyunki har block kisi round par khatam hota hai, saare `i` par max sabse accha block hai.

Ab lalchaane wale galat mod.

Pehla hai pick ko "bas positive scores jodo" maan lena, bina kisi check ke. Example 1 par ye 9 print karta hai, sahi. **Par ye galat jawab deta hai!** Example 2 par koi positive score nahi, to jod 0 hai, aur ye 0 print karta hai. Wahan kam se kam 1 round ka koi pick 0 ka nahi. Sabak: jab samasya "kam se kam 1" kahe, to khaali chunaav mana hai, aur uska total, 0, galti se kabhi nahi aana chahiye.

Doosra hai same number do baar print karna: "sabse accha total sabse accha total hai". Ye us 1 shabd ko nazarandaaz karta hai jo samasya banaata hai. Example 1 par ye `9 9` print karta hai, par koi block 9 ka nahi: rounds 1, 3 aur 5 lagaatar nahi hain. Sabak: jawab dobaara use karne se pehle padho ki har sawaal kis tarah ka chunaav allow karta hai.

Teesra hai wo textbook Kadane jo tumne shayad kahin aur dekha ho: `cur = 0, best = 0`, har score jodo, `cur` negative ho to use 0 par reset karo. Ye tab chalta hai jab kam se kam 1 score positive ho. Example 2 par ise kabhi positive running sum nahi dikhta, to `best` 0 hi rehta hai, aur ye block ke liye 0 print karta hai. Ye khaali block ka total hai. Sabak: **`best` ko ek asli block se shuru karo**, `v[1]`, ya har mumkin total se neeche ki value se, jaise C++ me `LLONG_MIN` ya Java me `Long.MIN_VALUE`. Jab scores negative ho sakte hon to 0 se kabhi nahi.

> **Note:** Kadane ka `cur = max(v[i], cur + v[i])` aur "negative ho to 0 par reset" milte-julte dikhte hain par alag hain. Pehla block me hamesha kam se kam 1 round rakhta hai. Doosra 0 keemat ka khaali block allow karta hai. Sab-negative input par sirf pehla sahi hai.

**C++: dono jawab 1 pass me, `long long`.**

```cpp
long long posSum = max(v[0], 0LL);
long long top = v[0];
long long cur = v[0];
long long best = v[0];
for (int i = 1; i < n; i++) {
    long long x = v[i];
    if (x > 0) posSum += x;
    top = max(top, x);
    cur = max(x, cur + x);
    best = max(best, cur);
}
long long pick = top > 0 ? posSum : top;
cout << pick << " " << best << "\n";
```

`max(v[0], 0LL)` ko `LL` chahiye: `std::max` dono arguments same type ke chahta hai, aur seedha `0` ek `int` hai. Har variable ko round 1 (0-based code me `v[0]`) se shuru karna hi dono jawabon ko sachcha rakhta hai jab saare scores negative hon.

**Java: wahi `long` aur `Math.max` ke saath.**

```java
long posSum = Math.max(v[0], 0L);
long top = v[0];
long cur = v[0];
long best = v[0];
for (int i = 1; i < n; i++) {
    long x = v[i];
    if (x > 0) posSum += x;
    top = Math.max(top, x);
    cur = Math.max(x, cur + x);
    best = Math.max(best, cur);
}
long pick = top > 0 ? posSum : top;
System.out.println(pick + " " + best);
```

Scores ko `in.nextLong()` se `long[]` me padho. Yahan har total, `posSum`, `cur` aur `best`, `long` hona chahiye; unme 1 `int` bhi 2^31 - 1 ke paar ghoomne aur jeetne wali team ke liye negative number print karne ke liye kaafi hai.

## Code likho

Agar 2 niyam saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Jab kuch positive na ho, kya pick sabse bade score par aata hai?
- Kya `cur` aur `best` pehle score se shuru hote hain, 0 se nahi?
- Kya update `cur = max(v[i], cur + v[i])` hai, taaki block me hamesha kam se kam 1 round ho?
- Kya saare totals 64-bit hain?
- Kya pehle pick print hota hai, phir block?

[[code-tabs]]

Saare 5 programs scores ek baar padhte hain aur 4 numbers rakhte hain: positive scores ka jod, sabse bada score, Kadane ka `cur` aur `best`. Python, C++ aur Java scores ko list me rakhte hain; C aur JavaScript to har score padhte hi sab update kar dete hain. C++, Java aur C 64-bit integers use karte hain; JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to 2 · 10^14 ke totals safe hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki pick kaise badhta hai aur Kadane "naya shuru" aur "badhao" me kaise chunta hai.

[[visual:pick-block-dry-run]]

Pick chalta hai 3, 3, 5, 5, 9: ye sirf positive scores par hilta hai. Kadane ka `cur` chalta hai 3, -1, 2, 1, 5: ye round 3 par naya shuru karta hai, kyunki -1 sirf 2 ko neeche kheenchta, aur rounds 4 aur 5 par badhata hai. Sabse accha block 5 par khatam hota hai, aur program `9 5` print karta hai.

**Time complexity:** O(n). Scores par 1 pass, har round par kuch comparisons aur jod. `n = 2 · 10^5` ke liye ye 10^6 kadam se kam hai, jabki block ka brute force prefix sums ke saath bhi `2 · 10^10` hai.

**Space complexity:** scores rakhne ke liye O(n), ya O(1) agar padhte-padhte update karo, jaise C aur JavaScript programs karte hain.

Dilchasp observations:

- **Subsequence matlab har item akela tay hota hai; subarray matlab items apne padosiyon se bandhe hain.** Isi liye pick ek seedha filter hai aur block ko Kadane chahiye.
- **Pick ≥ block, hamesha.** Har block ek pick hai.
- **"Kam se kam 1" 0 wale jawab ko khatam karta hai.** Dono sawaalon me khaali chunaav allowed nahi.
- **Kadane matlab "yahan khatam hone wala sabse accha block".** Har round par poocha gaya ek chhota sawaal bade sawaal ka jawab deta hai.
- **`v[1]` se shuru karna sab-negative case ko muft me sambhaal leta hai.** Koi special case nahi, koi flag nahi.

Humne kaise test kiya:

- Brute force ne, rounds ka har set aur har block aazmaakar, har chhota test check kiya.
- Jin tests me har score negative hai, ya 0 ke saath non-positive, wo 0 se shuru hone wale pick ya Kadane ko pakadte hain.
- Jin tests me bade faayde aur unse bade nuksaan beech me hain, wo pick aur block ko bahut alag banaate hain, aur same jawab do baar print karne ko pakadte hain.
- Negatives ke beech 1 positive score wale tests check karte hain ki block aur pick dono use dhoondh lein.
- 10^9 ke scores wale tests totals ko 2^31 ke paar le jaate hain aur `int` totals ko pakadte hain.
- `n = 2 · 10^5` wale tests pakka karte hain ki O(n) ya O(n log n) se dheema kuch na bache.

Aam galtiyan:

- Jab koi score positive na ho to pick ke liye 0 print karna.
- Kadane ke `best` ko 0 se shuru karna, ya `cur` ko 0 par reset karna.
- Block ke liye pick ka jawab use karna.
- Kisi total ko `int` me rakhna.
- C++ me `long long` aur `int` ke saath `max(v[0], 0)` likhna, jo compile nahi hota.

Is chapter ki related samasyaayein: `cricket-best-spell` (akela Kadane, sabse acche block ki jagah ke saath), `positive-stretches-count` (sabse accha dhoondhne ki jagah blocks ginna), aur `longest-best-stretch` (sabse accha block, aur ties me sabse lamba).

Interview follow-ups:

- **Agar ye bhi print karna ho ki kaunse rounds sabse accha block banaate hain to?** Yaad rakho ki maujooda block kahan shuru hua: jab bhi Kadane naya shuru kare to `start = i` set karo, aur jab bhi `best` sudhre to `start` aur `i` save karo.
- **Agar pick 2 paas-paas ke rounds na le sake to?** Tab rounds phir se bandh jaate hain, aur ye ek chhoti dynamic programming samasya ban jaati hai: round `i` tak ka sabse accha total round `i` chhodne aur use lekar `i - 2` tak ke sabse acche me jodne ka max hai.
- **Agar rounds ek gola banaayein, to block aakhri round se pehle par ghoom sake to?** Jawab normal Kadane aur total minus sabse chhota block ka max hai, sab-negative case ka dhyaan rakhte hue. Wo `circular-ring-best-sum` hai.
- **Agar block me kam se kam `k` rounds hon to?** Prefix sums ko `pre[i - k]` ke running minimum ke saath milaao. Wo `best-stretch-min-length-k` hai.
- **Agar sabse acche jod ki jagah sabse accha guna chahiye to?** Yahan khatam hone wale block ka sabse bada aur sabse chhota guna dono rakho, kyunki negative guna negative positive ban jaata hai.

**Revision card:** pick = positive scores ka jod, ya sabse bada score agar koi positive nahi; block = `v[1]` se Kadane: `cur = max(v[i], cur + v[i])`, `best = max(best, cur)`; sab negative → dono sabse bada score, kabhi 0 nahi; O(n), 64-bit.

**Pehle poocho "kya main beech ke items chhod sakta hoon?": agar haan, to har item apne aap chuna jaata hai; agar nahi, to Kadane ka "naya shuru karo ya badhao" sabse accha block deta hai, aur asli round se shuru karna jawab ko sachcha rakhta hai jab sab kuch negative ho.**
