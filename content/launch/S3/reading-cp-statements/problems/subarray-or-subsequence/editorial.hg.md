## Samasya

**`t` test cases hain. Har ek me 2 arrays milte hain, `n` length ka `a` aur `m` length ka `b`. Agar `b` `a` me padosiyon ke ek block ki tarah aata hai to `SUBARRAY` print karo, warna agar `b` `a` ke kuch elements kaat kar aur order rakh kar ban sakta hai to `SUBSEQUENCE`, aur warna `NEITHER`.**

```
Input:
3
6 3
5 8 2 9 2 7
8 2 9
6 3
5 8 2 9 2 7
5 9 7
6 3
5 8 2 9 2 7
9 8 2

Output:
SUBARRAY
SUBSEQUENCE
NEITHER
```

`8 2 9` `a` me positions 2, 3 aur 4 par hai, saath-saath. `5 9 7` `a` me isi order me hai, par beech me gaps ke saath. `9 8 2` ke saare codes `a` me hain, par wahan 8 9 se pehle aata hai, isliye order galat hai.

## Samasya samjho

**Statement padhna.** Is poori problem ko 2 shabd tay karte hain: **subarray** aur **subsequence**. Ye ek jaise sunaai dete hain, aksar mix ho jaate hain, aur statement dono ki definition deta hai. Ek teesra shabd, **otherwise**, tay karta hai ki jab 2 jawab sach hon to kaunsa jeete. Phir limits batati hain ki code kitna simple ho sakta hai.

Kahaani Jaipur ki ek shaadi me band ki hai. Band ka log `a` song codes ko usi order me likhta hai jisme wo bajaaye gaye. Ek mehmaan ko `m` codes yaad hain, `b`, usi order me jisme usne sune. Kahaani chhodo aur task rakho: 2 sequences compare karo.

Ye 2 definitions, saral shabdon me:

- **Subarray.** `b` `a` ka subarray hai agar wo `a` me padosiyon ke 1 block ki tarah aata hai: kisi start `i` ke liye `b_1 = a_i`, `b_2 = a_(i+1)`, ..., `b_m = a_(i+m-1)`. Tum `a` ke sirf 2 siron se elements kaat sakte ho, beech se kabhi nahi.
- **Subsequence.** `b` `a` ka subsequence hai agar tum `a` ke kuch elements kahin se bhi kaat sako, aur jo bache wo theek `b` ho, **usi order me**. Gaps allowed hain. Order badalna nahi.

Definitions se, har subarray ek subsequence bhi hai: padosiyon ka block "kuch elements kaato" ka ek khaas case hai. To jo `b` block hai, uske liye dono jawab sach hain. Statement ise **otherwise** se suljhaata hai: block hai to `SUBARRAY` print karo; **otherwise** subsequence hai to `SUBSEQUENCE`; **otherwise** `NEITHER`. 3 checks ka order task ka hissa hai.

Ab limits:

- `t` 1000 tak hai, aur input me `t` alag sawaal hain.
- `1 ≤ m ≤ n ≤ 5000`, aur saare tests ka `n` milakar zyaada se zyaada 5000 hai. To saare arrays milkar chhote hain.
- Codes 1 se 10^9 tak hain. Ye `int` me aa jaate hain. Hum codes ko sirf barabari ke liye compare karte hain; kabhi jodte nahi.

Limits kya allow karti hain? Block ke har start `i` ko check karna har start par `m` comparisons leta hai, to har test me zyaada se zyaada `(n - m + 1) · m`. Ye tab sabse bada hai jab `m` lagbhag `n / 2` ho: lagbhag 2500 · 2501, kareeb 6.25·10^6. Kyunki `n` ka sum 5000 hai, poore input ke liye yahi worst case hai. 1 second ke liye 6.25·10^6 comparisons kuch bhi nahi. To simple double loop theek wahi hai jiska limits nyota deti hain. Koi chaalaak string algorithm nahi chahiye.

Har galat solution ke peeche ki galat padhaai ye hai:

