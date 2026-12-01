## Samasya

**2 rupees aur `k` rupees ke unlimited coins se theek `x` rupees jitne ho sake utne kam coins me do. Wo ginti print karo, ya `-1` agar `x` theek theek nahi diya ja sakta.**

```
Input:
5
10 3
7 4
1 5
11 5
8 2

Output:
4
-1
-1
4
4
```

`10 = 3 + 3 + 2 + 2` me 4 coins lagte hain. `7` 2 aur 4 se bilkul nahi banta. `1` dono coins se chhota hai. `11 = 5 + 2 + 2 + 2` me 4 coins lagte hain. `8 = 2 + 2 + 2 + 2` me 4 coins lagte hain.

## Samasya samjho

### Reading the statement

Task chhota hai aur arithmetic bhi chhota. Saari mushkil statement ke har allowed case ko padhne me hai, aur isme ki jab jawab na ho to wo kya print karne ko kehta hai.

- **"exactly `x`", "gives no change".** Hum zyaada nahi de sakte. 2 aur 4 ke coins se 7 ki fee `4 + 4 = 8` se nahi di ja sakti.
- **"as many coins of both kinds as he needs".** Coins unlimited hain. Sirf har tarah ke coins ki ginti hum chunte hain.
- **"print `-1` if `x` cannot be paid exactly".** Impossible case ka apna fixed output hai. Galat padhai hai 0 print karna ("wo koi coin use nahi karta") ya kuch bhi print na karna. Kyunki `x ≥ 1`, kam se kam 1 coin hamesha chahiye, to 0 kabhi sahi jawab nahi. Jo program impossible fee ke liye 0 print karta hai use Wrong Answer milta hai.
- **"`2 ≤ k ≤ 10^9`".** `k` even ya odd ho sakta hai, 2 ho sakta hai (tab dono coins same hain), aur `x` se bada ho sakta hai. Inme se har ek jawab badalta hai. Galat padhai hai sirf 1 tarah ka `k` sochna, jaise 5, aur ye maanna ki fail hone ka sirf 1 tareeka hai.
- **"`1 ≤ x ≤ 10^9`", "`t ≤ 10^4`".** `k`-coins ki har mumkin ginti try karna `k = 2` ke liye `x / 2` steps tak hai, yaani 1 test ke liye `5·10^8` steps, aur 10^4 tak tests hain. Hume formula chahiye: har test O(1).

> **Note:** Jab statement kahe "impossible ho to `-1` print karo", to ruko aur koi bhi code likhne se pehle har wo wajah list karo jisse task impossible ho sakta hai. Har wajah ko apna test chahiye. Unme se 1 chhoot jaana aisi problems par sabse aam Wrong Answer hai.

Ab apne shabdon me. Hum `q` chunte hain, `k`-coins ki ginti, aur `p`, 2-rupee coins ki ginti, jisme `2p + kq = x`, `p ≥ 0` aur `q ≥ 0`. Hume sabse chhota `p + q` chahiye. Agar aise `p` aur `q` nahi hain, to hum `-1` print karte hain.

Output ke sawaal:

- Kitni lines? `t`, har ek me 1 number.
- Kya jawab 0 ho sakta hai? Nahi, kyunki `x ≥ 1`.
- Kya jawab unique hai? Sabse chhoti ginti 1 number hai, chahe kai coin mix wahan pahunchein.

## Hal tak pahuncho

**Example 1:** `x = 10`, `k = 3` → `4`.

**Kyun ye example?** Seedha plan hai "jitne bade coins fit hon utne lo". Wo 3 ke 3 coins deta hai, aur 1 bachta hai, jise 2-rupee coins nahi de sakte. To greedy plan kehta hai "impossible". Par 3 ka 1 coin kam lene par bacha hua `10 − 6 = 4` hai, jo 2 ke 2 coins hain. Jawab `3 + 3 + 2 + 2` hai: 4 coins. Ye wo example hai jo dikhata hai ki greedy ko 1 kadam peeche lena padta hai.

