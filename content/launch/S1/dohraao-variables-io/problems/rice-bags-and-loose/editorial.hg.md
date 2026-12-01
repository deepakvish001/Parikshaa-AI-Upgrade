## Samasya

**Mill ke paas `g` grams chawal hai (0 ≤ g ≤ 10^12) aur wo `b` grams ke bore bharti hai (1 ≤ b ≤ 10^6). Poore boron ki ginti aur bache hue khule grams chhapo.**

```text
Input:  25750 5000
Output: 5 750
```

Ye programming ki sabse purani jodi hai: `/` aur `%`. Poore number wala division `g / b` poore bore ginta hai, aur remainder `g % b` wo chawal hai jo bach gaya. Is revision me naya mod sirf size ka hai: `g` 10^12 tak ho sakta hai, isliye kisi bhi operator se pehle type maayne rakhta hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `g` aur `b`. Starter ne inhe pehle hi 64-bit variables me padh liya hai.

- Kya `g` 0 ho sakta hai? **Haan.** Bina chawal wale din 0 bore aur 0 khule grams.
- Kya `g` `b` se chhota ho sakta hai? **Haan.** Tab koi bora poora nahi hota, aur poora `g` khula rehta hai.
- Kya `b` 0 ho sakta hai? **Nahi.** `b` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.
- `g` kitna bada hai? 10^12 tak. `int` ki limit 2147483647 hai, lagbhag 2·10^9. Isliye `g` ko `long long` (C, C++) ya `long` (Java) chahiye.

**Output.** Ek line: poore bore, ek space, khule grams. `25750 5000` ke liye ye `5 750` hai.

**Process.** `g` ko "`b` ke kitne poore bore" aur "kya bacha" me baanto. Poore numbers par `/` aur `%` bilkul yahi karte hain.

> **Note:** Poore numbers `g ≥ 0` aur `b ≥ 1` ke liye 2 baatein hamesha sach hain: `(g / b) × b + g % b` phir se `g` hai, aur `0 ≤ g % b < b`. Inse kisi bhi jawab ko haath se check karo.

## Hal tak pahuncho

Chalo kuch chawal haath se pack karte hain.

**Udaharan 1:** `25750 5000` → `5 750`

Kyun ye example? Ye pehla sample hai. 5 bore 25000 grams lete hain. 6th bore ko 30000 chahiye, jo 25750 se zyada hai. Isliye 5 poore bore, aur 25750 − 25000 = 750 grams khule rehte hain.

**Udaharan 2:** `876543210987 25000` → `35061728 10987`

Kyun ye example? Ye doosra sample hai, aur `g` 2147483647 se bahut upar hai. Check karo: 35061728 × 25000 = 876543200000, aur 876543210987 − 876543200000 = 10987, jo 25000 se kam hai. Ek `int` to is `g` ko rakh bhi nahi sakta.

**Udaharan 3:** `999 1000` → `0 999`

Kyun ye example? Chawal ek bore se kam hai. Poore number wala division 0 deta hai, aur remainder poora `g` hai. Kuch beginners sochte hain ki yahan `%` 0 dega, par `%` wahi lautata hai jo fit nahi hua.

**Udaharan 4:** `5000 5000` → `1 0`

Kyun ye example? Bilkul ek poora bora aur kuch khula nahi. Ye jaanchta hai ki hum `0 5000` ya `1 5000` na chhapein.

**Observations.**

- Boron ki ginti khud `g` jitni badi ho sakti hai (jab `b` 1 ho), isliye `bags` ko bhi 64 bits chahiye.
- Khule grams hamesha `b` se kam hote hain, isliye zyada se zyada 999999. Ye `int` me fit ho jaate, par ek hi type rakhna aasaan aur safe hai.
- Output me pehle bore aate hain. 2 operators ulat dene se numbers galat jagah par chale jaate hain.

> **Note:** C, C++ aur Java me box ka type tay karta hai ki kya fit hoga. 10^12 ko `int` me padhne par saaf error nahi aata. C ka `scanf("%d")` bits ka sirf ek hissa rakhta hai, aur jawab chupchaap galat ho jaata hai.

### Brute force

Tarazu ke saath Tulsi ki tarah socho. Ek bora bharo, phir agla, aur gino, jab tak `b` grams se kam na bache. Ye 25750 grams ke liye chalta hai. Par 1-gram boron ke saath 10^12 grams ke liye 10^12 steps lagenge, bahut dheema. Aur loops abhi humne seekhe bhi nahi.

