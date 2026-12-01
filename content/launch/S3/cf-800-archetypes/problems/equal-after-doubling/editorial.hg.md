## Samasya

**`t` test cases me se har ek me, ek move tumhari pasand ka 1 number double karta hai. Moves ki sabse chhoti ginti print karo jo saare `n` numbers barabar kar de, ya -1 agar aisa kabhi na ho sake.**

```
Input:
3
3
3 6 3
2
5 7
1
8

Output:
2
-1
0
```

`3 6 3` me har `3` ko ek baar double karo: `6 6 6`, 2 moves. `5 7` me doubling 5 se `10, 20, 40, ...` deti hai aur 7 se `14, 28, 56, ...`, aur ye lists kabhi nahi milti. `8` akela number hai, jo 0 moves ke saath pehle se "sab barabar" hai.

## Samasya samjho

Apne shabdon me: hamare paas `n` positive numbers hain. Ek move 1 number chunta hai aur use 2 se guna karta hai. Hum jitne chahein utne moves kar sakte hain, kisi bhi numbers par, kisi bhi order me. Hume saare numbers barabar chahiye, jitne kam moves me ho sake. Agar koi bhi ginti ke moves kaam na karein, hum `-1` print karte hain.

Jo phrases maayne rakhte hain:

- **"1 dish double hoti hai".** Ek move theek 2 se guna karta hai. Kuch bhi kabhi chhota nahi hota, aur hum kabhi 3 se guna nahi karte ya kuch nahi jodte.
- **"moves ki sabse chhoti ginti".** "Mumkin hai" kehna kaafi nahi. Hume ginti bhi chahiye, aur sabse sasti ginti, koi bhi chalne wala plan nahi.
- **"ya -1".** Kuch test cases namumkin hain. Hamara jawab ye `-1` se kehna chahiye, moves ki kisi badi ginti se nahi.
- **"`n = 1`" allowed hai.** 1 number pehle se apne barabar hai: 0 moves.
- **"`a_i ≥ 1`".** Har number positive hai. Ye maayne rakhta hai: `0` double hokar `0` hi rehta hai, aur `0` ka koi odd part hi nahi, to neeche wale poore idea ko special case chahiye hota. Constraints hume usse bachaate hain.
- **"`n` ka sum zyaada se zyaada 5 · 10^4 hai" aur "`a_i ≤ 10^9`".** Har number 10^9 paar karne se pehle sirf lagbhag 30 baar double ho sakta hai, to jawab zyaada se zyaada lagbhag 5 · 10^4 · 30 = 1.5 · 10^6 hai. Ye 32-bit `int` me fit hota hai, par hum phir bhi 64-bit counter use karte hain, kyunki uski koi keemat nahi.

Budget: "har target value try karo" wale plan me bahut targets hain agar hum saare integers sochein. Hume jaanna hai ki kaunse targets mumkin bhi hain, aur unme se kaunsa 1 sabse sasta hai.

Ye chapter aasaan problems ko families me baantta hai. Ye 1 **parity aur powers of 2** problem hai. Move 2 se guna karta hai, to factor 2 wo hai jo badalta hai, aur baaki wo jo rehta hai.

> **Note:** Jab move 2 se guna kare, pehla sawaal: har number ko ek odd part aur ek power of 2 me todo. Move kaunsa hissa badal sakta hai, aur kaunsa hissa kabhi nahi chhoo sakta?

## Hal tak pahuncho

**Pehla sawaal:** doubling kya kabhi nahi badalti?

Har positive integer ko theek 1 tareeke se `x · 2^e` likha ja sakta hai, jahan `x` odd hai aur `e ≥ 0`. Ye hume number even rehne tak 2 se divide karke milta hai. Jaise `12 = 3 · 2^2`, `40 = 5 · 2^3`, `7 = 7 · 2^0`, `8 = 1 · 2^3`. Chalo `x` ko **odd part** kehte hain aur `e` ko **power**.