**Example 2:** `x = 7`, `k = 4` → `-1`.

**Kyun ye example?** Dono coins even hain. Even numbers ka koi bhi sum even hota hai, aur 7 odd hai. To koi mix kaam nahi karta, ginti kuch bhi ho. Ye impossible ki pehli kism hai: **`k` even aur `x` odd**.

**Example 3:** `x = 1`, `k = 5` → `-1`.

**Kyun ye example?** Yahan `k` odd hai, to sirf parity kuch mana nahi karti: `5 + 2 + 2` odd 9 banata. Par 1 dono coins se chhota hai, aur hum zyaada nahi de sakte. Ye impossible ki doosri kism hai: **`k` odd, `x` odd, aur `x < k`**. Odd `x` ko `k`-coins ki odd ginti chahiye (2-rupee coins parity kabhi nahi badalte), to kam se kam `k` ka 1 coin, aur wo pehle hi `x` se zyaada hai. Sample 3 yahi `x = 5`, `k = 7` ke saath dikhata hai, `x = 9`, `k = 7` ke bagal me, jo `7 + 2` hai: 2 coins.

**Example 4:** `x = 8`, `k = 2` → `4`.

**Kyun ye example?** Jab `k = 2`, dono coins same hain. Even `x` ke liye jawab `x / 2` hai aur odd `x` ke liye `-1`. Ye check karta hai ki hamara formula galti se `k − 2` se divide nahi karta ya `k = 2` ko special nahi maanta.

Sample 2 me badi values hain. `x = 1000000000` aur `k = 999999999`: `k` ka 1 coin 1 bachata hai, jo odd hai. `k` ke 0 coins `10^9` bachate hain, jo 2 ke 500000000 coins hain. To jawab 500000000 hai, aur greedy plan galti se `-1` kehta hai. Aur `x = 999999999` ke saath `k = 1000000000`, `-1` hai: `k` even hai, `x` odd.

Edge cases, kisi bhi code se pehle list kiye hue:

- `x = 1`: hamesha `-1` (even `k` parity se fail hota hai, odd `k` 1 se bada hai).
- `x = k`: 1 coin.
- `x` odd, `k` odd, `x < k`: `-1`.
- `x` odd, `k` even: `-1`.
- `k = 2`: `x / 2` ya `-1`.
- `k > x` aur `x` even: sirf 2-rupee coins, `x / 2`.

### Brute force

`k`-coins ki har mumkin ginti try karo:

```
best = -1
for q = 0 .. x / k:
    rest = x - q * k
    if rest is even:
        coins = q + rest / 2
        if best == -1 or coins < best: best = coins
print best
```

Ye sahi hai: har valid mix me 0 se `x / k` tak koi `q` hai, aur us `q` ke liye 2-rupee coins tay hain. Ye `-1` bhi apne aap print karta hai, kyunki `best` `-1` se shuru hota hai aur tabhi badalta hai jab koi `q` kaam kare. Par `k = 2` aur `x = 10^9` ke liye loop `5·10^8` baar chalta hai, 10^4 me se 1 test me. Bahut slow. Ise hum checker ki tarah rakhte hain.

### Optimal

Chalo coins ki ginti ko formula ki tarah dekhte hain. `k` ke `q` coins ke saath bacha hua `x − qk` 2 ke `(x − qk) / 2` coins se diya jaata hai. To

```
coins(q) = q + (x - q*k) / 2 = (x - q*(k - 2)) / 2
```

Kyunki `k ≥ 2`, factor `k − 2` 0 ya usse zyaada hai. To **zyaada `k`-coins ka matlab kabhi kul zyaada coins nahi**: har extra `k`-coin 2 ke `k / 2` coins hataata hai aur 1 jodta hai. Hume sabse bada allowed `q` chahiye.

