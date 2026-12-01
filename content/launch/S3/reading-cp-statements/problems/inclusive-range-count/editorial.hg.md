## Samasya

**`k`, `a`, `b` aur `q` ranges `[l, r]` diye hain (dono sire shaamil, 10^18 tak). Har range ke liye print karo ki usme kitne numbers `k` ke multiples hain, aur kitne na `a` se divisible hain na `b` se.**

```
Input:
3 3 2 3
1 10
3 9
7 7

Output:
3 3
3 2
0 1
```

`1..10` me 3 ke multiples 3, 6 aur 9 hain, aur na 2 se na 3 se divisible numbers 1, 5 aur 7 hain. `3..9` me 3 ke multiples phir se 3, 6 aur 9 hain, kyunki 3 khud range me hai, aur rakhe gaye numbers 5 aur 7 hain. `7..7` me 1 number hai, 7: 3 ka multiple nahi, aur rakha gaya.

## Samasya samjho

**Statement padhna.** Yahan ka maths school ka maths hai: remainder ke saath division. Aisi problems par lagbhag har galat jawab 4 phrases ko jaldi me padhne se aata hai, to pehle unhe padhte hain.

Apne shabdon me: Kolkata ki ek lottery press `l, l + 1, ..., r` numbers wale tickets chhaapti hai. Jin tickets ka number `k` ka multiple hai unhe gold seal milti hai. Jin tickets ka number `a` se ya `b` se divisible hai wo phenk diye jaate hain; baaki bechne ke liye rakhe jaate hain. Har print run ke liye hum seal wale tickets aur rakhe gaye tickets ginte hain.

Phrases:

- **"`l` se `r` tak, dono sire shaamil".** "Inclusive" ka yahi matlab hai. Range `3..9` me 7 numbers hain: 3, 4, 5, 6, 7, 8 aur 9. Iska size `r - l + 1` hai, `r - l` nahi. Aur agar `l` `k` ka multiple hai, to ticket `l` ko seal milti hai.
- **"na `a` se divisible na `b` se".** Na ... na ka matlab: `a` se divisible nahi, **aur** `b` se divisible nahi. Iska matlab "dono se ek saath divisible nahi" nahi hai. `a = 2` aur `b = 3` ke saath number 4 2 se divisible hai, to wo phenka jaata hai, chahe wo 3 se divisible nahi.
- **"`1 ≤ l ≤ r ≤ 10^18`".** Ek range me 10^18 numbers ho sakte hain. Hum unhe 1 ke baad 1 nahi dekh sakte. Har value ko 64-bit integer bhi chahiye: C++ me `long long`, Java me `long`. 32-bit `int` sirf 2147483647 tak rakhta hai.
- **"`1 ≤ k, a, b ≤ 10^18`".** 3 divisors bhi 64-bit hain. Ye line problem ka sabse mushkil jaal chhupaati hai, `a` aur `b` ka least common multiple, jisse hum neeche milenge.

**Statements ise saaf kyun likhte hain.** Rozana ki English me "between 3 and 9" saaf nahi: kuch log 3 aur 9 shaamil karte hain, kuch nahi. Programmers ki apni aadat hai, half-open range: Python ka `range(3, 9)` 8 par ruk jaata hai, aur C++ loop `for (i = l; i < r; i++)` kabhi `r` tak nahi pahunchta. Contest statement "inclusive", "both ends included" jaise shabdon se, ya `l ≤ x ≤ r` jaise formula se shak door karta hai. Jab aisa shabd dikhe, aage badhne se pehle uske paas range ka size likh do, `r - l + 1`.

Ab budget. `q` 10^5 tak hai, aur har range me 10^18 numbers ho sakte hain. Range par chalna bekaar hai: 10^9 simple steps per second par 10^18 steps 30 saal se zyaada lete hain. To har range kuch divisions ki, `O(1)`, honi chahiye, chahe wo kitni bhi lambi ho.

Output ke sawaal:

- Kya print karna hai? `q` lines, har ek me 2 numbers: seal wale, phir rakhe gaye.
- Kya ginti 0 ho sakti hai? Haan. Kya 10^18 ho sakti hai? Haan, `k = 1` aur range `1..10^18` ke liye. To ginti bhi 64-bit hai.