- "Subsequence" ko "padosiyon ka block" padhna, subarray jaisa hi.
- "Subsequence" ko "`b` ka har code `a` me kahin hai" padhna, "usi order me" bhool kar.
- 3 jawabon ko alag-alag checks ki list padhna, aur pehle "subsequence?" poochhna.
- "Block ki tarah aata hai" ko "wahan se shuru hota hai jahan `b_1` `a` me pehli baar aata hai" padhna.

> **Note:** Contest statements apne shabdon ki definition isliye dete hain kyunki shabd aasaani se confuse hote hain. Jab statement me kisi shabd ki definition ho, to definition padho, shabd ki apni yaad nahi. Contest me "subsequence" kabhi "padosiyon ka tukda" nahi hota.

Hal ka dhaancha:

```
read t -> for each test: read a and b -> block? -> else in-order? -> print 1 word
```

## Hal tak pahuncho

Examples haath se karte hain, edge cases list karte hain, definitions se seedha brute force likhte hain, aur phir subsequence wala hissa tez banate hain.

**Example 1:** `a = 5 8 2 9 2 7`, `b = 8 2 9` → `SUBARRAY`.

**Kyun ye example?** Ye block wala case hai. Har start try karo: position 1 se block `5 8 2` hai, nahi. Position 2 se `8 2 9` hai, haan. Ye subsequence bhi hai, zaroor, aur isi wajah se checks ka order maayne rakhta hai: sahi jawab `SUBARRAY` hai.

**Example 2:** wahi `a`, `b = 5 9 7` → `SUBSEQUENCE`.

**Kyun ye example?** Koi block match nahi karta: kisi `5` ke theek baad `9` nahi aata. Par 5 rakho (position 1), 8 aur 2 chhodo, 9 rakho (position 4), 2 chhodo, 7 rakho (position 6). Jo bacha wo `5 9 7` hai, order me. Subsequence ke liye gaps theek hain.

**Example 3:** wahi `a`, `b = 9 8 2` → `NEITHER`.

**Kyun ye example?** `b` ka har code `a` me hai: 9, 8 aur 2 sab wahan hain. Par `a` me akela 9 position 4 par hai, aur akela 8 position 2 par, usse pehle. 9 lene ke baad hume aage ek 8 chahiye, aur wo nahi hai. Order definition ka hissa hai, aur ye example sirf order ki wajah se fail hota hai.

**Example 4:** `a = 3 1 3 3 4`, `b = 3 4` → `SUBARRAY`.

**Kyun ye example?** `a` ka pehla 3 1 ke baad aata hai, to wahan se shuru hone wala block fail hota hai. Par position 4 se shuru hone wala block `3 4` hai. Jo program sirf us pehli jagah ko try kare jahan `b_1` aata hai, wo yahan "block nahi" kehta hai.

Edge cases, kisi bhi code se pehle likhe hue:

- `n = m = 1`: `b` 1 code hai. `a_1` ke barabar matlab `SUBARRAY`, warna `NEITHER`. Ye akele `SUBSEQUENCE` kabhi nahi ho sakta: `a` me maujood 1 code hamesha ek block hai.
- `m = n`: ek hi mumkin block poora `a` hai, aur ek hi mumkin subsequence bhi khud `a` hai.
- Repeat codes, jaise `a = 1 2 1 2 1` aur `b = 1 1 1`: ek hi position do baar use nahi karni.
- `b` me `a` wale hi codes hain, par alag order me: `NEITHER`.

### Brute force

Definitions ko shabd-ba-shabd follow karo.

```
for each test:
    if some start i has a[i..i+m-1] == b: print SUBARRAY
    else if some choice of m positions p_1 < p_2 < ... < p_m has a[p_1..p_m] == b: print SUBSEQUENCE
    else: print NEITHER
```

Subarray wala hissa theek hai. Subsequence wala hissa `n` me se `m` positions ka har set try karta hai. Ye "n choose m" sets hain: `n = 40` aur `m = 20` par ye pehle hi lagbhag 1.4·10^11 hai. Ye saaf taur par sahi hai, par sirf tiny tests par kaam ka. Hum ise stress test ke checker ki tarah rakhte hain.

### Optimal

Subarray wala hissa waisa hi rehta hai: har start try karo, `m` codes tak compare karo, pehle mismatch par ruko. Limits ise allow karti hain, jaisa humne dekha.

