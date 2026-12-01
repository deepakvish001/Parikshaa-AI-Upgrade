## Samasya

**`t` test cases hain. Har ek me `n` letters ki string `s` hai, har letter `R` ya `G`. 1 change me tum 1 letter ko doosre letter se badalte ho. Wo sabse kam changes print karo jo `R`s ki ginti ko `G`s ki ginti ke barabar bana dein, ya `-1` agar ye namumkin hai.**

```
Input:
3
6
RRGRRG
4
RGGR
5
RRGRR

Output:
1
0
-1
```

Pehli string me 4 `R`s aur 2 `G`s hain. 1 `R` ko `G` banane se 3 aur 3 milte hain, to jawab 1 hai. Doosri string me pehle se dono ke 2 hain: 0 changes. Teesri string me 5 letters hain. 2 barabar counts ka jod hamesha even hota hai, aur 5 odd hai, to koi bhi ginti ke changes kaam nahi karenge: `-1`.

## Samasya samjho

Kahaani: Kolkata ke ek school ke annual day par `n` bachche dance ke liye line me khade hain, har ek laal cap (`R`) ya hari cap (`G`) me. Dance teacher utni hi laal caps chahti hain jitni hari. 1 bachche ki cap doosre rang se badalna 1 change hai. Wo sabse kam changes chahti hain. Kahaani ke bina: 2 letters ki string me kam se kam letters palto taaki dono letters barabar baar aayen.

Ye ek **counting** problem hai, is chapter ke pichhle problem ki tarah. Letters ki positions bilkul maayne nahi rakhti. Sirf 2 numbers maayne rakhte hain: kitne `R`s aur kitne `G`s.

Wo shabd jo problem tay karte hain:

- **"1 change replaces 1 letter by the other".** Change 2 positions ka swap nahi hai. Ye 1 `R` ko `G`, ya 1 `G` ko `R` banata hai.
- **"Equal".** Aakhir me counts same hone chahiye: har ek `n / 2`.
- **"Or `-1`".** Kuch strings ko balance kiya hi nahi ja sakta, aur hume ye pakadna hai.
- **`t ≤ 10^4`, sum of `n` ≤ 2 · 10^5.** Hum har letter ek baar padhte hain. Isse zyaada kuch nahi chahiye.

Code se pehle poochne layak ek sawaal: kya aakhri line ko kisi khaas tarah dikhna hai, jaise `RGRGRG`, ya pehle saari laal? Nahi. Statement sirf ye kehta hai ki har rang ki kitni caps hain. Aakhri caps ka koi bhi order theek hai. Jo padhne wala `RGRG` jaisa pattern soch leta hai, wo ek mushkil, alag problem hal karta hai aur bade jawab paata hai.

> **Note:** Counting problem pehchaanne ka sabse tez tareeka: input ko alag order me likho aur poocho ki jawab badalta hai ya nahi. `RRGRRG`, `GGRRRR` aur `RRRRGG` sabko theek 1 change chahiye. To jawab counts ka function hai, string ka nahi.

Hal ka dhaancha:

```
read t -> for each test: read n and s -> count R and G -> -1 if n is odd, else |r - g| / 2 -> print 1 number
```

## Hal tak pahuncho

Counting problem me **pehla sawaal jo poochna hai**: *counts kya hain, aur 1 move unke saath kya karta hai?* Maan lo `r` `R`s ki ginti hai aur `g` `G`s ki. Hamesha `r + g = n`.

1 change kya karta hai? `R` ko `G` banane se `r` 1 chhota aur `g` 1 bada hota hai. `G` ko `R` banane se ulta. To har change 1 letter ko 1 count se doosre count me le jaata hai.

Kuch bhi guess karne se pehle chhote cases haath se nikaalte hain.

**Example 1:** `RRGRRG` → 1.

**Kyun ye example?** Yahan `r = 4`, `g = 2`. Fark 2 hai. Ek `R` ke 1 change ke baad counts 3 aur 3 hain. 1 change ne 2 ka fark theek kar diya. Ye wo example hai jo dikhata hai ki ek change do baar ginta hai.

**Example 2:** `RGGR` → 0.

**Kyun ye example?** Pehle se balanced. Jawab 0 ho sakta hai, aur program ko zabardasti change nahi karna chahiye.

**Example 3:** `RRGRR` → `-1`.

**Kyun ye example?** `n = 5` odd hai. Barabar counts `r = g` se `n = 2r` milta, ek even number. To odd length ki string kabhi balance nahi ho sakti, chahe hum kuch bhi badlein.

**Example 4:** `GGGGGGRG` → 3.

**Kyun ye example?** Ab hari caps zyaada hain: `r = 1`, `g = 7`. Fark `r - g` negative hai. Hume 3 `G`s ko `R`s banana hai, 4 aur 4 tak pahunchne ke liye. Jo formula sirf laal ke zyaada hone par chalta hai, wo yahan toot jaata hai.

