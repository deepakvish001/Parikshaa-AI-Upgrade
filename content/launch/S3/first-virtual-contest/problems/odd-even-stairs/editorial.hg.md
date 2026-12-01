## Samasya

**`t` tests hain. Har ek me ek bachcha seedhiyon ke neeche (step 0) khada hai aur theek `k` jumps lagata hai, har jump theek 1 step ya theek 3 steps upar jaata hai. Agar bachcha theek step `n` par khatm ho sakta hai to YES print karo, warna NO.**

```
Input:
5
5 3
9 3
2 4
7 1
10 6

Output:
YES
YES
NO
NO
YES
```

3 jumps me step 5: 1 + 1 + 3. 3 jumps me step 9: 3 + 3 + 3. 4 jumps me step 2 namumkin hai: 1 ke 4 jumps bhi step 4 tak pahuncha dete hain. 1 jump me step 7 namumkin hai: sabse lamba akela jump 3 hai. 6 jumps me step 10: 1 + 1 + 1 + 1 + 3 + 3.

## Samasya samjho

Kahaani: Palitana ke ek mandir mele me bachche lambi pathar ki seedhiyon par ek khel khelte hain. Bachche ko theek `k` jumps lagaane hote hain, aur har jump 1 step ya 3 steps ka hota hai, kabhi 2 ka nahi. Bachcha tab jeetta hai jab theek step `n` par utre. Har jodi `n`, `k` ke liye organisers pehle se jaanna chahte hain ki jeet mumkin bhi hai ya nahi.

Kahaani ke bina: kya `n` ko theek `k` numbers ke sum ki tarah likha ja sakta hai, jahan har number 1 ya 3 ho?

Statement waise padho jaise contest me padhte, phrase dar phrase.

- **"Exactly `k` jumps".** "At most" nahi. Bachcha jaldi ruk nahi sakta, aur ek extra jump nahi jod sakta.
- **"Exactly 1 step or exactly 3 steps".** Dono sizes odd hain. Ye shabd "odd" pehla ishaara hai, aur title me bhi hai.
- **"End exactly on step `n`".** Step `n` se aage jaakar waapas aana mumkin nahi: jumps sirf upar jaate hain.
- **YES ya NO kisi bhi case me.** Checker `YES`, `Yes` aur `yes` maanta hai. Line par aur kuch nahi maanta.
- **`1 ≤ n, k ≤ 10^9`, `t ≤ 10^4`.** Hum jumps simulate nahi kar sakte, aur har test ke liye `k` tak loop bhi nahi: 10^4 tests guna 10^9 matlab 10^13 steps. Har test ka jawab O(1) me chahiye.
- **`3k` 3 · 10^9 tak ja sakta hai.** `n` aur `k` dono 32-bit `int` me aa jaate hain. Number `3k`, agar tum use nikaalo, nahi aata.

To poori problem ek saaf formula dhoondhne ki hai, aur phir use bina overflow ke nikaalne ki.

Hal ka dhaancha:

```
read t -> for each test: read n, k -> check 1 condition -> print YES or NO
```

## Hal tak pahuncho

> **Note:** Set B, problem B1. Suggested time: 8 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Set ki pehli problem aksar 1 fact notice karne ki hoti hai, bahut code likhne ki nahi. Wo fact dhoondhne ka sabse tez tareeka hai chhote cases haath se try karna aur pattern dhoondhna.

`k = 3` fix karo aur 3 jumps lagaane ka har tareeka likho:

```
1 + 1 + 1 = 3
1 + 1 + 3 = 5   (and its orders)
1 + 3 + 3 = 7   (and its orders)
3 + 3 + 3 = 9
```

To 3 jumps se bachcha steps 3, 5, 7 aur 9 tak pahunch sakta hai, aur kahin nahi. Jumps ka order kabhi maayne nahi rakhta, sirf ye ki unme se kitne 3 hain.

**Example 1:** `n = 5`, `k = 3` → YES.

**Kyun ye example?** Ye sabse chhota case hai jisme dono jump sizes chahiye. 1 ke 3 jumps 3 dete hain, 2 steps kam. 1 jump ko 1 se 3 me badalna theek 2 steps jodta hai, aur 5 deta hai. Ye "1 jump badlo, 2 steps pao" wala kadam hi poora idea hai.