Kaunsa `q` allowed hai? 2 conditions: `q*k ≤ x` (zyaada nahi dena), aur `x − q*k` even (2-rupee coins sirf even bacha hua de sakte hain).

- **`k` even.** Tab har `q` ke liye `q*k` even hai, to bache hue ki parity `x` jaisi hai. Agar `x` odd hai, kuch kaam nahi karta: `-1`. Agar `x` even hai, har `q` kaam karta hai, aur sabse bada `x / k` hai (integer division).
- **`k` odd.** Tab `q*k` ki parity `q` jaisi hai, to bacha hua theek tab even hai jab `q` ki parity `x` jaisi ho. `q = x / k` se shuru karo. Agar uski parity galat hai, to `k` ka 1 coin kam lo: `q − 1` ki doosri parity hai. Agar isse `q = −1` ho jaata hai, to koi `q` kaam nahi karta: `x` odd hai aur `k` se chhota. `-1` print karo.

Dono cases 1 chhote code me aa jaate hain:

```
q = x / k
if (x - q*k) is odd: q = q - 1
rest = x - q*k
if q < 0 or rest is odd: print -1
else: print q + rest / 2
```

Even `k` ke liye peeche kadam madad nahi karta (bacha hua odd hi rehta hai), aur doosra check `-1` print karta hai. Odd `k` ke liye peeche kadam parity theek karta hai, aur `q < 0` chhote `x` ko pakadta hai.

Example 1 par: `q = 10 / 3 = 3`, bacha 1 odd hai, to `q = 2`, bacha 4, aur jawab `2 + 2 = 4` hai. Example 3 par: `q = 1 / 5 = 0`, bacha 1 odd hai, to `q = −1`: `-1` print karo. Example 2 par: `q = 7 / 4 = 1`, bacha 3 odd hai, to `q = 0`, bacha 7 abhi bhi odd hai: `-1` print karo.

1 kadam peeche kaafi kyun hai? Kyunki odd `k` ke liye `q` aur `q − 1` ki parities alag hain, to unme se ek ki parity hamesha sahi hoti hai. Aur `q − 2` ki parity `q` jaisi hoti, kam `k`-coins ke saath, to wo `q` se kabhi behtar nahi.

Ek chhoti table pattern ko aasaan dikhati hai. Yahan `k = 3`, aur `x` 1 se 9 tak chalta hai:

```
x      1   2   3   4   5   6   7   8   9
q      -   0   1   0   1   2   1   2   3
coins -1   1   1   2   2   2   3   3   3
```

Odd fees ko 3-coins ki odd ginti chahiye, aur even fees ko even ginti. Table me sirf `x = 1` fail hoti hai: wo odd hai, to use 3 ka kam se kam 1 coin chahiye, aur 3, 1 se zyaada hai. Baaki har fee kaam karti hai. `x = 4` dekho: `4 / 3 = 1` coin 3 ka 1 bachata hai, jo odd hai, to hum 3 ke 0 coins par peeche aate hain aur 2 ke 2 coins dete hain. `x = 7` dekho: 3 ke 2 coins 1 bachate hain, to hum 3 ke 1 coin aur bache hue 4 par peeche aate hain. Aisi table, haath se 2 minute me bani, brute force par bharosa karne se pehle use check karne ka bhi sabse achha tareeka hai.

**Galat mod 1: impossible par 0 print karo.** Likhne ka natural tareeka hai `ans = 0`, aur `ans` tabhi badlo jab fee di ja sake. **Lekin ye galat jawab deta hai!** Sample 1 par wo program `x = 7, k = 4` aur `x = 1, k = 5` ke liye `0` print karta hai. Statement `-1` maangta hai, aur checker exactly compare karta hai. "Impossible" wala sentence phir padho: wo bilkul output ka naam leta hai.