> **Note:** "Inclusive", "na ... na" aur har limit ka size, sab padhna hai. Kisi bhi formula se pehle likho: range `[l, r]` me kitne numbers hain? Phir apna jawab range `[7, 7]` par check karo. Wo 1 hona chahiye.

## Hal tak pahuncho

Hum chhote examples haath se karte hain, har ek 1 jaal ke liye chuna gaya.

**Example 1:** sample 1, `k = 3`, `a = 2`, `b = 3`, ranges `1..10`, `3..9` aur `7..7`.

**Kyun ye example?** Range `3..9` 3 ke multiple par shuru hoti hai. Multiples 3, 6 aur 9 hain: 3. Ek jaldi ka formula, "9 tak ke multiples, minus 3 tak ke multiples", `3 - 1 = 2` deta hai. Wo shuru wala 3 phenk deta hai. Range `7..7` me theek 1 number hai, jo check karta hai ki hamara size `r - l + 1` hai. Rakhe gaye ginti ke liye, `1..10` me 2 se divisible numbers 2, 4, 6, 8, 10 hain (5 numbers), 3 se 3, 6, 9 (3 numbers), aur dono se sirf 6. To `10 - (5 + 3 - 1) = 3` numbers rakhe jaate hain: 1, 5 aur 7.

**Example 2:** sample 2, `k = 7`, `a = 1000000007`, `b = 999999999999999989`, ranges `1..10^18` aur `999999999999999989..10^18`.

**Kyun ye example?** Ye 64-bit arithmetic aur least common multiple ko test karta hai. Ye `a` aur `b` koi factor share nahi karte, to `lcm(a, b) = a · b`, lagbhag 10^27. Ye 10^18 se bahut zyaada hai, to hamari ranges me koi number dono se divisible nahi. `1..10^18` me `a` ke `10^18 / 1000000007 = 999999993` multiples hain aur `b` ka 1 multiple, to rakhe gaye ginti `10^18 - 999999993 - 1 = 999999999000000006` hai. Jo program lcm ko bina dhyaan ke 64 bits me nikaalta hai use ek wrap hua, galat lcm milta hai, aur uska jawab 14 se galat hota hai. Hum theek dekhenge kyun.

**Example 3:** sample 3, `k = a = b = 1`, range `1..10^18`.

**Kyun ye example?** Har number 1 ka multiple hai, to 10^18 tickets ko seal milti hai aur 0 rakhe jaate hain. Ye check karta hai ki ginti khud 10^18 ho sakti hai aur `a = b` se double counting nahi hoti.

Edge cases, code se pehle:

- `l = r`: 1 number ki range.
- `l` khud `k`, `a` ya `b` ka multiple hai.
- `k > r`: koi multiple nahi.
- `a = 1` ya `b = 1`: kuch nahi rakha jaata.
- `a = b`, ya `a` `b` ko divide karta hai: lcm bas bada wala 1 hai.
- `a` aur `b` dono bade: lcm 10^18 se upar, ya 2^63 se bhi upar.

### Brute force

`l` se `r` tak har number par chalo aur use seedha test karo.

```
for each range l r:
    sealed = 0, kept = 0
    for x = l .. r:
        if x % k == 0: sealed += 1
        if x % a != 0 and x % b != 0: kept += 1
    print sealed, kept
```

Ye statement shabd-ba-shabd hai, to chhoti ranges par saaf taur par sahi hai. Hum ise apne stress test ke checker ki tarah use karte hain, zyaada se zyaada kuch darjan numbers wali ranges par. 10^18 numbers ki range par ye kabhi khatam nahi hota.

### Optimal

**Step 1: `x` tak `d` ke multiples.** `1..x` me `d` ke multiples `d, 2d, 3d, ..., md` hain, jahan `md ≤ x < (m + 1)d`. Wo `m` theek integer division (neeche round karke) me `x / d` hai. To wo `x / d` hain. `x = 0` ke liye ginti 0 hai, jo bhi sahi hai.

**Step 2: `l..r` me `d` ke multiples.** `r` tak ke multiples lo aur `l - 1` tak wale hatao:

```
between(l, r, d) = r / d - (l - 1) / d
```