Chalo ise sateek banate hain. Maan lo bachcha 3 ke `m` jumps aur 1 ke `k - m` jumps lagata hai. Total hai:

```
n = (k - m) · 1 + m · 3 = k + 2m
```

Yahan `m` 0 se `k` tak koi bhi poora number ho sakta hai: koi 3 nahi, ya saare 3, ya beech me kuch bhi. To pahunchne layak steps hain `k`, `k + 2`, `k + 4`, ..., `k + 2k = 3k`.

Isse `n` par 2 shartein milti hain, aur dono chahiye:

1. **Range:** `k ≤ n ≤ 3k`. Sabse neecha pahunchne layak step `k` hai (saare 1s), aur sabse uncha `3k` (saare 3s).
2. **Parity:** `n - k` even hai. Har pahunchne layak step `k` plus ek even number hai, to `n` aur `k` dono even ya dono odd hone chahiye.

Aur 2 saath me kaafi hain. Agar `k ≤ n ≤ 3k` aur `n - k` even hai, to `m = (n - k) / 2` lo. Tab `m` poora number hai, `m ≥ 0` kyunki `n ≥ k`, aur `m ≤ k` kyunki `n ≤ 3k`. 3 ke `m` jumps aur baaki 1 ke jumps lagao, aur bachcha `k + 2m = n` par utarta hai. To jawab theek tab YES hai jab dono shartein sahi hon.

**Example 2:** `n = 2`, `k = 4` → NO.

**Kyun ye example?** Yahan `n - k = -2`, jo even hai. Akela parity test YES kehta. Par kam se kam 1 step wale 4 jumps kam se kam step 4 tak pahunchte hain. Bachcha kuch bhi kare, step 2 ke aage nikal jaata hai. Range test ise pakadta hai: `n < k`.

**Example 3:** `n = 7`, `k = 1` → NO.

**Kyun ye example?** Phir `n - k = 6` even hai, aur phir akeli parity YES kehti. Par 1 jump zyaada se zyaada 3 steps cover karta hai, to step 7 bahut door hai. Range test ise pakadta hai: `n > 3k`.

**Example 4:** `n = 6`, `k = 3` → NO.

**Kyun ye example?** Ye range ke andar hai: 3 ≤ 6 ≤ 9. Akela range test YES kehta. Par `n - k = 3` odd hai. Upar ki list se, 3 jumps 3, 5, 7 ya 9 tak pahunchte hain, kabhi 6 nahi. Har jump odd hai, aur 3 odd numbers ka jod hamesha odd hota hai. Parity test ise pakadta hai. Samples me aisa koi case nahi hai, to tumhe khud sochna padega.

**Parity dekhne ka doosra tareeka.** Ek pal ke liye 3-jumps bhool jaao aur sirf odd aur even dekho. Har jump odd hai. Odd ginti ke odd jumps ka total odd hota hai, aur even ginti ke odd jumps ka total even. To `k` jumps ke baad bachcha aise step par khada hai jiski parity `k` jaisi hai. Is argument ko formula `k + 2m` ki bilkul zaroorat nahi, aur contest me parity wali shart pakadne ka ye aksar sabse tez tareeka hai: poocho ki har akela kadam "odd ya even" ke saath kya karta hai, aur kya wo kabhi badalta hai.

Range ke liye chaalaaki nahi chahiye: har jump kam se kam 1 aur zyaada se zyaada 3 steps ka hai, to `k` jumps kam se kam `k` aur zyaada se zyaada `3k` steps cover karte hain.

Kisi bhi code se pehle edge cases:

- `n = k`: saare jumps 1s hain. Hamesha YES.
- `n = 3k`: saare jumps 3s hain. Hamesha YES.
- `n = 3k + 1` ya `n = 3k + 2`: top ke theek aage. NO.
- `n = k - 1`: bottom ke theek neeche. NO. Yahan parity bhi galat hai, to sirf-parity check bhi is 1 ko sahi pakadta hai.
- `k = 1`: sirf steps 1 aur 3 tak pahuncha ja sakta hai.
- `k` 10^9 ke paas: `3k` 3 · 10^9 ke paas.

### Brute force

