## Samasya

**Arjun ke paas `n` imli ke beejon ka dher hai. Ek move me, agar dher even hai to wo uska aadha de deta hai, aur agar odd hai to wo 1 beej kha leta hai. Har shuruaati dher `n` ke liye print karo ki theek 1 beej bachne tak kitne moves lagte hain.**

```
Input:
3
1
13
100

Output:
0
5
8
```

1 ka dher pehle se khatam hai, isliye use 0 moves chahiye. 13 ka dher jaata hai 13 → 12 → 6 → 3 → 2 → 1. Ye 5 moves hain. 100 ka dher jaata hai 100 → 50 → 25 → 24 → 12 → 6 → 3 → 2 → 1. Ye 8 moves hain.

Niyam code karna aasaan hai. Is samasya ka asli sawaal complexity ka sawaal hai: `n` 10^18 tak ho sakta hai. Kya ek seedha loop time me khatam hoga? Hum andaaza nahi lagayenge. Hum ise prove karenge.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Loop likhne se pehle poochho "worst case me ye loop kitni baar chal sakta hai?" Agar loop `n` ki har ek unit par ek baar chalta hai, to bada `n` matlab TLE. Agar wo `n` ke har digit par ek baar chalta hai, to bahut bada `n` bhi sasta hai.

Statement ko tod kar dekho:

- **Even dher: aadha karo.** 12 ban jaata hai 6. Aadhe beej kauvon ko jaate hain.
- **Odd dher: 1 ghatao.** 13 ban jaata hai 12. Arjun theek 1 beej khata hai.
- **Theek 1 par ruko.** Jo move dher ko 1 banata hai wahi aakhri move hai. "1 se" koi move nahi hota.
- **Moves gino.** Khaye gaye beej nahi, diye gaye beej nahi. Har move 1 gina jaata hai, bada ho ya chhota.

Hal pata nahi, par dhaancha pata hai:

```
moves(n) -> how many times the rule runs before n becomes 1
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **10^18 tak.** Ye sabse bade 32-bit `int` (2147483647) se bahut upar hai. Iske liye C++ me `long long` aur Java me `long` chahiye. JavaScript me ye 2^53 se upar hai, isliye `BigInt` chahiye.
- Kitne sawaal? **10^4 tak.** Har sawaal sasta hona chahiye. Agar ek sawaal 10^6 steps le, to saare sawaal 10^10 steps lenge, aur wo TLE hai.
- Kya `n` 0 ho sakta hai? **Nahi.** Ye kam se kam 1 hai. Achha hai: loop kabhi 0 se nahi milta.
- Agar shuru me `n` 1 ho to? **Jawab 0 hai.** Koi move nahi hota.

### Dar

Odd wala niyam dekho: "1 ghatao". Agar loop hamesha sirf 1 ghatata, to 10^18 ke dher ko lagbhag 10^18 moves chahiye. Lagbhag 10^8 saadhe steps prati second ke hisaab se ye 300 saal se zyada hai. To simulation par bharosa karne se pehle hume jaanna hoga ki halvings kaafi jaldi-jaldi aati hain. Poori samasya yahi hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 13` → 5 moves: 13 → 12 → 6 → 3 → 2 → 1.

**Kyun ye example?** Isme dono niyam aate hain. Pattern dekho: jab bhi dher odd hota hai (13, phir 3), agla dher even hota hai (12, phir 2), isliye agla move halving hota hai.

**Example 2:** `n = 16` → 4 moves: 16 → 8 → 4 → 2 → 1.

**Kyun ye example?** Power of two sirf aadha hota rehta hai. Apne size ke liye ye sabse tez kism ka dher hai. 2^k ko theek k moves chahiye.

**Example 3:** `n = 15` → 6 moves: 15 → 14 → 7 → 6 → 3 → 2 → 1.

**Kyun ye example?** 15, 16 se bas neeche hai, par ise 4 ki jagah 6 moves chahiye. Yahan dono niyam baari-baari aate hain: odd, even, odd, even. Apne size ke liye ye sabse dheema kism ka dher hai.

