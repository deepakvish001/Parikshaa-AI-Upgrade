## Samasya

**Har ledger me tumhe `n` entries `a[1..n]` (positive, negative ya 0) aur ek number `k` milta hai. Pages ko theek `k` non-empty runs me kaato, har run lagaataar pages ka, taaki har run ka total odd ho. YES aur har run ka aakhri page print karo, ya NO agar ye ho hi nahi sakta.**

```
Input:
2
6 3
3 2 5 4 7 8
4 2
1 2 3 5

Output:
YES
1 3 6
NO
```

Ledger 1 me booklets `3 | 2 5 | 4 7 8` ke total 3, 7 aur 19 hain, sab odd, to right ends 1, 3 aur 6 hain. Ledger 2 me odd totals wali 2 booklets banane ka koi tareeka nahi, aur hum ise prove karenge.

## Samasya samjho

Ye ek **yes/no hisse wali construction problem** hai. Kuch ledgers ke liye humein prove karna hai ki koi binding nahi hoti aur NO print karna hai. Baaki ke liye ek binding banani hai aur print karni hai. Ek checker hamare ends padhta hai aur test karta hai, to koi bhi sahi binding accept hoti hai.

Chalo hisson ke naam rakhte hain.

- **Entry:** `a[i]`, page `i` par number. Ye negative ho sakta hai, aur 0 bhi.
- **Booklet:** pages `l..r` ki ek run jo ek ke baad ek aate hain. Iska total `a[l] + ... + a[r]` hai.
- **Binding:** `k` booklets jo pages 1 se `n` tak order me cover karti hain, bina gap aur bina overlap. Hum ise right ends `r[1] < r[2] < ... < r[k] = n` se batate hain: booklet 1 pages `1..r[1]` hai, booklet 2 pages `r[1] + 1..r[2]`, aur aise hi.

**Negative numbers ke liye "odd" ka matlab kya?** Number tab odd hai jab wo 2 se divisible na ho. To -7, -1, 1 aur 7 odd hain; -4, 0 aur 4 even hain. Ye maths hai, aur maanna aasaan hai. Jaal code me hai, aur wo jaldi milega.

> **Note:** Checker wali har problem ki tarah, tumhari YES line sample se match honi zaroori nahi. Sample 2, ledger 2 (`-1 -1 -1 -1 -1`, `k = 3`) me sample `1 2 5` print karta hai, par `1 4 5` (booklets `-1 | -1 -1 -1 | -1`) aur `2 3 5` utne hi sahi hain. **Rule poora karo, sample copy mat karo.**

Hal ka dhaancha:

```
read t -> for each ledger read n, k, a[1..n] -> decide YES or NO -> if YES build the k ends -> print
```

### Input ke sawaal

- Kitne ledgers? **1 se 10^4 tak.**
- Kitne pages? **Ek ledger me 1 se 10^5 tak,** aur **saare ledgers milakar zyada se zyada 10^5 pages.**
- Kitni booklets? **1 se `n` tak.** `k = n` ka matlab har page apni booklet hai.
- Entry kitni badi? **-10^9 se 10^9 tak.** Booklet ka total lagbhag `10^5 · 10^9 = 10^14` tak ja sakta hai, 32 bits se aage. Hum dekhenge ki totals kabhi chahiye hi nahi, sirf unki parity.

### Output ke sawaal

- YES ke liye kya print karein? **2 lines: `YES`, phir `k` badhte ends, aakhri `n` ke barabar.**
- NO ke liye kya? **Sirf line `NO`.**
- Kya jawab unique hai? **YES ya NO unique hai,** kyunki wo ledger ke baare me ek fact hai. **Ends aksar unique nahi hote,** aur koi bhi sahi ends accept hote hain.
- Output kitna bada? Kul milakar zyada se zyada 10^5 ends, 600 KB se kam. Use 1 string me banao.

## Hal tak pahuncho

Code se pehle sochte hain ki total odd hai ya nahi, ye kaun decide karta hai.

**Jod ki parity.** Numbers ek ek karke jodo aur sirf "odd ya even" dekho. Even number jodne se parity kabhi nahi badalti. Odd number jodne se wo hamesha palat jaati hai. To **total tabhi odd hai jab usme odd entries ki ginti odd ho.** Even entries, chahe kitni badi hon, bilkul maayne nahi rakhti. Total `2 + 5 = 7` odd hai kyunki usme 1 odd entry hai; `4 + 7 + 8 = 19` odd hai kyunki usme 1 odd entry hai; `1 + 2 + 3 = 6` even hai kyunki usme 2 hain.

