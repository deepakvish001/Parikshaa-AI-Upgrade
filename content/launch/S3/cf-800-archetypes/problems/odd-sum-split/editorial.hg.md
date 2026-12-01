## Samasya

**Number cards ke `t` sets me se har ek ke liye batao ki kya saare cards 2 khaali nahi wale groups me baante ja sakte hain taaki har group ka sum odd ho. YES ya NO print karo; koi bhi letter case chalega.**

```
Input:
4
3
1 2 3
2
5 7
1
4
2
2 3

Output:
YES
YES
NO
NO
```

`1 2 3` ko `{1}` aur `{2, 3}` me baanta ja sakta hai: sums 1 aur 5 hain, dono odd. `5 7` se `{5}` aur `{7}` milte hain. `4` akela card hai, to 1 group khaali rahega. `2 3` ko baantne ke sirf 2 tareeke hain, aur dono se sums 2 aur 3 milte hain: unme se 1 even hai.

## Samasya samjho

Apne shabdon me: Meera ke paas integers likhe cards ka ek dher hai. Har card team A ya team B me jaana chahiye, koi card bahar nahi chhootta, aur koi team khaali nahi. Har team apne cards jodti hai. Dono totals odd hone chahiye. Hume sirf YES ya NO batana hai; split dikhana nahi hai.

Jo phrases maayne rakhte hain:

- **"har card theek 1 group me jaata hai".** Hum koi card phenk nahi sakte. To 2 group sums milkar hamesha saare cards ka total banate hain. Yahi 1 baat solution ka zyaadatar bojh uthayegi.
- **"2 khaali nahi wale groups".** Har group me kam se kam 1 card hai. `n = 1` wala set kabhi baanta nahi ja sakta, card par kuch bhi likha ho.
- **"integers negative ya 0 ho sakte hain".** Card par `-3` ho sakta hai. Kya `-3` odd hai? Haan: ye `2 · (-2) + 1` hai. Odd aur even 2 se divide karne par bache remainder ki baat hai, aur sign usse nahi badalta. Par, jaise hum dekhenge, C++ aur Java ka `%` operator is baat se tab tak sahmat nahi jab tak hum dhyaan na dein.
- **"`t` card sets" aur "`n` ka sum zyaada se zyaada 2 · 10^5 hai".** Saare sets milkar zyaada se zyaada 2 · 10^5 cards. Hum har card ko kuch baar dekh sakte hain, par saare splits try nahi kar sakte.

Ab budget. `n` cards wale set me har card ko team A ya team B dene ke `2^n` tareeke hain. `n = 40` par bhi lagbhag 10^12 tareeke hain, aur hamara `n` 2 · 10^5 tak ho sakta hai. To brute force sirf chhote cases jaanchne ka tool hai. Hume aisa rule chahiye jo har card ko ek baar dekhe.

Ye chapter aasaan Codeforces problems ko kuch families me baantta hai. Ye ek **parity** problem hai: statement odd aur even sums ki baat karta hai. Parity problem me sabse pehle 1 sawaal poochna hai.

> **Note:** Parity problem me pehla sawaal: har hisse ka odd ya even hona poore ke odd ya even hone ke baare me kya batata hai? Yahan hisse 2 groups hain, aur poora saare cards ka total hai.

Chalo parity ke 3 rules yaad karte hain jo hum hamesha use karte hain:

- even + even = even, jaise 4 + 6 = 10;
- odd + odd = even, jaise 3 + 5 = 8;
- even + odd = odd, jaise 4 + 3 = 7.

In rules se main baat nikalti hai: **bahut saare integers ka sum theek tab odd hai jab unme odd integers ki ginti odd ho.** Even numbers sum ki parity kabhi nahi badalte. Har odd number use palat deta hai. To 0 (even) se shuru karo aur har odd number par ek baar palto: `c` odd numbers ke baad sum tab odd hai jab `c` odd ho. Negative numbers bhi yahi rules maante hain, kyunki `-3` odd hai aur `-4` even, bilkul usi matlab me.

## Hal tak pahuncho

**Pehla sawaal:** dono group sums odd hone chahiye, aur wo milkar total banate hain. Isse total ke baare me kya pata chalta hai?

odd + odd = even. To total even hona chahiye. Ye baat hum bina koi split try kiye check kar sakte hain. Par kya ye kaafi hai? Abhi nahi pata. Hum chhote cases haath se karte hain.

**Example 1:** `1 2 3` → YES.