Jo hum hatate hain wo theek `l` se **pehle** wale hain, to `l` khud ginti me rehta hai. Yahi `l - 1` hai jisse "inclusive" code me badalta hai. `3..9` par `d = 3` ke saath: `9 / 3 - 2 / 3 = 3 - 0 = 3`. Sahi.

**Step 3: rakhe gaye tickets.** Ticket phenka jaata hai agar wo `a` se ya `b` se divisible ho. Agar hum `a` ke multiples aur `b` ke multiples jodein, to dono se divisible har number do baar gina jaata hai. To hum use ek baar ghatate hain:

```
thrown = between(l, r, a) + between(l, r, b) - between(l, r, lcm(a, b))
kept   = (r - l + 1) - thrown
```

`lcm(a, b)` kyun? Ek number `a` aur `b` dono se theek tab divisible hai jab wo unke least common multiple se divisible ho. Yahi lcm ki definition hai: `a` aur `b` ke common multiples theek `lcm(a, b)` ke multiples hain. Aur `lcm(a, b) = a / gcd(a, b) · b`.

**Step 4: 64 bits me lcm.** Yahan 4th phrase ka jaal hai. `a` aur `b` 10^18 tak hon to lcm lagbhag 10^36 ho sakta hai. Signed 64-bit integer sirf lagbhag 9.2 · 10^18 tak rakhta hai. To hume lcm aankh band karke nahi nikaalna. Par jab wo bada ho to hume uski exact value nahi chahiye: agar `lcm > 10^18`, to `r ≤ 10^18` tak ka koi number uska multiple nahi, aur `between` 0 deta hai. To hum use cap karte hain:

```
g = gcd(a, b)
if a / g > LIMIT / b:  lcm = LIMIT + 1     # LIMIT = 10^18; the true lcm is bigger anyway
else:                  lcm = a / g * b     # fits, at most 10^18
```

Test sahi kyun hai? `x = a / g` likho. Agar `x > LIMIT / b` (integer division), to `x ≥ LIMIT / b + 1`, aur `x · b > LIMIT`. Agar `x ≤ LIMIT / b`, to `x · b ≤ LIMIT`, to product fit hota hai. Test khud sirf divide karta hai, to kabhi overflow nahi hota. Aur `LIMIT + 1` lagbhag 10^18 hai, 2^63 se bahut neeche. `lcm = LIMIT + 1` ke saath `between` `r / lcm - (l - 1) / lcm = 0 - 0 = 0` deta hai, jo sachchi ginti hai.

Sample 1 par: `g = 1`, `lcm = 6`. `3..9` ke liye: 2 ka `between` `4 - 1 = 3` hai (4, 6, 8), 3 ka `3 - 0 = 3`, 6 ka `1 - 0 = 1`. Phenke `3 + 3 - 1 = 5`, rakhe `7 - 5 = 2`: numbers 5 aur 7.

**Galat mod 1: `r / k - l / k`.** Ye symmetric aur saaf dikhta hai. **Lekin ye galat jawab deta hai!** Ye `l + 1..r` me multiples ginta hai, to jab bhi `l` multiple ho wo `l` kho deta hai. Sample 1 par range `3..9` 3 ki jagah `9 / 3 - 3 / 3 = 2` seal deti hai. Sample 3 par ye `10^18 - 1` seal deta hai, kyunki `l = 1` 1 ka multiple hai. Rakhe gaye ginti me yahi galti use doosri taraf khiskaati hai.

**Galat mod 2: bina cap ka lcm.** Ek dhyaan rakhne wala programmer pehle se `a * b / g` ki jagah `a / g * b` likhta hai, pehle divide karne ke liye. Isse 1 overflow bachta hai, par ye 1 nahi: lcm khud 2^63 se aage ho sakta hai. Java me `long` arithmetic bina kisi error ke wrap ho jaata hai. `a = 1000000007` aur `b = 999999999999999989` ke liye sachcha lcm lagbhag 10^27 hai, aur wrap hui value 69101161555513779 hai, 10^18 se neeche. Tab `10^18 / 69101161555513779 = 14` numbers dono se divisible lagte hain, aur sample 2 ki rakhe gaye ginti 14 zyaada aati hai: `999999999000000020`. C++ me signed overflow aur bura hai: wo undefined behaviour hai, to compiler kuch bhi kar sakta hai.