Ye ek baat problem ko is sawaal me badal deti hai ki **har booklet ko kitni odd entries milti hain.** `c` ko poore ledger ki odd entries ki ginti maano.

Chalo chhote ledgers haath se try karte hain.

**Example 1:** `a = 3 2 5 4 7 8`, `k = 3` → YES, `1 3 6`.

**Kyun ye example?** Yahan `c = 3 = k`. Har booklet ko theek 1 odd entry milti hai. Booklet 1 ko pehli odd entry (page 1) par khatam kar sakte hain, booklet 2 ko doosri (page 3) par, aur booklet 3 baaki leti hai, jisme teesri odd entry (page 5) aur uske aas paas ki even entries hain.

**Example 2:** `a = 1 2 3 5`, `k = 2` → NO.

**Kyun ye example?** Yahan `c = 3` aur `k = 2`. 2 booklets me se har ek ko odd entries ki odd ginti chahiye: 1 ya 3 ya 5... 2 odd numbers ka jod even hota hai, to 2 booklets milkar odd entries ki even ginti rakhti hain. Par ledger me 3 hain, jo odd hai. **Koi bhi kaat ise theek nahi kar sakta.** Ye **parity invariant** hai.

**Example 3:** `a = 2 4 6`, `k = 3` → NO.

**Kyun ye example?** `c = 0`. Har booklet me sirf even entries hain, to har total even hai. Zyada general roop me, har booklet ko kam se kam 1 odd entry chahiye, to **humein `c ≥ k` chahiye**.

**Example 4:** `a = -1 -1 -1 -1 -1`, `k = 3` → YES, jaise `1 2 5`.

**Kyun ye example?** `c = 5` aur `k = 3`, to booklets se zyada odd entries hain. Ek booklet 3 odd entries rakh sakti hai: `-1 -1 -1` ka total -3 hai, jo odd hai. Ye negative odd entries bhi dikhata hai, jo code me maayne rakhti hain.

**Example 5:** `a = 0`, `k = 1` → NO.

**Kyun ye example?** Sabse chhota NO. Ekmaatra booklet poora ledger hai, aur 0 even hai.

Inse 2 conditions dikhti hain:

1. **`c ≥ k`**, kyunki har booklet ko kam se kam 1 odd entry chahiye.
2. **`c` aur `k` ki parity ek hai**, kyunki har booklet odd entries ki odd ginti rakhti hai, aur `k` odd numbers ke jod ki parity `k` jaisi hai.

Kya ye kaafi hain? Jab bhi dono sach hon, chalo ek binding banaate hain. **Pehli `k - 1` booklets me se har ek me theek 1 odd entry daalo, aur baaki sab aakhri me.** Theek se: booklet `j` (`j = 1..k - 1` ke liye) ko `j`-vi odd entry ke page par hi khatam karo, aur aakhri booklet ko page `n` par. Tab aakhri booklet me baaki `c - (k - 1)` odd entries hain. Kyunki `c - k` even hai, `c - k + 1` odd hai. To aakhri booklet me bhi odd entries ki odd ginti hai, aur odd total.