**Kyun ye example?** Ye pehla sample hai, aur ye achhe split ki shakal dikhata hai. Total 6 hai, jo even hai. Hum odd card `1` ko group A me akela rakhte hain: uska sum 1 hai, odd. Group B ko `2 3` milte hain, sum 5, ye bhi odd. Dekho humne kya kiya: humne search nahi kiya. Humne 1 odd card chuna aur use akela khada kar diya.

**Example 2:** `2 4` → NO.

**Kyun ye example?** Total 6 hai, even, bilkul Example 1 jaisa. Par sirf 2 splits hain, aur dono `{2}` aur `{4}` hain. Dono sums even hain. Asal me even cards ke kisi bhi group ka sum even hota hai, to yahan koi group kabhi odd nahi ho sakta. Total ka even hona kaafi **nahi** hai. Har group ke andar kam se kam 1 odd card chahiye.

**Example 3:** `7 7 7` → NO.

**Kyun ye example?** Yahan har card odd hai, to har group me odd card hai. Par total 21 hai, odd. 2 odd sums milkar even number banate, to total isko turant rok deta hai. 2 ya zyaada odd cards hona bhi kaafi **nahi** hai.

**Example 4:** `-3 -5 2` → YES.

**Kyun ye example?** Isme negative cards hain. `-3` aur `-5` dono odd hain. `-3` ko akela rakho: uska sum `-3` hai, odd. Baaki `-5 + 2 = -3` hai, ye bhi odd. Negative numbers logic nahi badalte. Wo sirf ye badalte hain ki code me "kya ye odd hai?" kaise test karein.

**Example 5:** `4` → NO, aur `9` → NO.

**Kyun ye example?** 1 card ke saath 1 group hamesha khaali rehta hai. Jo rule hum guess karne wale hain use yahan NO bolna chahiye, odd card `9` ke liye bhi.

Ab chhote cases ko 1 table me likhte hain. Set ke odd cards ki ginti ko `c` kaho.

| cards | `c` | total | jawab |
|---|---|---|---|
| `4` | 0 | even | NO |
| `9` | 1 | odd | NO |
| `2 4` | 0 | even | NO |
| `2 3` | 1 | odd | NO |
| `5 7` | 2 | even | YES |
| `1 2 3` | 2 | even | YES |
| `7 7 7` | 3 | odd | NO |
| `1 1 1 1 2 2` | 4 | even | YES |

**Guess:** jawab theek tab YES hai jab `c` even ho aur `c ≥ 2`. Table ki har row maanti hai. Par table proof nahi hai. Chapter ki chetaavni yahi hai: kuch examples par fit hone wala pattern phir bhi galat ho sakta hai. To code karne se pehle hum ise dono taraf se prove karte hain.

**Lalchaane wala galat mod.** Sirf 3 samples dekho. Har sample me jawab theek tab YES hai jab total even ho aur `n ≥ 2`. Ye bahut natural guess hai: "2 odd sums even total banate hain, to total check karo". Ye saare 3 samples pass karta hai. **Lekin ye galat jawab deta hai!** `2 4` par ye YES bolta hai, kyunki 6 even hai aur 2 cards hain. Sahi jawab NO hai, jaise Example 2 ne dikhaya. Samples me bas sirf even cards wala set nahi tha. Hidden tests me hai, aur guess ko WA milta hai. Guess ne 1 zaroori shart check ki aur doosri bhool gaya.

### Brute force

Har card ko group A ya group B dene ka har tareeka try karo. Wo 2 tareeke chhodo jahan 1 group khaali hai. Har tareeke ke liye dono groups jodo aur check karo ki dono sums odd hain.

```
for mask in 1 .. 2^n - 2:
    sa = sum of a[i] with bit i of mask set
    sb = sum of the other a[i]
    if sa is odd and sb is odd: answer YES
answer NO
```

Ye statement ko loop ki tarah likhna hai, to ye sahi hai. Iski keemat lagbhag `2^n · n` steps hai. `n = 16` par ye lagbhag ek million steps hai, jo theek hai. `n = 60` par ye universe ki umar se bhi zyaada lega. Hum ise stress test ke liye rakhte hain, zyaada se zyaada 8 cards wale sets par.

### Optimal

Hum guess prove karte hain: **jawab theek tab YES hai jab `c` even ho aur `c ≥ 2`.**

**Proof, part 1: agar achha split hai, to `c` even hai aur `c ≥ 2`.** Groups A aur B me koi bhi achha split lo.

- A ka sum odd hai. Main baat se, A me odd cards ki ginti odd hai, to kam se kam 1. B ke liye bhi yahi sach hai. Groups cards share nahi karte, to set me kam se kam 2 odd cards hain: `c ≥ 2`.
- Dono sums odd hain, to total odd + odd = even hai. Phir se main baat se, total theek tab even hai jab `c` even ho. To `c` even hai.