**Galat mod 3: `a * b / g`.** Ye version tab bhi overflow karta hai jab lcm chhota ho. `a = b = 10^18` ke saath lcm 10^18 hai, par `a * b` 10^36 hai. Hamesha pehle divide karo, phir multiply se pehle test karo.

**Galat mod 4: range par chalo.** Ye brute force hai, aur kisi bhi lambi range par time khatam ho jaata hai.

**Galat mod 5: "na ... na" ko galat padhna.** Agar tum "dono se nahi" gino, to tum `size - between(lcm)` nikaalte ho. 2 aur 3 ke saath `1..10` par ye 3 ki jagah `10 - 1 = 9` deta hai.

**Verdicts kya kehte.** Khoya hua start test 1, sample 1, par WA paata hai, kyunki uski range `3..9` multiple par shuru hoti hai. Bina cap wala lcm sample 1 pass karta hai aur sample 2 par WA paata hai. Chalne wala sample 1 pass karta hai aur sample 2 par TLE paata hai, jisme pehle se 10^18 numbers ki range hai. Har verdict statement ke 1 phrase ki taraf wapas ishaara karta hai.

> **Note:** Overflow crash nahi karta. C++ aur Java me bahut bada 64-bit product bas koi aur number ban jaata hai, aur program usi ke saath aage chalta hai. Ek hi bachaav hai: multiply karne se pehle check karo.

**C++ details.** Har value ke liye `long long` aur limit ke liye `1000000000000000000LL` use karo. `__gcd(a, b)` ya `<numeric>` se `std::gcd` (C++17) gcd deta hai. `ios::sync_with_stdio(false)` ke baad `cin` se padho.

**Java details.** `long` aur `Long.parseLong` use karo. Java ke `Math` me `long` ka built-in gcd nahi, to 4 lines ka Euclid loop likho. `Math.multiplyExact(x, b)` overflow par exception phenkta, jo pakadne ka ek aur tareeka hai, par division wala test zyaada seedha hai.

**Python aur JavaScript.** Python integers kabhi overflow nahi karte, to wahan `a * b // g` surakshit hai; hum cap sirf isliye rakhte hain ki 3 versions ek jaise padhe jaayein. JavaScript numbers 2^53 (lagbhag 9 · 10^15) ke baad precision kho dete hain, to har value `BigInt` honi chahiye: `10n ** 18n`, aur BigInts par `/` se integer division 0 ki taraf round karta hai, jo positive numbers ke liye neeche round karne jaisa hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya har value, aur har ginti, 64-bit hai?
- Kya `between` `l - 1` use karta hai, taaki `l` shaamil ho?
- Kya size `r - l + 1` hai?
- Kya lcm `a / g * b` tabhi nikalta hai jab test `a / g > LIMIT / b` ho chuka?
- Kya har range 1 line par 2 numbers print karti hai, pehle seal wale?

Hum 1 line ke `between` ko apne helper me rakhte hain. Tab rakhe gaye ginti theek inclusion aur exclusion formula jaisi padhi jaati hai, aur "inclusive" 4 jagah ki jagah 1 jagah sambhala jaata hai.

[[code-tabs]]

C++ code `q`, `k`, `a`, `b` padhta hai, capped lcm ek baar nikaalta hai, aur phir har range ka jawab `between` ki 4 calls se deta hai. Java code `long` aur apne `gcd` ke saath wahi hai. Python code ki shakal bhi wahi hai; Python ke bade integers ko cap ki zaroorat nahi hoti, par wo rakha gaya hai taaki dry run C++ aur Java jaisi values dikhaye.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain.

[[visual:range-count-dry-run]]

`k = 3`, `a = 2`, `b = 3`, to `g = 1` aur lcm 6 hai. Range `1..10`: `10 / 3 - 0 / 3 = 3` seal; phenke `5 + 3 - 1 = 7`, rakhe `10 - 7 = 3`. Range `3..9`: `9 / 3 - 2 / 3 = 3` seal; phenke `3 + 3 - 1 = 5`, rakhe `7 - 5 = 2`. Range `7..7`: `7 / 3 - 6 / 3 = 2 - 2 = 0` seal; phenke `0 + 0 - 0 = 0`, rakhe 1. Output `3 3`, `3 2`, `0 1` hai.