**Pehle ek galat mod.** Sabse jaldi wala program oddness `x % 2 == 1` se test karta hai. Python me ye theek hai: Python me `-3 % 2` `1` hai. Par C++, Java aur JavaScript me `-3 % 2` `-1` hai, kyunki remainder baayen number ka sign leta hai. To `-3 % 2 == 1` false hai, aur har negative odd entry even gini jaati hai. Sample 2, ledger 1 (`-3 4 -6 2 8`, `k = 1`) par aisa program `c = 0` ginta hai aur NO print karta hai. **Par ye galat jawab deta hai!** Total 5 hai, jo odd hai. **Seekh: oddness `x % 2 != 0` se test karo (ya `(x & 1) == 1`, jo two's complement me negative numbers par bhi chalta hai). Jab number negative ho sakta hai, remainder ko kabhi 1 se compare mat karo.**

**Ek doosra galat mod.** Koi sochta hai: "har booklet ko 1 odd entry milti hai, to humein theek `k` odd entries chahiye". Program sirf `c == k` par YES print karta hai. Example 4 (`c = 5`, `k = 3`) par ye NO print karta hai. **Par ye galat jawab deta hai!** 3 odd entries wali booklet bhi odd hai. **Seekh: jab 1 ya 2 examples se condition ka andaaza lagao, use aise case par test karo jisme har cheez zyada ho. Yahan sacha rule `c ≥ k` aur barabar parity hai, `c = k` nahi.**

**Ek teesra galat mod.** Ek aur program sirf `c ≥ k` check karta hai aur parity bhool jaata hai. Example 2 (`c = 3`, `k = 2`) par ye ends `1 4` ke saath YES print karta hai: booklet 1 `1` hai (total 1), booklet 2 `2 3 5` hai (total 10). **Par ye galat jawab deta hai!** Aakhri booklet ko 2 odd entries mili. **Seekh: jab construction "baaki sab" aakhri hisse me daalta hai, check karo ki aakhri hissa bhi rule maanta hai. Wahi check doosri condition ka source hai.**

### Brute force

Sabse seedha sahi program har binding try karta hai. Binding pages ke beech ke `n - 1` gaps me se `k - 1` cut points ka chunaav hai. Har chunaav ke liye har booklet ka total nikaalo aur test karo ki sab odd hain.

```
for each set of k-1 cut points among 1..n-1 (in increasing order):
    ends = cuts + [n]
    if every booklet total is odd: print YES and ends, stop
print NO
```

Ye saaf taur par sahi hai, kyunki ye har binding dekhta hai. Par sets ki ginti `C(n - 1, k - 1)` hai. `n = 20, k = 10` ke liye ye 92,378 hai, abhi bhi theek. `n = 10^5, k = 3` ke liye lagbhag `5 · 10^9`, aur `n/2` ke paas wale `k` ke liye ye bahut hi bada hai. Brute force sirf chhote ledgers ka helper hai.

Ek smart search page by page chalta hai: agli booklet kisi bhi aise page par khatam ho sakti hai jahan uska running total odd ho, phir baaki ko search karo. YES ledger par ye jawab jaldi dhoondh leta hai, par bahut si odd entries wale NO ledger par NO kehne se pehle use har sambhavna try karni padti hai, aur sambhavnaon ki ginti bahut badi hai. Hamare hidden tests me bilkul aise ledgers hain: 10^5 pages aur galat parity ke saath `k = 3`.

Barbaadi kahan hai? Search parity invariant nahi jaanta, to wo dekh nahi paata ki NO ledger bekaar hai. 1 ginti, `c`, sab decide karti hai.

### Optimal

**Rule.** `c` gino, odd entries ki ginti. Phir:

- Agar `c < k` ya `c - k` odd hai: **NO** print karo.
- Warna **YES** print karo, aur ends: pehli `k - 1` odd entries ke pages, phir `n`.

**`c < k` par NO kyun sahi hai.** Odd total wali har booklet me kam se kam 1 odd entry hai (sirf even entries wali booklet ka total even hai). Booklets pages share nahi karti, to `k` odd booklets ko kam se kam `k` alag odd entries chahiye. `k` se kam ke saath koi binding kaam nahi karti.

**`c - k` odd par NO kyun sahi hai.** Booklet `j` me `o[j]` odd entries hain, aur `o[j]` odd hona chahiye. Booklets har page ek baar cover karti hain, to `o[1] + o[2] + ... + o[k] = c`. `k` odd numbers ka jod odd hai jab `k` odd ho aur even jab `k` even ho: uski parity `k` ki hai. To `c` ki parity `k` ki hai, aur `c - k` even hai. Agar `c - k` odd hai, koi binding kaam nahi karti. **Yahi invariant hai: hum jo bhi kaat chunein, booklet totals ki parities hamesha jodkar poore ledger ki parity deti hain.**

**Dono test pass hon to construction kyun sahi hai.**

- **Ends badhte hain aur `n` par khatam hote hain.** Pehli `k - 1` odd entries badhte pages par hain. `(k - 1)`-vi odd entry `k`-vi odd entry se pehle ke page par hai (jo maujood hai, kyunki `c ≥ k`), to wo `n` se pehle ke page par hai. To `r[k - 1] < n = r[k]`, aur har booklet non-empty hai.
- **Booklets 1 se `k - 1` odd hain.** Booklet `j` `(j - 1)`-vi odd entry ke theek baad se `j`-vi odd entry tak chalti hai, to usme theek 1 odd entry hai, uske end wali. 1 odd hai.
- **Aakhri booklet odd hai.** Usme baaki `c - (k - 1) = (c - k) + 1` odd entries hain. `c - k` even hai, to ye ginti odd hai.

To dono dishaayein sach hain: 2 tests hi YES ki theek condition hain.

**Doosra nazariya, prefix parities ke saath.** `P[i]` ko `a[1] + ... + a[i]` ki parity maano, `P[0] = 0` (even) ke saath. Booklet `l..r` ka total tabhi odd hai jab `P[l - 1]` aur `P[r]` alag hon. To ends `r[1] < ... < r[k]` wali binding ek walk `P[0], P[r[1]], P[r[2]], ..., P[r[k]]` hai jisme **har step parity palat-ta hai**. `k` palton ke baad hum even par waapas hain agar `k` even hai, aur odd par agar `k` odd hai, to `P[n]` ki parity `k` ki honi chahiye. Ye phir se parity test hai, kyunki `P[n]` `c` ki parity hai. Aur har palat ko aisa page chahiye jahan `P` ki doosri value ho; jin pages par `P` badalta hai wo theek odd entries hain, jahan se condition `c ≥ k` aati hai. Hamara construction pehle `k - 1` aise pages chunta hai, jahan `P` pehli `k - 1` baar palat-ta hai. Ye nazariya yaad rakhne layak hai, kyunki ye neeche ke follow-ups ke variants bhi solve karta hai, jahan block ka total even hona chahiye.

Chalo Sample 1, ledger 1 chalaate hain, `a = 3 2 5 4 7 8`, `k = 3`:

| page | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a | 3 | 2 | 5 | 4 | 7 | 8 |
| odd? | haan | nahi | haan | nahi | haan | nahi |

Odd pages 1, 3, 5 hain, to `c = 3`. `c ≥ 3` aur `c - k = 0` even hai: YES. Pehle `k - 1 = 2` odd pages 1 aur 3 hain, to ends `1 3 6` hain. Booklets: `3` (total 3), `2 5` (total 7), `4 7 8` (total 19).

Ledger 2, `a = 1 2 3 5`, `k = 2`: odd pages 1, 3, 4 hain, to `c = 3`, aur `c - k = 1` odd hai: NO.

Sample 2, ledger 2, `a = -1 -1 -1 -1 -1`, `k = 3`: har page odd hai, `c = 5`, `c - k = 2` even hai: YES. Pehle 2 odd pages 1 aur 2 hain, to ends `1 2 5` hain, aur aakhri booklet `-1 -1 -1` me 3 odd entries aur total -3 hai.

**Doosri sahi bindings.** Construction akela nahi hai. Ends ka koi bhi chunaav jisme pehli `k - 1` booklets me se har ek me odd entries ki odd ginti ho, kaam karta hai, jab tak aakhri me bhi ho. Jaise, pehli booklet 1 ki jagah pehli 3 odd entries le sakti hai. Checker in sabko ek hi tarah sambhalta hai, isliye hum sabse seedha chun sakte hain.

**Checker kaise likhein.** Checker ko YES ya NO khud input se decide karna hai, `c` ginkar aur 2 tests use karke, aur phir print hue ends check karne hain:

1. Ledger ka pehla token padho. Agar wo NO hai, sirf tab accept karo jab koi binding na ho. Agar YES hai, reject karo agar koi binding nahi hai.
2. YES ke baad theek `k` tokens padho. Har ek positive integer hona chahiye.
3. Wo strictly badhne chahiye, koi `n` se bada nahi, aur aakhri `n` ke barabar.
4. Har booklet ka total nikaalo (ya sirf uski odd entries gino) aur even ho to reject karo.
5. Aakhri ledger ke baad koi bhi extra token error hai.

Har step har ledger me O(n) hai, kyunki booklets overlap nahi karti. Jo checker step 3 chhod de wo aise ends accept kar lega jo aakhri pages chhod dete hain, jo hamare ek wrong solution ka bug hai.

> **Note:** Booklet totals khud kabhi nahi chahiye, sirf unki parity. Isse overflow ki chinta bhi khatam: totals lagbhag 10^14 tak ja sakte hain, par solution sirf entry ki parity padhta hai.

**Complexity ke dabbe.** Brute force exponential hai. Kya sorting madad karega? Nahi: pages order me rehne chahiye. Greedy "jab bhi running total odd ho, kaato" jitni ho sake utni booklets banata hai, jo theek `k` nahi hai. Ginti wala rule O(n) hai, aur isse behtar nahi kar sakte, kyunki har entry padhni hai: 1 badli entry jawab palat sakti hai.

## Code likho

Jab 2 tests aur construction saaf hon, code chhota hai. Pehle sanity checks:

- Kya oddness `x % 2 != 0` se test hoti hai, `x % 2 == 1` se nahi?
- Kya `c` ko `k` se `>=` se compare kiya, `==` se nahi?
- Kya parity test `(c - k) % 2 == 0` hai, aur kya ye sirf `c >= k` ke baad chalta hai? (C++ aur Java me tab `c - k` non-negative hai, to `%` safe hai.)
- Kya theek `k - 1` odd pages print hote hain, phir `n`?
- `k = 1` ke liye, kya YES line sirf `n` hai?
- Kya NO akela print hota hai, bina doosri line ke?

**C++.**

```cpp
vector<int> odd;
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    if (x % 2 != 0) odd.push_back(i + 1);
}
int cnt = (int)odd.size();
if (cnt >= k && (cnt - k) % 2 == 0) {
    out += "YES\n";
    for (int j = 0; j < k - 1; j++) {
        out += to_string(odd[j]);
        out += ' ';
    }
    out += to_string(n);
    out += '\n';
} else {
    out += "NO\n";
}
```

`x` sirf aadat se `long long` hai; entries `int` me aati hain, aur hum unhe kabhi jodte nahi.

**Java.**

```java
int[] odd = new int[n];
int cnt = 0;
for (int i = 0; i < n; i++) {
    long x = in.nextLong();
    if (x % 2 != 0) odd[cnt++] = i + 1;
}
if (cnt >= k && (cnt - k) % 2 == 0) {
    out.append("YES\n");
    for (int j = 0; j < k - 1; j++) out.append(odd[j]).append(' ');
    out.append(n).append('\n');
} else {
    out.append("NO\n");
}
```

Java me, C++ ki tarah, `-3 % 2` `-1` hai. Test `x % 2 != 0` `1` aur `-1` dono ke liye true hai, to ye safe hai. `x % 2 == 1` har negative odd entry chhod dega.

**Output ke baare me.** Saari lines 1 string me banao (C++ me `string`, Java me `StringBuilder`) aur ek baar print karo. 10^4 ledgers ke saath line by line flush karke print karna time barbaad karega.

**Checker se test karo.** Solution ko bahut se random chhote ledgers par chalao, negative entries aur 1 se `n` tak har `k` ke saath, aur har output checker ko do. Brute force bhi unhi ledgers par chalao: kyunki YES ya NO unique hai, 2 programs ko pehle shabd par sahmat hona chahiye, chahe unke ends alag hon. Isse galat condition turant pakdi jaati hai, jabki checker galat ends pakadta hai.

[[code-tabs]]

Saare 5 programs ek hi kaam karte hain: ledger padho, odd entries ke pages ikattha karo, 2 tests lagao, aur print karo. JavaScript version numbers `Number` se padhta hai, jo har entry exact rakhta hai, aur `% 2 !== 0` use karta hai, kyunki JavaScript bhi `-3 % 2 === -1` deta hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum odd pages ikattha hote dekhte hain, aur phir 2 tests har ledger decide karte hain.

[[visual:odd-booklets-dry-run]]

Ledger 1 odd pages 1, 3, 5 dhoondhta hai aur `1 3 6` print karta hai. Ledger 2 2 booklets ke liye 3 odd pages dhoondhta hai, aur parity test NO kehta hai.

**Time complexity:** har ledger O(n), odd pages dhoondhne ke liye 1 pass aur print karne ko zyada se zyada `k` ends. Saare ledgers par ye O(n ka total) hai, zyada se zyada 10^5 steps, brute force ke exponential ke saamne.

**Space complexity:** odd pages ki list ke liye O(n). Hum `k - 1` ke baad ikattha karna rok kar baaki sirf gin sakte the, par list waise bhi chhoti hai.

Dilchasp observations:

- **Sirf parity maayne rakhti hai.** Even entries sawaal ko dikhti hi nahi. Har entry ko "odd ya even" me ghataane se problem ginti ki problem ban jaati hai.
- **Invariant NO deta hai.** Hisson ki parities hamesha jodkar poore ki parity deti hain, kaat jo bhi ho. Isi liye NO bina search ke prove hota hai.
- **"Baaki sab aakhri hisse me" ek standard construction hai.** Ye tab kaam karta hai jab aakhri hissa alag se check kar sako, aur wo check gayab condition deta hai.
- **Negative remainders language ki detail hain.** Python ka `%` divisor ka sign follow karta hai; C, C++, Java aur JavaScript dividend ka.
- **YES/NO ka jawab unique hai, binding nahi.** Checker ko property test karni hai, aur tumhara stress test brute force se sirf YES/NO shabd compare kare.

Humne kaise test kiya:

- Brute force ne, cuts ka har set try karke, har chhota ledger check kiya.
- Aise ledgers jinki saari odd entries negative hain, jo `x % 2 == 1` pakadte hain.
- `c = k`, barabar parity ke saath `c > k`, doosri parity ke saath `c > k`, aur `c < k`.
- Bina odd entry wale ledgers, aur aise jinki ekmaatra odd entry aakhri page par hai.
- `k = 1` aur `k = n`, 2 extremes, 10^5 pages tak.
- 10^5 pages, `k = 3` aur galat parity wale ledgers, jo cut search ko phaila dete hain.

Aam galtiyan:

- C++, Java ya JavaScript me `x % 2 == 1` test karna.
- `c == k` maangna.
- Parity test bhoolna aur aisa YES print karna jiski aakhri booklet even ho.
- Aakhri booklet ko page `n` ki jagah `k`-vi odd entry par khatam karna.
- Saare cut points search karna, jo exponential hai.

Is chapter ki related problems: `k-distinct-gaps-order` (checker ke saath ek aur print-any construction), `spaced-ones-string` (`k` ones wali binary string jisme koi 2 adjacent nahi, jahan ek ginti ki seema -1 decide karti hai) aur `runs-binary-string` (di gayi badlaav ginti wali binary string, phir se counts se seemayein).

Interview follow-ups:

- **Agar har booklet ka total even hona chahiye?** Tab har booklet ko odd entries ki even ginti chahiye, to `c` even hona chahiye, par ye kaafi nahi: `k = 2` ke saath `1 1` me `c = 2` hai aur phir bhi fail hota hai. Booklet `j` `r[j]` par khatam hoti hai, aur uska total tabhi even hai jab `r[j - 1]` aur `r[j]` par prefix parities barabar hon. To ends aise pages hone chahiye jahan prefix sum even ho, aur sawaal ban jaata hai: kya `n` se pehle even prefix sum wale kam se kam `k - 1` pages hain, aur poora sum even hai? Ise poora sochna achhi exercise hai.
- **Agar booklets ka contiguous hona zaroori na ho (koi bhi pages saath ja sakte hain)?** Tab sirf ginti maayne rakhti hai: wahi 2 tests, `c ≥ k` aur `c ≡ k (mod 2)`, plus `n ≥ k`.
- **Agar sabse zyada booklets chahiye?** `c ≥ 1` ke saath jawab `k = c` hai: har booklet me 1 odd entry, aur `c - c = 0` even hai. `c = 0` ke saath kisi bhi `k` ke liye binding nahi.
- **Agar sawaalon ke beech entries badlein?** Odd entries ki ginti aur odd entries ki positions ek ordered set me rakho; har badlaav dono ko O(log n) me update karta hai.

**Revision card:** jod ki parity = odd terms ki ginti ki parity; `c` = odd entries; YES tabhi jab `c ≥ k` aur `c - k` even; ends = pehle `k - 1` odd pages, phir `n`; `x % 2 != 0` test karo; O(n).

**Jab construction ek hi property wale bahut se hisse maange, dhoondho ki hisse jodne par kya bachta hai: wo NO deta hai, aur "ek baar me 1 chhota hissa, baaki aakhir me" aam taur par YES deta hai.**