`x · 2^e` ko double karne se `x · 2^(e+1)` milta hai. Odd part `x` hi rehta hai. Sirf power 1 se badhti hai. To har number ka odd part hamesha ke liye fixed hai. Yahi hamara invariant hai. Hum ise chhote cases par test karte hain.

**Example 1:** `3 6 3` → 2.

**Kyun ye example?** Ye pehla sample hai. Odd parts 3, 3, 3 hain: sab barabar. Powers 0, 1, 0 hain. Har `3` ko ek baar double karne se uski power 1 ho jaati hai, aur saare numbers `6` ban jaate hain. 2 moves. Kya 1 move kaafi ho sakta tha? 1 move ke saath 2 threes me se kam se kam 1 abhi bhi 3 hai, aur `6` chhota nahi ho sakta. To nahi.

**Example 2:** `5 7` → -1.

**Kyun ye example?** Odd parts 5 aur 7 hain. Doubling unhe kabhi nahi badalti. Agar 2 numbers kabhi barabar hote, to unka odd part same hota, kyunki odd part aur power me todna unique hai. To wo kabhi barabar nahi: `-1`. Hume koi doubling try nahi karni padi; invariant ne jawab de diya.

**Example 3:** `3 12` → 2.

**Kyun ye example?** Yahan chhota number bade ka aadha nahi hai. `3 = 3 · 2^0` aur `12 = 3 · 2^2`. Odd parts milte hain. `3` ko power 0 se power 2 tak chadhna hai: `3 → 6 → 12`, 2 moves. "Har chhote number ko 1 move chahiye" jaisa jaldi ka guess 1 bolta hai, jo galat hai. Ek number ke moves **powers ka fark** hain, 1 nahi.

**Example 4:** `3 9` → -1.

**Kyun ye example?** `3` `9` ko divide karta hai, to ye kehne ka lalach hai ki "3 badhkar 9 ban sakta hai". Par 3 ko double karne se `6, 12, 24, ...` milte hain: hum 9 ke upar se kood jaate hain. Odd parts 3 aur 9 hain, alag. Divisibility sahi test nahi; barabar odd parts sahi test hai.

**Example 5:** `1 2 4` → 3.

**Kyun ye example?** Powers 0, 1, 2 hain, aur sabse badi 2 hai. `1` ko 2 moves chahiye, `2` ko 1 move, `4` ko 0. Kul 3. "Sabse badi power minus sabse chhoti power" jaisa guess 2 deta hai, jo bhool jaata hai ki beech wale number ko bhi chalna hai.

Chalo 5 examples ko 1 table me rakhte hain, har number ko uske odd part aur power me todkar.

| numbers | todna | odd parts barabar? | jawab |
|---|---|---|---|
| `3 6 3` | `3·2^0, 3·2^1, 3·2^0` | haan | 2 |
| `5 7` | `5·2^0, 7·2^0` | nahi | -1 |
| `3 12` | `3·2^0, 3·2^2` | haan | 2 |
| `3 9` | `3·2^0, 9·2^0` | nahi | -1 |
| `1 2 4` | `1·2^0, 1·2^1, 1·2^2` | haan | 3 |

Number ko haath se kaise todein? `40` lo. Ye even hai, to divide karo: `20`, power 1. Phir even: `10`, power 2. Phir: `5`, power 3. `5` odd hai, to ruko: `40 = 5 · 2^3`. Code bilkul yahi karta hai.

**Guess:** har number ko `x_i · 2^(e_i)` likho. Agar odd parts `x_i` sab barabar nahi, jawab `-1` hai. Warna `E` ko sabse badi power maano. Jawab saare numbers par `E - e_i` ka sum hai.

Code karne se pehle hum ise prove karte hain. Chapter ki chetaavni yahan seedhe laagu hoti hai: 3 samples kam se kam 2 alag galat formulas par fit hote hain.