**Example 4:** `n = 1` → 0 moves.

**Kyun ye example?** Loop bilkul nahi chalna chahiye. Jo loop ek move zyada ginta hai wo sabse pehle yahin fail hota hai.

**Example 5:** `n = 2147483648` → 31 moves.

**Kyun ye example?** Ye 2^31 hai, sabse bade 32-bit `int` se theek 1 zyada. Jo program `n` ko `int` me padhta hai wo isi par toot jaata hai, bhale hi jawab ek chhota sa number hai.

### Brute force

Niyam ko shabd dar shabd follow karo:

```
steps = 0
while n > 1:
    steps += 1
    if n is even: n = n / 2
    else:         n = n - 1
print steps
```

Ye saaf taur par sahi hai. Shak sirf speed par hai. Pehle is loop ke do aise badlaav dekhte hain jo dono bekhatar lagte hain.

**Galat mod 1: "Odd number 1 jodkar bhi even ban sakta hai."** Ye same lagta hai: 13 + 1 = 14 bhi even hai, aur 14 aadha hokar 7 banta hai.

**Lekin ye galat jawab deta hai!** `n = 3` lo. Asli niyam deta hai 3 → 2 → 1, yaani 2 moves. "1 jodo" wala niyam deta hai 3 → 4 → 2 → 1, yaani 3 moves. Statement kehta hai Arjun beej khata hai; wo kabhi beej jodta nahi. Niyam me chhota sa badlaav jawab badal deta hai, isliye wahi code karo jo likha hai.

**Galat mod 2: loop ki condition.** Kuch log aadat se `while (n > 0)` likhte hain. Tab loop 1 se 0 tak bhi ek move karta hai, kyunki 1 odd hai aur 1 − 1 = 0. Har jawab 1 zyada aata hai. `n = 1` par ye 0 ki jagah 1 print karta hai. Khel 1 par khatam hota hai, isliye condition `n > 1` hai.

Ab speed. Hume moves ki ginti par ek bound chahiye.

**Fact 1: odd move ke baad dher even hota hai.** Agar `n` odd hai aur `n > 1`, to `n − 1` even hai, aur `n − 1 ≥ 2`. To loop wahan nahi rukta, aur agla move halving hai. Do odd moves kabhi ek ke baad ek nahi aa sakte.

**Fact 2: halvings kam hoti hain.** Har halving dher ko aadha kar deti hai. `n < 2^60` se shuru karo. 1 halving ke baad dher 2^59 se neeche hai. 59 halvings ke baad ye 2^1 = 2 se neeche hai, yaani zyada se zyada 1. Single steps dher ko kabhi bada nahi karte. To kisi bhi `n < 2^60` ke liye zyada se zyada 59 halvings hain.

Kya `10^18`, `2^60` se neeche hai? Haan. 2^10 = 1024, 10^3 se thoda zyada hai, isliye 2^60 = (2^10)^6, (10^3)^6 = 10^18 se thoda zyada hai. Asal me 2^60 = 1152921504606846976, aur log2(10^18) lagbhag 59.8 hai.

**Dono facts ko jodo.** Fact 1 se, har single step ke baad uski apni halving aati hai. To single steps ki ginti halvings ki ginti se zyada nahi ho sakti. Fact 2 se, zyada se zyada 59 halvings hain. To total zyada se zyada 59 + 59 = 118 moves hai.

> **Note:** Number ko chhota karne wale loops ke liye ye sabse kaam ka proof pattern hai. Agar ek "bada" step (yahan halving) har 2 moves me kam se kam ek baar aata hai, to loop bade steps ki ginti ke zyada se zyada 2 guna baar chalta hai. Halving bada step hai: ye sirf lagbhag log2(n) baar ho sakti hai.

To brute force bilkul dheema nahi hai. Har sawaal me ye zyada se zyada lagbhag 120 moves leta hai. 10^4 sawaalon ke saath kul lagbhag 1.2 million moves. Python bhi ye ek second se kaafi kam me kar leta hai.