**Galat mod 2: impossible ki sirf 1 kism.** "Impossible matlab even coins ke saath odd fee": program sirf yahi check karta hai. `x = 1, k = 5` par wo aage badhta hai, `q`, `−1` ban jaata hai, aur wo `−1 + (1 + 5) / 2 = 2` print karta hai. Usne 1 rupee ki fee ke liye 2 coins gadh diye. Iska hamara Java version sample 1 par `2` aur sample 3 par `x = 5, k = 7` ke liye `5` print karta hai. Step 1 ki list ki dono wajahein code me honi chahiye.

**Galat mod 3: peeche kadam ke bina greedy.** `k` ke `x / k` coins lo, aur agar bacha odd hai, `-1` print karo. Ye even `k` ke liye sahi hai, aur odd `k` ke liye jab bhi bacha even nikle. Ye `x = 10, k = 3` par fail hota hai (`-1` print karta hai, jawab 4), `x = 11, k = 5` par (jawab 4), aur bade sample `x = 10^9, k = 999999999` par (jawab 500000000).

**Galat mod 4: har `q` try karo.** Brute force sahi hai par har test me `5·10^8` steps tak chahiye.

> **Note:** "Impossible" cases kam hi 1 case hote hain. Yahan 2 hain, 2 alag wajahon se: parity (`k` even, `x` odd) aur size (`k` odd, `x` odd, `x < k`). Code se pehle har wajah ko apne notes me apni line ki tarah likho, apne chhote example ke saath.

**C++.** Safe rehne ke liye `x` aur `k` ko `long long` me padho; `q*k ≤ x ≤ 10^9` to `int` me bhi aata hai, par `long long` ka kuch kharcha nahi. C++ me positive numbers par `/` floor division hai, jo hume chahiye. Negative number par `% 2` se savdhaan: C++ aur Java me `-1 % 2`, `-1` hai. Hamara code sirf `x − q*k` ka `% 2` leta hai, jo kabhi negative nahi, to `== 1` safe hai.

**Java.** Wahi `long` ke saath. Output ke liye `StringBuilder`.

**Python.** `x // k` floor division hai aur `% 2` hamesha 0 ya 1 hai, to code wahi hai.

## Code likho

Type karne se pehle checks:

- Kya impossible case bilkul `-1` print karta hai?
- Kya impossible ki dono wajahein cover hain (odd `x` ke saath even `k`, aur odd `x < k` ke saath odd `k`)?
- Kya bacha odd hone par code `k` ka 1 coin peeche jaata hai?
- Kya jawab `q + rest / 2` hai, sirf `rest / 2` nahi?
- Kya `k = 2` bina special case ke chalta hai?

[[code-tabs]]

C++ code `x` aur `k` padhta hai, `q = x / k` leta hai, bacha odd ho to ek baar peeche jaata hai, aur phir `-1` ya `q + rest / 2` print karta hai. Java aur Python codes line dar line wahi hain. Har ek 1 output buffer me har test ki 1 line jodta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: `10 3`, `7 4`, `1 5`, `11 5` aur `8 2`.

[[visual:coin-slot-dry-run]]

`10 3` ke liye plan 3 ke 2 coins aur bacha 4 hai: 4 coins. `7 4` ke liye peeche kadam ke baad bhi bacha odd rehta hai: `-1`. `1 5` ke liye peeche kadam `q = -1` banata hai: `-1`. `11 5` ke liye plan 5 ka 1 coin aur bacha 6 hai: 4 coins. `8 2` ke liye plan 2 ke 4 coins aur bacha 0 hai: 4 coins.

Edge cases ke haath ke checks:

- `x = 1, k = 2`: `q = 0`, bacha 1 odd, `q = -1`: `-1`.
- `x = 4, k = 7`: `q = 0`, bacha 4 even: 2 ke 2 coins.
- `x = 9, k = 7`: `q = 1`, bacha 2 even: `1 + 1 = 2` coins.
- `x = 5, k = 5`: `q = 1`, bacha 0: 1 coin.

Phir brute force ke saamne stress test, chhote `x` aur chhote `k` ke saath, taaki har case kai baar aaye:

```
for i in $(seq 1 300); do
  echo "$i 50 60 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Har input me 50 tests hain jinme `x` 60 tak aur `k` 2 se 12 tak hai. Reference saare 300 inputs par brute force se match hua. Humne ise har impossible kism ke akele 300 tests par bhi chalaya: saare 300 ne `-1` print kiya, jaise brute force ne.

> **Note:** Har impossible wajah ko apna generator mode do. Random test "odd `k` se chhoti odd `x`" ko kabhi kabhi hi chhoota hai; jo mode sirf wahi cases banata hai wo ek rare bug ko pakka bug bana deta hai.

Har galat program ko kaunsa verdict milta hai? Saare 3 ko sample 1 par Wrong Answer: 0 print karne wale ko `7 4` par, sirf parity wale ko `1 5` par, aur greedy ko `10 3` par. Hidden tests phir har jaal ko kai baar dohraate hain: har impossible kism ke hazaaron tests, aur odd `k` ke saath `10^9` ke paas fees.

**Time complexity:** har test O(1), kul O(t).

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Ginti `q` ka formula hai.** `coins = (x − q(k − 2)) / 2` turant dikhata hai ki zyaada bade coins kabhi bura nahi. Cost ko formula ki tarah likhna aksar khoj ko 1 choice me badal deta hai.
- **Parity lagbhag sab tay karti hai.** 2 ke coins bache hue ki parity kabhi nahi badalte, to sirf `q*k` ki parity maayne rakhti hai.
- **1 kadam peeche kaafi hai.** Odd `k` ke liye `q` aur `q − 1` dono parities cover karte hain.
- **Impossible ke 2 chehre hain.** Odd `x` ke saath even `k` parity ki deewar hai; odd `x < k` ke saath odd `k` size ki deewar hai.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya.
- Sirf odd `x` aur even `k` wala mode, aur sirf odd `x < k` aur odd `k` wala mode, har impossible wajah ko bulk me test karte hain.
- Chhote `k` ke saath aur `10^9` ke paas `k` ke saath `10^9` ke paas fees poore size par peeche kadam test karti hain.

Aam galtiyan:

- Impossible fee ke liye 0 print karna.
- Sirf parity wali wajah check karna.
- Peeche kadam ke bina greedy.
- Har `q` par loop.

Is chapter ki related problems: `any-valid-pair` (impossible case ke liye ek aur `-1`, par wahan wajah ye hai ki koi pair nahi) aur `at-most-k-flips` (ek aur statement jahan "at most" aur "exactly" alag jawab dete hain).

Interview follow-ups:

- **Agar coins `a` aur `b` hote, dono kuch bhi?** Tab `a·p + b·q = x` ko number theory chahiye: hal tabhi hai jab `gcd(a, b)`, `x` ko divide kare, aur sabse kam coins bade coin ki ginti ki zyaada se zyaada `a` values try karne se milte hain. 2-rupee coin hi hamare case ko simple banata hai.
- **Agar `k` ke sirf `m` coins hote?** `q = min(m, x / k)` lo aur parity galat ho to ek baar peeche jao.
- **Agar hume sabse zyaada coins chahiye hote?** Tab `q` jitna ho sake chhota hona chahiye: even `x` ke liye `q = 0`, aur odd `k` ke saath odd `x` ke liye `q = 1` (agar `k ≤ x`).

**Revision card:** `q = x / k`; agar `x − qk` odd hai, `q = q − 1`; agar `q < 0` ya `x − qk` abhi bhi odd hai, `-1` print karo; warna `q + (x − qk) / 2` print karo. Impossible ki 2 wajahein: odd `x` ke saath even `k`, odd `x < k` ke saath odd `k`. Kabhi 0 print mat karo.

**Code ki ek bhi line likhne se pehle har wo wajah list karo jisse jawab impossible ho sakta hai, har ek ko test do, aur tab bilkul wahi print karo jo statement maangta hai.**