**Proof, part 2: agar `c` even hai aur `c ≥ 2`, to achha split hai.** Hum use banate hain. Koi bhi 1 odd card chuno aur use group A me akela rakho. Uska sum wahi card hai, jo odd hai. Group B ko baaki saare cards milte hain. Group B khaali nahi: kam se kam 1 aur odd card hai, kyunki `c ≥ 2`. Group B me theek `c - 1` odd cards hain, aur `c - 1` odd hai, kyunki `c` even hai. Main baat se, group B ka sum odd hai. Dono groups khaali nahi aur dono sums odd hain.

Dono directions sach hain, to rule bilkul sahi hai. Dhyaan do ki proof 2 galat guesses ko bhi samjhata hai. "Total even hai" part 1 ka doosra bullet hai, aur "kam se kam 2 odd cards" pehla bullet. Har galat guess ne 1 bullet rakha aur doosra chhod diya. Part 2 dikhata hai ki 2 bullets saath me kaafi hain.

Ye bhi dekho ki `n = 1` ka kya hua. Hume kabhi special case nahi chahiye tha. 1 card ke saath `c` 0 ya 1 hai, aur dono rule me fail hote hain. Prove kiye hue rule ko extra patches nahi chahiye.

```
answer(cards):
    c = number of cards x with x odd
    return YES if c is even and c >= 2, else NO
```

Ye cards par 1 pass hai: har set par `O(n)`, kul `O(sum of n)`.

**Code me "kya x odd hai?" test karna.** Ye doosra jaal hai, aur ye maths ka nahi, language ka hai. Python me `-3 % 2` `1` hai: Python ka `%` hamesha divisor ke sign wala remainder deta hai. C++, Java, C aur JavaScript me `-3 % 2` `-1` hai: remainder left side ka sign leta hai. To test `x % 2 == 1` C++ aur Java me `x = -3` ke liye false hai, aur negative odd card even gina jaata hai. `-3 -5 2` par aisa program 0 odd cards ginta hai aur NO print karta hai. Sahi jawab YES hai.

**Lekin ye bhi galat jawab deta hai!** Aur is baar logic sahi tha. Fix chhota hai: `x % 2 != 0` test karo. Number theek tab odd hai jab uska remainder 0 na ho, aur 0 ka koi sign nahi. Ek aur safe test `(x & 1) == 1` hai, jo aakhri bit dekhta hai; two's complement me negative numbers ki aakhri bit bhi theek tab 1 hoti hai jab number odd ho.

> **Note:** C++ aur Java me "x odd hai" ke liye `x % 2 != 0` likho, kabhi `x % 2 == 1` nahi. Doosra roop har negative odd number par chupchaap fail hota hai.

**C++ details.** Values `int` me fit hoti hain, kyunki `|a_i| ≤ 10^9`. Hum cards jodte hi nahi, to overflow hone wala koi sum nahi. Ye parity rule ka chhota bonus hai: jo galat solution saare cards jodta hai use apne sum ke liye `long long` chahiye, kyunki 10^9 size ke 2 · 10^5 cards milkar 2 · 10^14 banate hain. `ios::sync_with_stdio(false)` ke baad `cin` se padho, aur output 1 string me banao.

**Java details.** Fast reader se padho. `StreamTokenizer` numbers ko `double` ki tarah padhta hai; 10^9 tak ki values `double` me exact hain, to yahan chalta hai, par haath se likha byte reader jo `-` sign samjhe, values badhne par zyaada safe hai. Jawab `StringBuilder` me jama karo aur ek baar print karo.

## Code likho

Type karne se pehle statement se checklist:

- Kya hum odd cards aise test se ginte hain jo negative numbers par bhi chale?
- Kya hum YES sirf tab bolte hain jab ginti even **aur** kam se kam 2 ho?
- Kya har jawab theek `YES` ya `NO` hai, har line me 1?
- Kya har card set ke liye ginti reset hoti hai?

Hum `YES` aur `NO` upper case me print karte hain, jaise statement dikhata hai. Checker `yes` bhi maan leta, par statement me jo dikha wahi print karna local testing ko aasaan rakhta hai.

[[code-tabs]]

C++, Java, C aur JavaScript versions `x % 2 != 0` test karte hain. Python version koi bhi roop use kar sakta tha, kyunki Python ka `%` yahan kabhi `-1` nahi deta, par hum `!= 0` hi likhte hain, taaki 5 versions ek jaise padhe jaayein. Koi bhi version cards ko jodta nahi.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: `1 2 3`, `5 7`, `4` aur `2 3`.

[[visual:odd-split-dry-run]]