Chalo apne dar se tulna karte hain:

| loop ka shape | n = 10^18 ke liye moves |
|---|---|
| har move me 1 ghatao | 10^18 |
| har move me aadha karo | 59 ya 60 |
| kam se kam har 2nd move me aadha (hamara loop) | zyada se zyada 118 |

Beech wali row aur aakhri row dono O(log n) hain. 2 ka constant factor class nahi badalta. Isiliye hum simulation ko har sawaal O(log n) kehte hain.

### Optimal

Simulation pehle se kaafi tez hai. Phir bhi ek pyaara closed form hai, aur wo theek-theek batata hai ki moves kahan se aate hain. `n` ko binary me likho.

- **Even number ko aadha karna** uska aakhri binary digit hata deta hai, jo 0 hai. Jaise 12 hai `1100` aur 6 hai `110`.
- **Odd number se 1 ghatana** uske aakhri binary digit ko 1 se 0 bana deta hai. Jaise 13 hai `1101` aur 12 hai `1100`.

To khel `n` ke binary digits ko daayein se khata hai:

- Leading 1 ko chhod kar har digit theek 1 halving se hat-ta hai.
- Leading 1 ko chhod kar har 1 ko pehle 0 banne ke liye 1 single step chahiye.
- Leading 1 ka koi kharcha nahi: jab sirf wahi bachta hai, dher 1 hai aur khel khatam.

Maan lo `L` binary digits ki ginti hai aur `P` 1s ki ginti. Tab:

`moves = (L − 1) + (P − 1)`

Chalo 100 par ise hote hue dekhte hain, move dar move, har dher ke saath uska binary roop:

| move | dher | binary | kya hua |
|---|---|---|---|
| start | 100 | 1100100 | |
| 1 | 50 | 110010 | even: aakhri 0 hata |
| 2 | 25 | 11001 | even: aakhri 0 hata |
| 3 | 24 | 11000 | odd: aakhri 1 bana 0 |
| 4 | 12 | 1100 | even: aakhri 0 hata |
| 5 | 6 | 110 | even: aakhri 0 hata |
| 6 | 3 | 11 | even: aakhri 0 hata |
| 7 | 2 | 10 | odd: aakhri 1 bana 0 |
| 8 | 1 | 1 | even: aakhri 0 hata |

Rows gino. 6 rows ek digit hatati hain: 100 me 7 digits hain, aur leading ko chhod kar sab hat jaate hain. 2 rows ek 1 ko 0 banati hain: 100 me 3 ones hain, aur leading ko chhod kar sab badal jaate hain. Table hi formula hai, bas likh kar.

Chalo samples par jaanchte hain:

- 13 hai `1101`: L = 4 aur P = 3. Moves = 3 + 2 = 5. Sahi.
- 100 hai `1100100`: L = 7 aur P = 3. Moves = 6 + 2 = 8. Sahi.
- 1 hai `1`: L = 1 aur P = 1. Moves = 0 + 0 = 0. Sahi.

Formula asli worst case bhi batata hai. `n ≤ 10^18` ke liye `L` zyada se zyada 60 hai. 60 digits wala number jiske saare 60 digits 1 hon, wo 2^60 − 1 hai, jo 10^18 se upar hai. To zyada se zyada 59 ones ho sakte hain. Number 864691128455135231 hai `1011...1`: ek 1, ek 0, phir 58 ones. Ye 10^18 se neeche hai, isme L = 60 aur P = 59 hai, aur ise 59 + 58 = 117 moves chahiye. Yahi doosra sample hai, aur yahi sabse bada mumkin jawab hai. Hamara 118 ka bound sirf 1 se chooka.

Aur khud 10^18? Isme L = 60 aur P = 24 hai, isliye ise 59 + 23 = 82 moves chahiye. Bada number matlab bada jawab nahi: jawab bits ke pattern par nirbhar karta hai, size par nahi.

Code me `L` aur `P` built-in functions se aate hain:

```
C++:    L = 64 - __builtin_clzll(n);      P = __builtin_popcountll(n);
Java:   L = 64 - Long.numberOfLeadingZeros(n);   P = Long.bitCount(n);
Python: L = n.bit_length();                P = bin(n).count("1")
```

> **Note:** C++ me `ll` wale versions lo. `__builtin_popcount(n)` ek `unsigned int` leta hai, isliye wo chupchaap `long long` ke sirf neeche ke 32 bits rakhta hai. `n = 2^40` ke liye wo 1 ki jagah 0 ones ginega. Yahi baat `__builtin_clz` par bhi lagti hai.

Dono tareeke sahi hain. Simulation par bharosa karna aasaan hai aur practice me speed same hai. Formula har sawaal O(1) hai. Hum reference me simulation lete hain kyunki wo proof ko kaam karte hue dikhata hai.

## Code likho

Agar proof saaf hai, to ye hissa aasaan hai. Pehle sanity checks:

- Kya `n` **64-bit** number ki tarah padha gaya? C++ me `long long n; cin >> n;`. Java me digits haath se padho ya `Long.parseLong` lo; `StreamTokenizer` numbers ko `double` me rakhta hai aur 10^18 ke paas ki values ko round kar dega. `Integer.parseInt` 2147483647 se upar ke kisi bhi `n` par exception phenkta hai.
- Kya loop ki condition `n > 1` hai, `n > 0` nahi?
- Kya odd wala niyam 1 **ghatata** hai?
- Kya step counter har sawaal ke liye wapas 0 hota hai?
- Kya output ek string me banakar ek hi baar print hota hai? 10^4 lines ke saath Java aur Python me ye matter karta hai.
- JavaScript me kya `n` ek `BigInt` hai? `Number` 2^53 se upar exactness kho deta hai, isliye bade odd `n` ke liye `n % 2` bhi galat ho sakta hai.

[[code-tabs]]

Code me do chhoti baatein. Counter `steps` saadha `int` ho sakta hai: ye kabhi 117 se upar nahi jaata. Sirf `n` ko 64 bits chahiye. Aur `n % 2 == 0` aur `n / 2` `long long` par bhi waise hi kaam karte hain jaise `int` par; aur kuch nahi badalta.

## Jaancho aur seekho

Chalo code ko do chhote sawaalon, `n = 1` aur `n = 13`, par chalate hain aur har move dekhte hain.

[[visual:halve-dry-run]]

1 ka dher loop chhod deta hai: 0 moves. 13 ka dher odd hai, to Arjun 1 beej khata hai aur ye 12 ho jaata hai. Phir 12 aadha hokar 6, aur 6 aadha hokar 3. 3 odd hai, to ye 2 banta hai. Phir 2 aadha hokar 1. Ye 5 moves hain. Dhyan do ki 2 single steps me se har ek ke turant baad halving aati hai, bilkul jaise Fact 1 kehta hai.

Ab sabse dheeme dher, 864691128455135231, ke baare me bina visual ke socho. Binary me ye `1011...1` hai. Pehla move 1 ghatata hai aur aakhri 1, 0 ban jaata hai. Agla move aadha karta hai aur wo 0 hata deta hai. Ye jodi leading hisse ke baad ke 58 ones me se har ek ke liye dohrayi jaati hai. Aage wala akela 0, 1 aur halving leta hai. Kul: 58 single steps aur 59 halvings, 117 moves. 10^18 ke paas ke number ke liye loop 117 baar chala.

Agar tum apna code test karo, to aise inputs chuno jo har ek ek idea todein. Khaali loop ke liye 1 lo aur sabse chhote asli khel ke liye 2. Add-one galti ke liye 3 lo. Sirf halvings ke liye 1024 jaisa power of two lo. Sabse dheeme pattern ke liye 2^k − 1, jaise 15, lo. 32-bit read ke liye 2147483648 lo. Sabse bade input ke liye 10^18 lo. In sabka jawab pata hai jo tum formula se kuch hi seconds me nikaal sakte ho: 0, 1, 2, 10, 6, 31 aur 82.