Subsequence wale hisse ko ek idea chahiye. `a` me baayen se daayen chalo, aur `b` me 1 pointer `j` rakho: `b` ka agla code jo abhi bhi chahiye. Jab `a` ka current code `b_j` ke barabar ho, use lo aur `j` aage badhao. Jab `j` `m` tak pahunche, poora `b` order me mil gaya.

```
j = 0
for each code x of a, from left to right:
    if j < m and x == b[j]: j = j + 1
b is a subsequence if j == m
```

**Pehla match lena hamesha safe kyun hai?** Maan lo `b` ek subsequence hai, kuch positions `p_1 < p_2 < ... < p_m` use karke. Hamari walk `b_1` ke liye wo **sabse pehli** position `q_1` leti hai jahan `b_1` aata hai, to `q_1 ≤ p_1`. Phir wo `q_1` ke baad sabse pehla `b_2` leti hai. Kyunki `p_2` `p_1` ke baad hai, jo `q_1` par ya uske baad hai, position `p_2` ek candidate hai, to hamara `q_2 ≤ p_2`. Yahi kadam har code ke liye dohraata hai: hamari position doosri wali se kabhi baad me nahi hoti. To hamari walk doosre choice se pehle `a` khatam nahi karti, aur saare `m` codes dhoondh leti hai. Code ko jitna jaldi ho sake lena baaki ke liye sirf zyaada `a` chhodta hai. Ise greedy choice kehte hain, aur yahan ye hamesha sahi hai.

Walk `a` ko ek baar padhti hai, to iska kharcha `n` steps hai. Block check ke saath, har test zyaada se zyaada lagbhag `(n - m + 1) · m + n` leta hai.

Example 2 par: `j` ko 5 chahiye, aur `a_1 = 5`, lo. Ab `j` ko 9 chahiye: 8 chhodo, 2 chhodo, 9 lo. Ab `j` ko 7 chahiye: 2 chhodo, 7 lo. `j = 3 = m`, to `SUBSEQUENCE`. Example 3 par: hume 9 chahiye; 5, 8, 2 chhodo; 9 lo. Ab hume 8 chahiye, aur sirf `2 7` bacha hai. `j` 1 par ruk jaata hai, to `NEITHER`.

**Galat mod 1: subsequence ek block hai.** Bahut log "subsequence" pehli baar roz ki English se seekhte hain, jahan ye "sequence ka ek hissa" jaisa lagta hai. To wo subsequence check aise likhte hain: "`b_1` dhoondho, phir agle codes uske theek baad aane chahiye". Ye phir se subarray check hai. Example 2 par ye position 1 par 5 paata hai, 9 ki jagah 8 dekhta hai, aur haar maan leta hai. Ye `SUBSEQUENCE` ki jagah `NEITHER` print karta hai. Asal me ye program kabhi `SUBSEQUENCE` print hi nahi kar sakta, kyunki jab bhi iska doosra check pass hota hai, pehla pehle hi pass ho chuka hota hai.

**Galat mod 2: codes check karo, order nahi.** Ek aur jaldi wala idea: "`b` subsequence hai agar `b` ka har code `a` me hai, utni baar jitna `b` ko chahiye". `a` ke codes gino, `b` ke codes gino, compare karo. **Lekin ye galat jawab deta hai!** Example 3 par saare 3 codes 9, 8 aur 2 `a` me hain, to ye `SUBSEQUENCE` print karta hai. Asli jawab `NEITHER` hai, kyunki `a` me 8 9 se pehle aata hai. Ginti 2 shabd "same order" bhool jaati hai, aur wahi 2 shabd definition hain.

**Galat mod 3: sawaal galat order me poochho.** Yahan dono checks sahi hain, par code pehle "kya ye subsequence hai?" poochhta hai. Kyunki har block ek subsequence bhi hai, har `SUBARRAY` case pehle sawaal me pakda jaata hai aur `SUBSEQUENCE` print hota hai. Example 1 `SUBARRAY` ki jagah `SUBSEQUENCE` print karta hai. Statement ka "otherwise" ek order hai: sabse khaas jawab pehle aata hai.