`1 2 3` ke liye ginti 2 hai: even aur kam se kam 2, to YES. `5 7` ke liye ginti phir 2 hai: YES. `4` ke liye ginti 0 hai, jo even hai par 2 se kam: NO. `2 3` ke liye ginti 1 hai, jo odd hai: NO. 4 jawab expected output se milte hain.

Pehle 3 samples chalao. Saare 3 "total even hai" wale guess ke liye bhi pass hote hain, aur isi wajah se samples kaafi nahi. To hum kuch cases haath se bhi check karte hain, har galat idea todne ke liye chune hue:

- `2 4`: sirf even cards. Ginti 0 hai, to NO. Ye "total even hai" guess todta hai.
- `7 7 7`: 3 odd cards. Ginti odd hai, to NO. Ye "kam se kam 2 odd cards" todta hai.
- `-3 -5 2`: ginti 2 hai, to YES. Ye C++ aur Java me `x % 2 == 1` todta hai.
- `9`: 1 card. NO.

Phir stress test: bahut saare chhote random sets par brute force vs hamara solution, values -6 se 6 tak, taaki negative numbers, zeros, odd aur even cards sab baar baar aayein.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Jab humne ise chalaya, saare 300 rounds match hue. Jab humne yahi loop `./ref` ki jagah "total even hai" wale program ke saath chalaya, wo round 2 me ruk gaya, set `0 4 0` par. Brute force slow hai, par uski koi raay nahi: wo pattern par bharosa nahi karta, har split check karta hai.

Time ke liye sabse bada input maayne rakhta hai: 2 · 10^5 cards. C++ solution unhe lagbhag 0.01 seconds me padhta hai, aur Python solution 0.1 seconds se kam me. Input padhna hi poori keemat hai.

> **Note:** Jo guess har sample par fit ho wo sirf guess hai. Submit karne se pehle use sabse chhote case se todne ki koshish karo jo tumhe soojhe, jaise 2 even cards. Agar na tod sako, to prove karo.

**Time complexity:** har card set par O(n), saare sets par O(sum of `n`).

**Space complexity:** input ke alawa O(1), kyunki hum sirf ek counter rakhte hain.

Dilchasp baatein:

- **Sum ki parity = odd terms ki ginti ki parity.** Hume values kabhi nahi chahiye thi, sirf ye ki har ek odd hai ya nahi. Isi liye solution me overflow ka koi khatra nahi.
- **Yahan zaroori shartein jode me aati hain.** "Total even" aur "kam se kam 2 odd cards" dono chahiye, aur akeli koi bhi kaafi nahi. Har mashhoor galat guess unme se theek 1 rakhta hai.
- **Construction "kaafi" prove karta hai.** Ye dikhane ke liye ki shartein kaafi hain, humne general behas nahi ki; humne split banaya: 1 odd card akela, baaki sab saath.

Aam galtiyan:

- Sirf ye check karna ki total even hai.
- Sirf ye check karna ki 2 ya zyaada odd cards hain.
- C++ ya Java me negative numbers ke saath `x % 2 == 1` test karna.
- Saare cards `int` me jodna (sirf jodne wale solutions ki dikkat; hamara nahi jodta).

Is chapter ke related problems: `parity-swap-sort` (parity invariant jo tay karta hai ki array sort ho sakta hai ya nahi) aur `equal-after-doubling` (powers of 2 aur wo cheez jo doubling move kabhi nahi badal sakta).

Interview follow-ups:

- **Agar `k` groups chahiye, har ek ka sum odd?** Har group ko odd ginti ke odd cards chahiye, to `c ≥ k`, aur total ki parity `c ≡ k (mod 2)` deti hai. Saath me `n ≥ k`. Ye kaafi hain: `k - 1` odd cards akele rakho, aur baaki, `c - k + 1` odd cards ke saath (odd ginti), aakhri group banata hai.
- **Agar dono sums even hone chahiye?** Tab total even hona chahiye, to `c` even hai. Agar koi even card hai, use akela rakho, aur baaki me `c` odd cards hain, even ginti. Agar saare cards odd hain, unme se 2 ko saath rakho; baaki khaali nahi hona chahiye, to `n ≥ 4`. To saare odd wale sets me `n = 2` NO hai.
- **Agar groups print karne hon?** Group A ke roop me 1 odd card ka index print karo, aur baaki har index group B ke roop me. Tab checker ko koi bhi valid split verify karna padega.

**Poocho ki parity poore ke baare me kya kehti hai, guess ko dono taraf se prove karo, aur odd hona `x % 2 != 0` se test karo: samples par fit hone wala pattern abhi proof nahi hai.**