**Time complexity:** har sawaal O(log n), zyada se zyada 117 moves. 10^4 sawaalon ke liye ye zyada se zyada lagbhag 1.2 million loop steps hain. Closed form har sawaal O(1) hai.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Loop ka input bada ho sakta hai aur loop phir bhi chhota.** Matter ye karta hai ki value kitni tezi se ghatti hai, ye nahi ki wo kitni badi shuru hoti hai. Halving number ko bahut tezi se ghatata hai.
- **"Kam se kam har doosra move bada step hai" kaafi hai.** Hume har move me halving nahi chahiye thi. Har 2 moves me ek halving bound ko sirf double karti hai, aur O(2 log n) phir bhi O(log n) hai.
- **Jawab bits par nirbhar hai.** 2^59 ko 59 moves chahiye, aur 2^59 − 1, jo bas 1 chhota hai, use 116. Paas-paas ke numbers ke jawab bahut alag ho sakte hain.

Aam galtiyan:

- `n` ko 32-bit `int` me padhna. Java me `Integer.parseInt` exception phenkta hai. C++ me read fail hota hai aur `n` 2147483647 ban jaata hai.
- `while (n > 0)` likhna, jo 1 se 0 tak ek extra move ginta hai.
- Odd dher me 1 ghatane ki jagah 1 jodna.
- TLE ke dar se bound jaanche bina koi chaalak formula dhoondhna. Seedha loop theek hai.
- Closed form me `__builtin_popcountll` ki jagah `__builtin_popcount` lena.

Is chapter ke related sawaal: `loop-shape-counter` (alag-alag loop shapes kitni baar chalte hain, ye gino) aur `divisor-count-sqrt` (ek aur loop jo dheema lagta hai jab tak tum uska bound na nikaalo).

Interview follow-ups:

- **Prove karo ki koi bhi `n ≤ 10^18` 117 se zyada moves nahi leta.** Formula lo. `L ≤ 60`, aur jab `L = 60` to number ke saare 60 bits set nahi ho sakte, kyunki 2^60 − 1, 10^18 se upar hai. To `P ≤ 59` aur jawab zyada se zyada 59 + 58 = 117 hai. Jab `L < 60`, to jawab zyada se zyada (L − 1) + (L − 1) hai, jo zyada se zyada 116 hai.
- **Agar niyam hota "3 se divisible: 3 se bhaag do, warna 1 ghatao"?** Wahi idea base 3 me chalta hai. Leading ko chhod kar har digit 1 division leta hai. Ek digit `d`, `d` single steps leta hai, aur leading digit `d`, `d − 1` leta hai. To jawab hai (base 3 digits ki ginti − 1) + (digit sum − 1). 100 ke liye, jo base 3 me `10201` hai, ye 4 + 3 = 7 moves hai.
- **Agar 10^4 ki jagah 10^6 sawaal hon?** Tab loop lagbhag 1.2 · 10^8 moves tak karta hai. C++ aur Java me ye theek hai, jo prati second lagbhag 10^8 saadhe steps karte hain. Python me ye bahut dheema hai, to closed form par jao: har sawaal 2 built-in calls aur koi loop nahi. Bound batata hai ki seedha loop kab kaafi nahi rehta.
- **Agar raaste ka har dher print karna ho?** Loop wahi hai, par output badhta hai: har sawaal me 118 numbers tak, yaani kul lagbhag 1.2 million numbers tak. Output ek buffer me banao aur ek hi baar print karo.

**Revision card:** even → aadha, odd → 1 ghatao, 1 par ruko. Odd step hamesha even number deta hai, isliye har step ke baad halving aati hai: `n ≤ 10^18` ke liye zyada se zyada 2 · 59 moves, O(log n). Closed form: (binary digits − 1) + (1s ki ginti − 1). `n` ko `long long` / `long` / `BigInt` me rakho.

**Loop tabhi dheema hai jab uski value dheere ghate; har 2 moves me ek halving kisi bhi 64-bit number ke liye kaafi tez hai.**