**Galat mod 4: sirf pehla `b_1` try karo.** Block dhoondhne ke liye kuch code wo pehli position dhoondhta hai jahan `b_1` aata hai aur wahan se compare karta hai. Example 4 par wo position 1 hai, `3 1`, jo fail hota hai, aur program position 4 kabhi try nahi karta. Block `b_1` ki kisi bhi copy se shuru ho sakta hai, to har start try karna zaroori hai. (Sirf un starts ko try karna bhi theek hai jahan `a_i == b_1` ho, bas saare try karo.)

> **Note:** Jab statement jawabon ko "otherwise" ke saath list kare, to use theek usi order me `if / else if / else` banao. Agar 2 jawab dono sach ho sakte hain, to order specification ka hissa hai, style ki baat nahi.

**C++.** Codes `int` me aa jaate hain. `==` se compare karo. `ios::sync_with_stdio(false)` ke baad `cin` se padho aur jawab 1 `string` me rakho. Block check ke andar pehle mismatch par comparing band karo; isse aam kharcha worst case se bahut neeche rehta hai.

**Java.** `int[]` use karo, `ArrayList<Integer>` nahi: `Integer` objects ke saath `==` references compare karta hai, aur 127 se upar ke 2 barabar codes alag dikh sakte hain. Sirf values compare karne wali problem ke liye ye Java ka classic jaal hai. `BufferedReader` aur `StringTokenizer` se padho, aur jawab `StringBuilder` me jama karo.

**Python.** Slices compare karna, `a[i:i + m] == b`, C me chalta hai aur kaafi tez hai. Greedy walk `a` par ek simple `for` loop hai. Tokens ko ek baar `int` me badlo, ya byte strings seedhe compare karo: input me leading zeros nahi hain, to barabar strings ka matlab barabar codes.

## Code likho

Type karne se pehle plan ko statement se milao:

- Kya block check subsequence check se **pehle** hota hai?
- Kya block check 0 se `n - m` tak **har** start `i` try karta hai?
- Kya greedy walk order rakhti hai, `b` me 1 pointer ke saath jo sirf aage badhta hai?
- Kya jawabon ki spelling theek `SUBARRAY`, `SUBSEQUENCE` aur `NEITHER` hai?

[[code-tabs]]

Saare 5 versions har test ke liye wahi 3 steps karte hain. Pehla, starts `i` par ek loop `a[i..i+m-1]` ko `b` se compare karta hai aur pehle poore match par rukta hai. Doosra, sirf tab jab block nahi mila, pointer `j` ke saath `a` par 1 walk subsequence test karti hai. Teesra, jawab statement ke order me chuna jaata hai aur output me judta hai, jo end me ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain, `a = 5 8 2 9 2 7` ke baare me 3 sawaal.

[[visual:subseq-dry-run]]

Test 1 me block check positions 2 se 4 par `8 2 9` paata hai, to walk chhoot jaati hai aur jawab `SUBARRAY` hai. Test 2 me koi block match nahi karta, to walk chalti hai: wo 5 leti hai, phir 9, phir 7, aur `j` 3 tak pahunchta hai: `SUBSEQUENCE`. Test 3 me walk 9 leti hai aur phir kabhi 8 nahi dekhti, to `j` 1 par ruk jaata hai: `NEITHER`.

Ab step 2 ke edge cases, haath se:

- `a = 5`, `b = 5`: akela start match karta hai, `SUBARRAY`. `b = 6` ke saath: koi block nahi, walk kuch nahi leti, `NEITHER`.
- `a = 1 2 1 2 1`, `b = 1 1 1`: koi block nahi (lagaataar 2 ones nahi). Walk positions 1, 3 aur 5 leti hai: `SUBSEQUENCE`.
- `a = 1 2 3 4`, `b = 1 2 4 3`: koi block nahi. Walk 1, 2 aur 4 leti hai, phir 4 ke baad 3 chahiye: nahi hai. `NEITHER`.
- Example 4: position 1 wala start fail, position 4 wala start match: `SUBARRAY`.