**Lalchaane wala galat mod.** Samples dekho. Asli jawab wale har sample me, har chhota number sabse bade ka theek aadha hai, to jawab "sabse bade se chhote numbers ki ginti" ke barabar hai. Ye natural guess hai: "top se neeche har number ko 1 doubling chahiye". Ye saare 3 samples pass karta hai. **Lekin ye galat jawab deta hai!** `3 12` par ye 1 print karta hai. Sahi jawab 2 hai, kyunki 3 ko do baar double hona hai. Samples me sirf 1 power ke gaps the, to pattern "har ek ko 1 move" sach laga. Hidden tests me `536870912 = 2^29` ke saath `1` jaise numbers hain, jahan 1 number ko 29 moves chahiye.

### Brute force

Har common final value pehle number se pahunchne layak honi chahiye, to wo kisi `k ≥ 0` ke liye `a_1 · 2^k` hai. `k` ko 0 se 64 tak try karo. Har aise target ke liye jo sabse bade number jitna ho, har number ko target se neeche rehne tak step by step double karo, moves gino, aur check karo ki har number theek target par utarta hai. Sabse sasta rakho.

```
best = -1
for k in 0 .. 64:
    target = a[0] * 2^k
    if target < max(a): continue
    moves = 0; ok = true
    for v in a:
        while v < target: v = v * 2; moves += 1
        if v != target: ok = false
    if ok and (best == -1 or moves < best): best = moves
answer best
```

Ye moves ek ek karke simulate karta hai, to iske jawab par bharosa karna aasaan hai. Python me numbers bina overflow ke 2^64 se aage badh sakte hain. Hum ise stress test me use karte hain.

### Optimal

Hum 2 cheezein prove karte hain: jawab kab `-1` hai, aur warna sabse chhoti ginti kya hai.

**Proof, part 1: alag odd parts matlab `-1`.** Har move jis number ko double karta hai uska odd part rakhta hai. To koi bhi moves ke baad number `i` ka odd part abhi bhi `x_i` hai. Agar saare numbers kisi value `T` ke barabar ho jaayein, to `T` ka ek hi odd part hai, aur `T = x · 2^e` todna unique hai. To har `x_i` `T` ke odd part ke barabar hai, aur saare odd parts barabar hain. Ulta karke: agar 2 odd parts alag hain, moves ka koi kram kaam nahi karta.

**Proof, part 2: barabar odd parts `x` ke saath jawab `E - e_i` ka sum hai.** Har common final value `T` ka odd part `x` hai, to kisi `F` ke liye `T = x · 2^F`. Number `i` `T` tak sirf theek `F - e_i` baar double hokar pahunchta hai, jiske liye `F ≥ e_i` chahiye. To `F ≥ E`, sabse badi power, aur moves ki kul ginti `F - e_i` ka sum hai. `F` me har extra 1 par ye sum `n` se badhta hai. To sabse chhota total `F = E` par hai, jahan `T` khud sabse bada number hai. Sabse badi power wala number kabhi nahi chalta, aur har doosra number us tak chadhta hai.

Chalo part 2 ko `1 2 4` par check karte hain, jahan `E = 2`. `F = 2` ke saath moves 2 + 1 + 0 = 3 hain. `F = 3` ke saath common value 8 hai, aur moves 3 + 2 + 1 = 6 hain, jo 3 zyaada hai, 3 numbers me se har ek ke liye 1. `F` me har ek step upar `n` moves jodta hai, bilkul jaise proof kehta hai.

Dono parts saath me bilkul hamara guess dete hain. Dhyaan do ki proof ye bhi batata hai ki sabse bada number target **kyun** hai: numbers sirf badhte hain, to koi bhi sabse bade number se neeche nahi mil sakta, aur usse upar jaana har number ko zyaada mehnga padta hai.

```
for each v in a:
    e = 0
    while v is even: v = v / 2; e += 1
    store (odd part v, power e)
if the odd parts are not all equal: answer -1
E = the largest power
answer = sum of (E - e) over all numbers
```

Har number zyaada se zyaada 29 baar 2 se divide hota hai, kyunki `2^30 > 10^9`. To kaam har test case par `O(n · 30)` hai, jo chhote constant ke saath `O(n)` hai.