Pehle 3 samples chalao. Sample 1 khoya start pakadta hai, sample 2 wrap hua lcm, sample 3 10^18 ki ginti. Phir kuch edge cases haath se:

- `k = 5`, range `5..5`: `5 / 5 - 4 / 5 = 1`. Akela number multiple hai.
- `a = 3`, `b = 9`, range `1..30`: lcm 9 hai. Phenke `10 + 3 - 3 = 10`, rakhe 20. Lcm ke bina hum kuch nahi ghatate aur 17 paate.
- `k = 100`, range `1..50`: `50 / 100 - 0 = 0`.

Phir stress test: brute force hamare solution ke khilaaf, chhoti ranges wale bahut saare tests par. Hamara generator 10^18 ke paas wali ranges bhi banata hai jo phir bhi chhoti hain, taaki brute force bade values bhi check kar sake.

```
for i in $(seq 1 300); do
  echo "$i 12 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Aisa test banane ke liye jahan wrap hua lcm nuksaan kare, humne aise pairs `a`, `b` dhoondhe jinka lcm, 2^64 modulo lene par, ek chhote positive number par girta hai. Random bade pairs aisa kam hi karte hain: wrap hui value poori 64-bit range me faili hoti hai, aur lagbhag 20 me se 1 pair hi 10^18 ya usse neeche girta hai. Random pairs ka test bug ko nikal jaane de sakta hai, isliye humne bure cases jaan-boojhkar banaye.

Lambi ranges ke liye, jahan brute force madad nahi kar sakta, humne apne C++ jawab ek alag Python program se compare kiye jo bade integers ke saath bina cap ka lcm `a * b // g` use karta hai. Har test par wo match hue, un tests samet jo is tarah banaye gaye ki 64-bit lcm wrap ho.

**Time complexity:** gcd ke liye ek baar O(log(min(a, b))), phir har range par O(1): kul O(q + log).

**Space complexity:** output ke alawa O(1).

Dilchasp baatein:

- **"Inclusive" `l - 1` me rehta hai.** `r` tak gino, `l - 1` tak hatao. Yahi shakal prefix sums aur kisi bhi "`[l, r]` me kitne" sawaal par chalti hai.
- **Inclusion aur exclusion.** "`a` ya `b` se divisible" `A + B - both` hai, aur "both" ka matlab "lcm ka multiple".
- **Jo badi value sirf compare hoti hai use cap kar sakte hain.** 10^18 se aage hone par hume exact lcm kabhi nahi chahiye, sirf ye baat ki wo bahut bada hai.

Aam galtiyan:

- `r / k - l / k`: start kho deta hai.
- Range ka size `r - l`.
- `a * b / g`, ya bina test ke `a / g * b`: overflow.
- Kahin bhi `int`: 10^18 fit nahi hota.
- "Na ... na" ko "dono nahi" padhna.

Is chapter ke related problems: `big-product-modulo` (ek aur problem jahan product 64 bits se aage jaata hai) aur `impossible-gives-minus-one` (exact output rule padhna).

Interview follow-ups:

- **3 divisors `a`, `b`, `c`?** 7 terms ke saath inclusion aur exclusion: 3 akeli ginti jodo, 3 pairwise lcm ginti ghatao, triple lcm ginti jodo. Har lcm ko isi tarah cap karo.
- **`a` aur `b` me se theek 1 se divisible?** `A + B - 2 · both`: dono se divisible numbers `A` me aur `B` me gine gaye the, aur dono se jaane chahiye.
- **`l` se `j`-th rakha gaya number?** Rakhe gaye numbers `lcm(a, b)` period ke saath dohraate hain, to pehle poore periods gino, phir aakhri adhoora period dhoondho; ya hamari `O(1)` ginti ke saath `r` par binary search.

**Kisi bhi "`[l, r]` me kitne" sawaal ke liye `r` tak gino aur `l − 1` tak hatao, aur multiply karne se pehle har product ko limit ke saamne check karo.**