Pehla idea hai simulate karna: 0, 1, 2, ... jumps ke baad pahunchne layak steps ka set rakho, har baar set ke har step me 1 ya 3 jodte hue.

```
steps = {0}
repeat k times:
    steps = {s + 1 for s in steps} ∪ {s + 3 for s in steps}
answer = YES if n in steps else NO
```

Ye seedha sahi hai, aur chhote tests par hamara checker yahi tha. Par `j` jumps ke baad set me `j + 1` steps hote hain, to kaam `k^2` ki tarah badhta hai. `k = 10^9` ke saath ye kabhi khatm nahi hota.

Ek behtar brute force 3-jumps ki har ginti `m` 0 se `k` tak try karta hai, aur check karta hai ki `k + 2m = n` hai ya nahi. Ye har test par `k + 1` checks hain: O(`k`). Phir bhi `k = 10^9` wale `t = 10^4` tests matlab 10^13 checks. Bahut dheema.

Upar ka formula us loop ki jagah leta hai: har `m` try karne ki jagah hum wo akela `m` nikaalte hain jo chal sakta hai, `(n - k) / 2`, aur check karte hain ki wo 0 aur `k` ke beech ka poora number hai.

### Optimal

Har test ka jawab, 1 line me:

```
YES if k <= n <= 3k and (n - k) is even, else NO
```

Hum ise `3k` nikaale bina likh sakte hain, jo overflow ka khatra bhi hata deta hai:

```
extra = n - k                 # steps gained by 3-jumps, 2 per 3-jump
YES if extra >= 0 and extra is even and extra / 2 <= k
```

`extra / 2` 3-jumps ki ginti hai, `m`. 3 checks kehte hain: `m` negative nahi, `m` poora number hai, aur `m` jumps ki ginti se zyaada nahi. Ye upar wala proof hai, seedha code me badla hua.

Chalo samples ko isse chalate hain:

```
n    k    extra   even?   extra/2 <= k?   answer
5    3    2       yes     1 <= 3          YES
9    3    6       yes     3 <= 3          YES
2    4    -2      -       (extra < 0)     NO
7    1    6       yes     3 <= 1 no       NO
10   6    4       yes     2 <= 6          YES
```

Saare 5 expected output se milte hain.

**Galat mod 1: sirf parity check karna.** Title "odd-even" kehta hai, dono jump sizes odd hain, aur parity wala argument poori trick jaisa lagta hai. To "YES agar `n - k` even hai" likhne ka mann karta hai. **Lekin ye galat jawab deta hai!** Sample test `2 4` par ye YES print karta hai, kyunki `2 - 4 = -2` even hai, jabki 4 jumps kabhi step 2 par nahi utar sakte. `7 1` par ye YES print karta hai, jabki 1 jump zyaada se zyaada step 3 tak pahunchta hai. Parity zaroori shart hai, kaafi nahi. Samples is version ko pakad lete hain, jo achchi baat hai: submit se pehle hamesha samples chalao.

**Galat mod 2: sirf range check karna.** Ulti galti: "bachcha `k` se `3k` tak kahin bhi pahunch sakta hai, to YES agar `k ≤ n ≤ 3k`". Ye bhool jaata hai ki pahunchne layak steps 2 ke kadam se badhte hain, 1 ke kadam se nahi. `6 3` par ye YES print karta hai, par 3 odd jumps ka jod hamesha odd hota hai. Ye version dono samples pass karta hai, kyunki samples me galat parity wala koi range ke andar ka case nahi. Ye hidden tests par fail hota hai, jo aise cases se bhare hain. Isiliye chhote cases ka 2 minute ka haath se check, jaise upar `k = 3` ki list, time ke dabaav me bhi faayde ka hai.

**Galat mod 3: `int` me `3 * k` nikaalna.** C++ me `int n, k; ... n <= 3 * k` bekhatra lagta hai, kyunki `n` aur `k` har ek `int` me aata hai. Par `3 * k` bhi `int` me hi nikalta hai. `k > 715827882` ke liye `3k` 2147483647 paar kar jaata hai. C++ me ye signed overflow hai, jo undefined behaviour hai; practice me ye ghoom kar negative number ban jaata hai, test `n <= 3 * k` fail hota hai, aur program `n = 10^9`, `k = 8 · 10^8` jaise case par NO print karta hai, jahan sahi jawab YES hai (`n - k = 2 · 10^8`, to 3 ke 10^8 jumps aur 1 ke 7 · 10^8 jumps). Java me wahi expression language ke rules se ghoomta hai, wahi nateeje ke saath.