**Galat mod 2: odd parts ki jagah divisibility.** Jo program check karta hai "har number sabse bade ko divide karta hai" aur phir fit hone tak double karta hai, wo har sample pass karta hai. `3 9` par wo tay karta hai "3 9 ko divide karta hai, theek", 3 ko 6 tak double karta hai, dekhta hai ki 12 9 ko paar kar jaayega, rukta hai, aur 1 print karta hai. **Lekin ye bhi galat jawab deta hai!** 3 kabhi 9 nahi bana; sahi jawab `-1` hai. Program ko check karna chahiye tha ki wo sach me target par utra. Barabar odd parts saaf test hai, aur use utarne ka check nahi chahiye.

**Galat mod 3: powers ka phailaav.** Ek aur program "sabse badi power minus sabse chhoti power" ginta hai. Sample 1 ke `3 6 3` par wo 1 print karta hai, par 2 numbers ko 1 move har ek chahiye: 2. Top se neeche har number apni chadhaai ki keemat khud deta hai, to hume saare gaps jodne hain.

> **Note:** Jo sample tumhare formula par fit ho wo tumhara formula test nahi karta. Submit karne se pehle aisa case banao jahan formula ke hisse door door hon, jaise `3 12` (2 powers ka gap) ya `1 2 4` (3 alag powers).

**Kya overflow ka khatra hai?** Reference solution me nahi: hum sirf divide karte hain. Par jo solution doublings ko 32-bit `int` me simulate kare use dhyaan rakhna hoga. Agar wo kisi number ko "sabse bade tak pahunchne tak" double kare, to jo number sabse bade par kabhi nahi utarta wo 2^31 ke paar kood kar negative value me palat sakta hai. C++ me ye undefined behaviour hai, aur Java me chupchaap palat jaata hai. Odd part tak neeche divide karna is sawaal ko poori tarah hata deta hai.

**C++ details.** `ios::sync_with_stdio(false)` ke baad `cin` se padho. Numbers ke liye `int` use karo; wo fit hote hain (zyaada se zyaada 10^9). Total `long long` me rakho; yahan wo `int` me fit hota hai, par aadat muft hai. Power nikaalne ka ek saaf tareeka `__builtin_ctz(x)` hai, trailing zero bits ki ginti; tab odd part `x >> e` hai. `x % 2 == 0` wala loop 30 steps ke liye utna hi fast hai.

**Java details.** Fast reader se padho. `Integer.numberOfTrailingZeros(x)` power deta hai, aur `x >> e` odd part. Total `long` me rakho. Output `StringBuilder` me banao.

## Code likho

Type karne se pehle statement se checklist:

- Kya hum har number ko uske odd part aur power of 2 me todte hain?
- Kya hum 2 odd parts alag hote hi `-1` print karte hain, ginti nahi?
- Kya target sabse badi power hai, aur kya hum **har** number ke liye `E - e_i` jodte hain?
- Kya `n = 1` 0 print karta hai?
- Kya hum test cases ke beech sab kuch reset karte hain?

[[code-tabs]]

Saare 5 versions ek chhote loop se factors of 2 hataate hain. Python version jode `(odd part, power)` ek list me rakhta hai, jisse dry run follow karna aasaan hai. C++, Java, C aur JavaScript versions 2 arrays rakhte hain aur end me gaps jodte hain.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: `3 6 3`, `5 7` aur `8`.

[[visual:doubling-dry-run]]

`3 6 3` me numbers `3 · 2^0`, `3 · 2^1` aur `3 · 2^0` me toot-te hain. Odd parts sab 3 hain, sabse badi power 1 hai, aur gaps 1, 0 aur 1 hain: jawab 2. `5 7` me odd parts 5 aur 7 alag hain: `-1`. `8 = 1 · 2^3` me 1 number hai, gap 0 hai: jawab 0.