Ek zyada kaam ka dheema check kaagaz par hi rehta hai: pehle bore nikalo, phir unme laga chawal ghatao.

```text
bags  <- g / b                  (whole-number division)
loose <- g - bags * b
PRINT bags, " ", loose
```

Ye `%` jaisa hi `loose` deta hai, pehle Note ke niyam ki wajah se. Hum ise main tareeke ke checker ki tarah rakhte hain.

### Optimal

```text
READ g, b                (64-bit)
bags  <- g / b
loose <- g % b
PRINT bags, " ", loose
```

Ek division, ek remainder aur ek print. Aur kuch nahi chahiye.

**Ek galat mod.** `g` ko `int` me rakhna. `876543210987 25000` par padhna hi toot jaata hai. `int` box 876543210987 nahi rakh sakta, isliye `g` koi aur number ban jaata hai aur dono jawab galat hote hain. Koi bhi formula likhne se pehle, sabse badi value se type chuno.

**Ek aur galat mod.** 2 operators ki adla-badli: `bags = g % b` aur `loose = g / b`. `25750 5000` par ye `750 5` chhaapta hai. Pehla Note ise turant pakadta hai: 5000 grams ke 750 bore 25750 grams se bahut zyada chawal hai, aur 5 grams ka khula hissa 750 bore nahi chhod sakta.

## Code likho

Submit se pehle ye check karo:

- Kya `g`, `b`, `bags` aur `loose` sab 64-bit (`long long` ya `long`) hain?
- C me kya `printf` har `long long` ke liye `%lld` use karta hai?
- Kya output ek line me `bags`, phir ek space, phir `loose` hai?
- Kya `999 1000` `0 999` chhaapta hai, aur `0 1` `0 0`?
- Kya dono samples par `bags × b + loose` wapas `g` deta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `25750 5000` par dry-run karte hain.

[[visual:rice-bags-dry-run]]

| Step | g | b | bags | loose |
|---|---|---|---|---|
| read | 25750 | 5000 | – | – |
| bags | 25750 | 5000 | 5 | – |
| loose | 25750 | 5000 | 5 | 750 |

Phir `5 750` chhapta hai. Niyam se check karo: 5 × 5000 + 750 = 25750, aur 750 < 5000.

**Time complexity (samay) kya hai?** O(1). Ek division aur ek remainder, `g` kitna bhi bada ho. Bore-dar-bore ginti O(g / b) hoti, 10^12 steps tak. Space bhi O(1) hai: 4 number boxes.

**Dilchasp observations.**

- `/` aur `%` ek jodi hain. Ek batata hai "kitne poore group", doosra "kitna bacha". Is module ke kai problems nayi kahani me yahi jodi hain: note aur sikke, din aur hafte, minute aur ghante.
- JavaScript me `Number` 2^53 − 1 tak exact hai, lagbhag 9·10^15. Hamara `g` zyada se zyada 10^12 hai, isliye `Number` safe hai, aur `g % b` exact hai.
- 64-bit types ke saath operators bilkul nahi badalte. Sirf box ka size badalta hai.

**Aam galtiyan.**

- `g` ke liye `int`, jo 2147483647 ke upar toot jaata hai.
- `/` aur `%` ki adla-badli, jo 2 numbers ko galat roles me chhaapti hai.
- C me `long long` ke liye `%d`, jo galat number chhaapta hai.
- Bore aur khule grams 2 lines me chhapna, jab output ek line maangta hai.

> **Note:** Jab koi value badi ho sakti hai, submit se pehle sabse bada input test karo. Yahan wo `1000000000000 1` hai, jise `1000000000000 0` chhaapna chahiye.

**Related problems.** `metro-card-recharge` paise ko isi jodi se baantta hai. `exam-hall-benches` ulta sawaal poochta hai: kitni benches chahiye taaki koi na chhoote. Wo ceil hai, kaatna nahi.

**Interview follow-up.** Agar khula chawal bhi bhejna ho, kuch bache to ek extra bore me? Tab ginti `g / b` hai, aur 1 zyada jab `g % b` 0 na ho. Bina `if` ke, ye ceil `(g + b - 1) / b` hai, is module ke agle problems ki trick.

**Pehle sabse badi value se type chuno; phir `/` poore bore ginta hai aur `%` bacha hua deta hai.**