3 saaf fixes hain. C++ me `n` aur `k` ko `long long` me ya Java me `long` me padho. Ya C++ me `3LL * k` aur Java me `3L * k` likho, taaki product 64 bits me nikle. Ya product se poori tarah bacho, jaise hamara reference `(n - k) / 2 <= k` check karke karta hai: us check ka har number 10^9 se neeche rehta hai.

> **Note:** "Har value `int` me aati hai" ka matlab "har expression `int` me aata hai" nahi. Submit se pehle apni condition ka har guna aur har jod dekho, aur poocho ki sabse bade input par wo kitna bada ho sakta hai.

**Galat mod 4: galat format me print karna.** Statement YES aur NO kisi bhi letter case me maanta hai, to `Yes` theek hai. Par `YES.` ya `Possible` nahi, aur `1` aur `0` print karna bhi nahi. Shabd statement se copy karo.

**C++.** `t` padho, phir har test ke liye `n` aur `k` `long long` me padho. `extra = n - k` aur 3 checks nikaalo. `"YES\n"` ya `"NO\n"` 1 output string me jodo aur ek baar print karo. 10^4 tests ke saath I/O ki speed zyaada maayne nahi rakhti, par aadat achchi hai.

**Java.** `StringTokenizer` ke saath `BufferedReader`, `n` aur `k` ke liye `Long.parseLong`, aur output ke liye 1 `StringBuilder`. Agar `n` aur `k` `int` me rakho, to `3L * k` likho.

**Python.** Integers kabhi overflow nahi hote, to `n <= 3 * k` safe hai. Dhyaan do ki Python me `-2 % 2` 0 hai, to akela parity check `2 4` ko bhi galat accept karta: range check phir bhi chahiye. Saare tokens ek saath `sys.stdin.buffer.read().split()` se padho.

## Code likho

Type karne se pehle check karo:

- Kya condition range aur parity dono test karti hai?
- Kya `n < k` sambhala gaya? `extra = n - k` ke saath wo `extra < 0` hai.
- Kya 32 bits me kuch aisa nahi nikalta jo 2147483647 paar kar sake?
- Kya shabd theek YES aur NO hain?

[[code-tabs]]

Saare 5 versions `extra = n - k` nikaalte hain aur theek tab YES kehte hain jab `extra` negative nahi, even hai, aur uska aadha zyaada se zyaada `k` hai. Aadha `extra / 2` 3-jumps ki ginti hai. C, C++ aur Java me values 64-bit hain, to seedha `3k` nikaalne wala version bhi safe hota. Jawab 1 string me jaate hain jo ek baar print hoti hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:stairs-dry-run]]

Test 1 `5 3` hai: `extra = 2`, even, aur 3 ka 1 jump 3 jumps se zyaada nahi, to YES. Test 2 `9 3` hai: `extra = 6`, to 3 ke 3 jumps, jo saare 3 jumps le lete hain: YES. Test 3 `2 4` hai: `extra = -2`, negative, to turant NO. Test 4 `7 1` hai: `extra = 6` ko 3 ke 3 jumps chahiye, par sirf 1 jump hai: NO. Test 5 `10 6` hai: `extra = 4`, 3 ke 2 jumps aur 1 ke 4 jumps: YES.

Edge cases haath se:

- `1 1`: `extra = 0`, YES: 1 ka ek akela jump.
- `3 1`: `extra = 2`, 3 ka 1 jump: YES.
- `2 1`: `extra = 1`, odd: NO.
- `6 3`: `extra = 3`, odd: NO. Sirf-range version YES kehta hai.
- `1000000000 800000000`: `extra = 2 · 10^8`, aadha 10^8 ≤ 8 · 10^8: YES. `int` version NO kehta hai.
- `1000000000 333333333`: `3k = 999999999 < n`. `extra = 666666667`, odd: dono tarah NO.