Pehle 3 samples chalao. Wo "har chhote number ko 1 move" wale guess aur divisibility wale guess ke liye bhi pass hote hain, to hum aise haath ke tests jodte hain jo dono ko todein:

- `3 12` → 2. "Har ek ko 1 move" todta hai.
- `3 9` → -1. Divisibility todta hai.
- `1 2 4` → 3. "Sabse badi power minus sabse chhoti power" todta hai.
- `1 536870912` → 29. Sabse lambi mumkin chadhaai, `2^29`.
- `1000000000 999999999` → -1. Sabse bade numbers, odd parts `1953125` aur `999999999`.

Phir stress test: bahut saare chhote test cases par brute force vs hamara solution. Hamara generator har number ko ek chhoti list ke odd part guna `2^0` se `2^5` tak ki power of 2 se banata hai, taaki dono jawab, `-1` aur asli ginti, baar baar aayein.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamare liye saare 300 rounds match hue. Yahi loop "har chhote number ko 1 move" wale program ke saath round 1 me fail hota hai. Random generator shaayad hi kabhi milte odd parts deta, to wo lagbhag sirf `-1` side test karta; chune hue odd parts se numbers banana hi stress test ko kaam ka banata hai.

Time ke liye sabse bada input maayne rakhta hai: 5 · 10^4 numbers. Har ek zyaada se zyaada 29 baar 2 se divide hota hai. C++ solution ko lagbhag 0.01 seconds lagte hain, Python solution ko lagbhag 0.1 seconds.

> **Note:** 2 se guna karne wale moves me odd part invariant hai aur power of 2 akeli cheez hai jo chalti hai. Pehle 2s hatao; aise zyaadatar problems ginti ban jaate hain.

**Time complexity:** har test case par O(n · log(max a)), har number par lagbhag 30 steps.

**Space complexity:** odd parts aur powers ke liye O(n); chalte chalte compare karke O(1) extra bhi mumkin hai.

Dilchasp baatein:

- **Odd part fixed hai.** Doubling sirf power of 2 badhaati hai. Barabar numbers ke odd parts barabar hote hain, to alag odd parts matlab turant `-1`.
- **Sabse bada number target hai.** Numbers sirf badhte hain, to koi sabse bade se neeche nahi milta, aur usse upar har power `n` moves zyaada leti hai.
- **Har gap gino.** Jawab saare numbers par sum hai, ek akela fark nahi.

Aam galtiyan:

- Sabse bade se chhote har number ke liye 1 move ginna.
- "Barabar odd parts" ki jagah "sabse bade ko divide karta hai" test karna.
- "Sabse badi power minus sabse chhoti power" use karna.
- 32-bit `int` me aise target ki taraf double karna jo kabhi nahi lagta, jo overflow karta hai.

Is chapter ke related problems: `odd-sum-split` (odd numbers gin kar sum ki parity tay hoti hai) aur `parity-swap-sort` (ek aur invariant: jo move kabhi nahi badal sakta wahi jawab tay karta hai).

Interview follow-ups:

- **Agar move ek even number ko aadha bhi kar sake?** Tab power neeche bhi ja sakti hai, aur sirf odd parts maayne rakhte hain: barabar odd parts ke saath, aisi target power `F` chuno jo `|F - e_i|` ka sum sabse chhota kare. Wo powers ka median hai.
- **Agar move number ko teen guna kare?** Wahi idea, 2 ki jagah 3: har number ko `y · 3^e` likho jahan `y` 3 se divide nahi hota. Barabar `y` values chahiye, aur jawab sabse badi power of 3 tak ke gaps ka sum hai.
- **Agar common final value bhi print karni ho?** Jab jawab `-1` na ho, wo khud sabse bada number hai, `x · 2^E`. Koi naya kaam nahi chahiye: proof pehle hi dikha chuka hai ki target sabse bada number hai.

**Factors of 2 hatao: doubling odd part kabhi nahi badalti, to barabar odd parts YES ya -1 tay karte hain, aur jawab sabse badi power tak ke gaps ka sum hai.**