Ye rahi `n = 4` wali har string ki table, `R` ki ginti se group ki hui:

| `r` | `g` | Example | Sabse kam changes |
|---|---|---|---|
| 0 | 4 | `GGGG` | 2 |
| 1 | 3 | `GRGG` | 1 |
| 2 | 2 | `RGGR` | 0 |
| 3 | 1 | `RRGR` | 1 |
| 4 | 0 | `RRRR` | 2 |

Har row me jawab `r` aur `g` ke beech ke fark ka aadha hai.

Ab odd length `n = 3`. Mumkin counts hain `r = 0, 1, 2, 3` aur `g = 3, 2, 1, 0`. Kya inme se koi barabar ban sakta hai? Barabar counts ke liye `r = g = 1.5` chahiye, jo poora number nahi. Har row `-1` hai. Yahi `n = 1`, `n = 5`, aur har odd length ke saath hota hai.

**Guess.** Agar `n` odd hai, to jawab `-1` hai. Warna ye `|r - g| / 2` hai.

Chapter baar-baar kehta hai: fit hone wali table proof nahi hai. Ye raha proof.

**Proof.** Maan lo `D = r - g`.

- **Har change `D` ko theek 2 se hilata hai.** `R` ko `G` banane se `r` -1 aur `g` +1 badalta hai, to `D` -2 badalta hai. `G` ko `R` banane se `D` +2 badalta hai. Aur kuch ho hi nahi sakta.
- **Odd `n` namumkin hai.** `D = r - g = r - (n - r) = 2r - n`. Agar `n` odd hai, to `D` odd hai. Changes `D` ko 2 se hilate hain, to `D` hamesha odd rehta hai aur kabhi 0 nahi ho sakta. `-1` print karo.
- **Even `n` ke liye lower bound.** Hume `D` ko 0 tak le jaana hai. Har change `D` ko 0 ki taraf zyaada se zyaada 2 hilata hai. To kam se kam `|D| / 2` changes chahiye. (`n` even ho to `D` even hai, to `|D| / 2` poora number hai.)
- **Construction.** Majority rang ke `|D| / 2` letters ko doosre rang me badlo. Inme se har change `D` ko 0 ki taraf 2 kadam le jaata hai, to `|D| / 2` changes ke baad `D = 0`.

Lower bound aur construction mil jaate hain, to `|D| / 2` hi theek jawab hai.

Kaun se letters badalne chahiye? Majority rang ke koi bhi letters, farq nahi padta kaun se. Example 4, `GGGGGGRG`, par hum pehle 3 `G`s badal kar `RRRGGGRG` paa sakte hain, ya aakhri 3 badal kar `GGGGRRRR`. Dono me har ek ke 4 hain. Problem sirf changes ki ginti poochti hai, to hume kabhi chunna nahi padta. Minority letter kabhi mat badlo: wo `D` ko 0 se door le jaayega, aur use waapas karne ke liye 1 aur change chahiye hoga.

Usi number ko likhne ka ek aur tareeka: majority ko apne extra letters khone hain aur `n / 2` par ruk jaana hai, to jawab `max(r, g) - n / 2` hai. `RRGRRG` ke liye ye 4 - 3 = 1 hai. Dono formulas match karte hain kyunki `r + g = n` ho to `max(r, g) - n / 2 = |r - g| / 2`.

> **Note:** Wo quantity dhoondho jise har move ek fixed step se badalta hai. Yahan `r - g` hamesha 2 se hilta hai. Wahi 1 baat `-1` wala case (odd, odd hi rehta hai) aur lower bound (best me har move 2) dono deti hai.

### Brute force

Chhote `n` ke liye badalne wali positions ka har set try karo: pehle 0 positions ke saare sets, phir 1 ke saare, phir 2, aur aage. Pehle size par ruko jo counts barabar kar de. Agar koi size kaam na kare, to `-1` print karo.

```
for k = 0 .. n:
    for every set of k positions:
        flip those letters
        if count(R) == count(G): answer k, stop
answer -1 if nothing worked
```

Ye saaf taur par sahi hai: ye sab kuch try karta hai, size ke order me. Par positions ke `2^n` sets hain. `n = 20` par ye pehle hi lagbhag 10^6 sets hain, aur `n = 2 · 10^5` par bilkul bekaar. Hum ise sirf chhote tests check karne ke liye rakhte hain.

### Optimal

Gino, phir formula use karo:

```
r = number of 'R' in s
g = n - r
if n is odd: print -1
else: print |r - g| / 2
```

String par 1 pass, har test O(`n`).

Example 4 par: `r = 1`, `g = 7`, `n = 8` even hai, `|1 - 7| / 2 = 3`.