Phir chhoti values par set simulation ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 300 match hue. Chhota generator `n` aur `k` 1 se 30 tak chunta hai, to NO ke saare 4 tarah ke cases aksar aate hain: range ke neeche, range ke upar, aur range ke andar galat parity.

> **Note:** Chhote numbers wala stress test formula check karta hai, overflow nahi. 10^9 ke paas `k` aur sahi parity wala 1 haath se bana test jodo, jahan jawab YES hai. Agar tumhara program wahan NO print kare, to `int` product dhoondho.

**Time complexity:** har test O(1), kul O(`t`).

**Space complexity:** output ke alawa O(1).

Dilchasp baatein:

- **1 jump badalne se total ek fixed amount se badalta hai.** Yahan 1 ka 3 banta hai aur total 2 se badhta hai. Wahi 1 fact parity wali shart aur range dono deta hai.
- **Zaroori kaafi nahi hota.** Akeli parity aur akeli range dono kuch tests pass karti hain. Sirf saath me wo pahunchne layak steps ko theek-theek batati hain.
- **Condition ko dobara likhna overflow hata sakta hai.** `n ≥ k` ke liye `n <= 3k` aur `(n - k) / 2 <= k` ek hi baat kehte hain, par doosra kabhi `n` se bada number nahi banata.

Humne kaise test kiya:

- Set simulation ne 300 chhote random inputs check kiye.
- `k..3k` ke andar par galat parity wale `n` ke hidden tests sirf-range check pakadte hain.
- Sahi parity ke saath `n < k` ya `n > 3k` wale tests sirf-parity check pakadte hain.
- 7.2 · 10^8 se upar `k` wale tests `int` me `3 * k` pakadte hain.
- Seemaon `k - 1`, `k`, `k + 1`, `3k - 1`, `3k`, `3k + 1` aur `3k + 2` par tests off-by-one galtiyaan pakadte hain.

Aam galtiyaan:

- Sirf parity check karna.
- Sirf range check karna.
- 32 bits me `3 * k` nikaalna.
- Case `n < k` bhool jaana.
- YES ya NO ke alawa kuch print karna.

**Live contest me penalty dilane wali sabse sambhav galti: sirf-range check.** Ye dono samples pass karta hai, sunne me theek lagta hai, aur contest ke pehle minutes me type karna tez hai. Verdict `6 3` jaise hidden test par wrong answer aata hai. `k = 3` ke 4 pahunchne layak steps likhne me 1 minute lagta hai aur gaps turant dikh jaate hain.

Is set ki related problems: `run-length-check` (problem B2) aur `halve-the-largest` (problem B5).

Interview follow-ups:

- **Agar jumps 1 ya 4 steps ke ho sakein to?** 1 ko 4 se badalna 3 jodta hai. To `n` tak theek tab pahuncha ja sakta hai jab `k ≤ n ≤ 4k` aur `n - k` 3 se divisible ho. Yahi argument kisi bhi 2 jump sizes `a < b` ke liye chalta hai: `n = ak + (b - a)m` jahan `0 ≤ m ≤ k`.
- **Agar bachche ko har jump size kam se kam ek baar use karna ho to?** Tab 3-jumps ki ginti `m` 1 se `k - 1` tak chalti hai, 0 se `k` tak nahi. Steps `k + 2` se `3k - 2` tak ho jaate hain, ab bhi `n - k` even ke saath, aur `k = 1` ke liye jawab hamesha NO hai.
- **Agar jumps bhi print karne hon to?** 3 ke `m = (n - k) / 2` jumps aur uske baad 1 ke `k - m` jumps print karo. `k` 10^9 tak hone par wo output bahut bada hoga, to asli problem sirf `m` maangti.

**Revision card:** 1 ya 3 ke `k` jumps theek steps `k, k + 2, ..., 3k` tak pahunchte hain: `n = k + 2m` jahan `0 ≤ m ≤ k`. Jawab YES tabhi jab `n - k` even ho, negative na ho, aur `(n - k) / 2 ≤ k`. O(1). Jaal: sirf parity, sirf range, `int` me `3 * k`.

**Sabse chhote cases haath se try karo, dhoondho ki 1 badlaav kya badalta hai, aur range aur parity dono check karo, 64 bits me.**