Phir 1 se 3 tak ke codes wale tiny random inputs par brute force ke saamne stress test, jahan har jawab aksar aata hai:

```
for i in $(seq 1 200); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamara solution saare 200 inputs par brute force se mila. Har galat solution unme se kai par fail hua: jo pehle "subsequence?" poochhta hai wo 177 par fail hua, jo order ignore karta hai wo 67 par, jo sirf pehla `b_1` try karta hai wo 46 par, aur jo subsequence ko block maanta hai wo 31 par.

> **Note:** 1, 2 aur 3 jaise chhote codes repeats ko bahut aam banaate hain, aur ye bugs repeats me hi rehte hain: `b_1` ki doosri copy, lagaataar 2 barabar codes, wahi codes doosre order me. 10^9 tak ke codes wala stress test inhe lagbhag kabhi nahi banata.

**Time complexity:** har test O((`n` - `m` + 1) · `m` + `n`), poore input ke liye zyaada se zyaada lagbhag 6.25·10^6 comparisons, kyunki `n` ka sum zyaada se zyaada 5000 hai.

**Space complexity:** 2 arrays ke liye O(`n` + `m`).

Dilchasp baatein:

- **Har subarray ek subsequence hai, ulta nahi.** Isiliye statement ko "otherwise" chahiye, aur isiliye block check pehle aata hai.
- **Subsequences ke liye greedy safe hai.** `b` ke har code ko uski sabse pehli mumkin jagah par lena kabhi nuksaan nahi karta, "kabhi baad me nahi" waale argument se.
- **Limits algorithm chunti hain.** 5000 tak ka `n` ka sum kehta hai ki blocks ke liye double loop theek hai. 2·10^5 ke sum aur lambe blocks ke saath, double loop lagbhag 10^10 steps tak ja sakta hai, aur tumhe tez matching method chahiye hota, jaise prefix function ya hashing, jo course me aage aate hain.

Humne kaise test kiya:

- Definitions se seedhe bane brute force ne har tiny random input check kiya.
- `a` ke codes ki badle order wali copies "order ignore" pakadti hain.
- Aise blocks jinka pehla code pehle bhi aata hai, galat code ke saath, "sirf pehla `b_1`" pakadte hain.
- Saade blocks "subsequence pehle" pakadte hain.
- Gaps wale subsequences "subsequence matlab block" pakadte hain.
- `n = 5000` wala test, lagbhag saare 1s, aur `b = 1 1 ... 1 2`, kai windows ko lagbhag end tak match karwata hai.

Aam galtiyan:

- "Subsequence" ka roz wala matlab use karna.
- Ye check karna ki kaunse codes aate hain, unka order nahi.
- Sawaal galat order me poochhna.
- Block ke liye sirf 1 start try karna.
- Java me `Integer` objects ko `==` se compare karna.

Is chapter ki related problems: `is-it-a-permutation` (ek aur sateek shabd, apni definition ke saath) aur `smallest-after-one-swap` (jahan "lexicographically smallest" sab kuch tay karta hai).

Interview follow-ups:

- **Agar use hui positions bhi print karni hon?** Block ke liye start `i` print karo. Subsequence ke liye, har baar jab walk code le, index note karo; greedy positions ek valid jawab hain.
- **Agar wahi `a` ke saath kai sawaalon me `b` subsequence hona chahiye?** Har code ke liye `a` me uski positions ki sorted list rakho. Phir walk ka har kadam current ke baad agli position ke liye ek binary search hai: har sawaal O(`m log n`).
- **Agar `a` aur `b` ka longest common subsequence poochhein?** Wo ek alag, mushkil problem hai, O(`n · m`) me dynamic programming se hal hoti hai. Wahan greedy kaam nahi karta.

**Revision card:** subarray = padosiyon ka 1 block; subsequence = kuch bhi kaato, order rakho. Har subarray ek subsequence hai, to pehle block check karo. Blocks: har start try karo (limits allow karti hain). Subsequence: `b` me pointer ke saath 1 greedy walk, har code ko uski sabse pehli jagah par lo.

**Jab statement kisi shabd ki definition de, to uski definition use karo, aur jab wo "otherwise" kahe, to uska order rakho.**