**Ek dheema par sahi idea: simulate karo.** Tum gin kar bhi "1 majority letter badlo" tab tak dohra sakte ho jab tak counts barabar na ho jaayen, har baar counter me 1 jodte hue. Ye same jawab deta hai, aur `n / 2` rounds se zyaada kabhi nahi leta, to kaafi tez bhi hai. Par dekho ye kis par tika hai: ki majority letter badalna hamesha sahi hai, aur ki process rukta hai. Dono baatein usi proof se aati hain. Proof ke bina simulation phir bhi ek guess hai; proof ke saath formula chhota hai.

**Galat mod 1: fark ki har unit ke liye 1 change.** Ye sochna natural hai ki "counts `|r - g|` se alag hain, to mujhe `|r - g|` changes chahiye". **Lekin ye galat jawab deta hai!** `RRGRRG` par ye 2 print karta hai, par 1 change hi use balance kar deta hai. Ek change ek saath 2 kaam karta hai: bada count 1 khota hai aur chhota count 1 paata hai. Fark 2 se band hota hai, 1 se nahi.

**Galat mod 2: sign bhoolna.** Samples dekho: `RRGRRG` (zyaada laal), `RGGR` (barabar), `RRGRR` (odd), `RR` (zyaada laal), `RRRRRRRG` (zyaada laal). Laal kabhi kam nahi hain. Jo program `(r - g) / 2` print karta hai wo har sample par fit hota hai, aur kahaani "extra laal badalni hain" sahi lagti hai. Example 4 par ye -3 print karta hai. Fix hai absolute value, ya `max(r, g) - n / 2`. Ye wo pattern hai jo samples par fit hota hai aur phir bhi fail hota hai: samples me laal sanyog se hamesha aage hain.

**Galat mod 3: odd `n` bhoolna.** Parity check ke bina `RRGRR` integer division se `|4 - 1| / 2 = 1` deta hai. Program kehta hai "1 change", par kisi bhi 1 change ke baad counts 5 aur 0, ya 3 aur 2 hain, kabhi barabar nahi. Integer division ne 1.5 ko neeche round karke problem chhupa di.

> **Note:** Jab formula 2 se divide kare, to poocho ki number odd ho to kya hota hai. Integer division kabhi shikaayat nahi karta; chupchaap round kar deta hai. Yahan odd case rounding ka sawaal hai hi nahi, ye `-1` wala case hai.

**C++.** `count(s.begin(), s.end(), 'R')` ya simple loop se gino. Saare numbers zyaada se zyaada 2 · 10^5 hain, to `int` theek hai. `<cstdlib>` ka `abs` use karo (`bits/stdc++.h` ke saath wo hota hai). String `cin >> s` se padho, jawab 1 `string` me jodo, ek baar print karo.

**Java.** `BufferedReader` aur `StringTokenizer` se padho, `s.charAt(i)` par loop chalao, aur `Math.abs(r - g) / 2` use karo. Number `n` bhi `s` ki length hai, par use phir bhi padhna zaroori hai, warna agla token jo tum padhoge wo uski jagah string hogi. Character `'R'` se compare karo, string `"R"` se nahi. Output 1 `StringBuilder` me banao.

**Python.** `s.count("R")` 1 call me ginta hai. Agar `sys.stdin.buffer` se padho, to string `bytes` hai, to `b"R"` gino ya pehle decode karo. Hamara reference decode karta hai.

**JavaScript.** `Math.abs(r - g) / 2` yahan hamesha poora number hai kyunki `n` even ho to `r - g` even hai, to koi rounding nahi chahiye. Pehle odd `n` check karo.

## Code likho

Type karne se pehle check karo:

- Kya odd `n` pehle handle hota hai, `-1` print karke?
- Kya fark 2 se divide hota hai?
- Kya absolute value li gayi hai, taaki `R`s se zyaada `G`s bhi chale?
- Kya pehle se balanced string 0 print karti hai?
- Kya har test ke liye counts reset hote hain?

[[code-tabs]]

Saare 5 versions `R`s ginte hain, `g = n - r` nikaalte hain, aur phir ya to odd `n` ke liye `-1` print karte hain ya `|r - g| / 2`. Har test 1 line jodta hai, aur output aakhir me ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par chalte dekhte hain.

[[visual:caps-dry-run]]

Pehle test me string me 4 `R`s aur 2 `G`s hain, `n = 6` even hai, aur `|4 - 2| / 2 = 1`. Doosre test me counts 2 aur 2 hain, to jawab 0 hai. Teesre test me `n = 5` odd hai, aur program counts ko dobara dekhe bina `-1` print karta hai.

Edge cases haath se:

- `n = 1`: odd, `-1`.
- `n = 2`, `RG`: 0. `RR`: 1.
- Saare letters same, even `n`: `n / 2`.
- `R`s se zyaada `G`s: absolute value maayne rakhti hai.
- Chhote fark ke saath odd `n`, jaise `RRGRR`: phir bhi `-1`.

Phir brute force ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 1 se 10 tak ki lengths kisi bhi letters ke mix ke saath use karte hain, to odd lengths aur hari majority dono aksar aate hain. Hamara solution har seed par brute force se match hua. Hamare 12 chhote random tests me se "full difference" version 11 par fail hua, "no odd check" version 11 par, aur "no absolute value" version 6 par.

"No absolute value" version sirf 6 par kyun fail hua? Jab bhi laal kam se kam hari jitni hon, ye sahi hai, aur random strings me ye lagbhag aadhe tests hain. Jo bug aadhe samay sahi ho, wo haath se bane 2 ya 3 tests aasaani se paas kar sakta hai. Isiliye hum haath se chune kuch cases ki jagah generator se test karte hain.

**Time complexity:** har test O(`n`), kul O(sum of `n`): ginne ke liye 1 pass.

**Space complexity:** string rakhne ke liye O(`n`) (padhte-padhte characters gino to O(1)).

Dilchasp baatein:

- **2 numbers hi poora input hain.** `r` aur `g` gin lene ke baad string ki zaroorat nahi.
- **Ek invariant namumkin case deta hai.** `r - g` 2 ke steps me hilta hai, to uski parity kabhi nahi badalti. Odd, odd hi rehta hai.
- **1 move, 2 asar.** Har change do baar madad karta hai: majority ka 1 kam aur minority ka 1 zyaada. 2 se divide yahin se aata hai.
- **Samples 1 taraf jhuk sakte hain.** Yahan saare samples me laal zyaada hain. Gayab absolute value tabhi dikhti hai jab hari aage ho.

Humne kaise test kiya:

- Brute force ne random tests me har chhota string pattern check kiya.
- Odd `n` wale bahut tests `-1` check karte hain, aur round karne wale program ko pakadte hain.
- `R`s se zyaada `G`s wali strings gayab absolute value pakadti hain.
- Sirf 1 letter wali strings sabse bada jawab, `n / 2`, test karti hain.
- 20 letters ke 10^4 tests check karte hain ki tests ke beech counts reset hote hain.

Aam galtiyan:

- Aadhe ki jagah `|r - g|` print karna.
- Absolute value ke bina `(r - g) / 2` print karna.
- Bhoolna ki odd `n` namumkin hai.
- Java me `"R"` ko string ki tarah ginna ya Python me `bytes` ke against `"R"`.
- 1 letter badalne ki jagah 2 positions swap karna (swap kabhi counts nahi badalta).

Is chapter ke related problems: `most-common-colour` (ek aur problem jahan sirf counts maayne rakhte hain aur proof "lower bound plus construction" hai) aur `odd-sum-split` (ek odd/even argument jo tay karta hai ki jawab kab namumkin hai).

Interview follow-ups:

- **Agar string me 3 letters hon aur saare 3 counts barabar hone chahiye?** Tab `n` ko 3 se divide hona chahiye, aur har count ko `n / 3` tak pahunchna hai. Har change 1 count se 1 leta hai aur doosre ko 1 deta hai. `n / 3` se upar ka har letter badalna padega, aur theek unhe badalna kaafi hai, to jawab 3 letters par `max(0, count - n / 3)` ka sum hai.
- **Agar 1 balanced string bhi print karni ho?** String par chalo aur majority rang ke pehle `|r - g| / 2` letters badlo.
- **Agar `R` se `G` change 1 rupee ka ho par `G` se `R` 2 rupees ka?** Changes ka set tay hai: sirf majority letters badalte hain, aur theek `|r - g| / 2`. To keemat `|r - g| / 2` guna us direction ki price hai.
- **Agar operation "2 padosi swap karo" ho?** Swap kabhi counts nahi badalta, to jawab 0 hai agar `r = g`, warna `-1`. Hamesha poocho ki 1 move counts ke saath kya karta hai.
- **Agar `q` updates hon, har ek 1 letter badle, aur har update ke baad jawab print karna ho?** `r` ko up to date rakho: `G` se `R` update 1 jodta hai, `R` se `G` 1 ghataata hai. Tab har jawab usi formula se O(1) hai.

**Revision card:** `r` aur `g` gino. Har change `r - g` ko theek 2 se hilata hai. Odd `n`: `-1` (odd, odd rehta hai). Even `n`: `|r - g| / 2` (lower bound: har change 2; construction: majority ke utne letters palto). Jaal: aadha kiye bina `|r - g|`, absolute value nahi (laal majority wale samples par fit), odd check nahi.

**Pehle gino, poocho ki 1 move counts ke saath kya karta hai, aur us fixed step ko jawab aur namumkin case dono dene do.**
