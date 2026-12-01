## Samasya

**Har test me 1, 2, ..., `n` kg ke weights hain. Har weight ko left pan ya right pan par rakho taaki left pan theek `d` kg bhaari ho. Left pan ke weights ki ginti aur wo weights print karo, ya `-1` agar ye na ho sake. Koi bhi sahi split accept hota hai.**

```
Input:
4
3 0
4 2
2 1
3 7

Output:
1
3
2
4 2
1
2
-1
```

`3 0`: weight 3 akela left par, 1 aur 2 right par: 3 - 3 = 0. `4 2`: left par 4 aur 2 milkar 6, right par 3 aur 1 milkar 4, aur 6 - 4 = 2. `2 1`: left par 2, right par 1. `3 7`: saare 3 weights milkar sirf 6 kg hain, to left pan kabhi 7 kg bhaari nahi ho sakta.

## Samasya samjho

Apne shabdon me: Ravi Patna me kirana ki dukaan chalata hai aur uske paas `n` lohe ke weights ka set hai, 1, 2, 3, ..., `n` kg ke. Balance test ke liye use har weight ek baar use karna hai: har ek left pan ya right pan par jaata hai. Wo chahta hai ki left pan theek `d` kg bhaari ho. Hum ise karne ka 1 tareeka print karte hain, ya `-1`. Kai tests ke kai sahi splits hain; hum unme se koi bhi print kar sakte hain, aur ek checker program hamara split test karta hai.

Jo phrases maayne rakhte hain:

- **"har weight".** Koi weight shelf par nahi rehta. To 2 pans milkar hamesha total `T = 1 + 2 + ... + n = n(n + 1) / 2` rakhte hain.
- **"theek `d` bhaari".** Agar `L` left pan hai aur `R` right pan, to `L - R = d` aur `L + R = T`. 2 equations jodne par `2L = T + d`, to **`L = (T + d) / 2`**. Poora kaam ye hai: kuch weights chuno jinka sum theek `L` ho.
- **"`-1` print karo".** Hume tay karna hai ki kab koi split nahi hai. Ye aadhi problem hai, aur wahi aadha hissa jo bhoolna aasaan hai.
- **"weights ki ginti, phir weights".** Output ki fixed shakal hai: `k` wali 1 line, phir `k` weights wali 1 line. Checker pehle `k` padhta hai aur phir theek `k` numbers.
- **"`n` 10^5 tak" aur "`d` 10^10 tak".** `T` lagbhag 5 · 10^9 tak pahunchta hai, to C++ aur Java me `T` aur `d` ko 64-bit numbers chahiye.

**Statement me chhupa ishaara.** 3 shabd milkar tool dete hain: "koi bhi" sahi split, "theek" `d`, aur weights "1, 2, ..., `n`". "Koi bhi print karo" ka matlab hai hum best split nahi dhoondhte; ek simple rule se 1 split banate hain. Weights 1 se `n` khaas hain: wo 0 se `T` tak har sum bana sakte hain, aur sabse bade weight se shuru hone wala greedy use dhoondh leta hai. Aur jab bhi construction problem `-1` allow kare, pehla kaam theek ye dhoondhna hai ki jawab kab impossible hai.

> **Note:** "Koi bhi print karo, ya -1" wali problem me pehle -1 ki exact shart dhoondho, aur use dono taraf se prove karo. Uske baad hi baaki saare cases ka jawab banao.

## Hal tak pahuncho

**Pehla sawaal:** split kab impossible hai? `L = (T + d) / 2` se hume ek saath 2 shartein milti hain.

1. `L` poora number hona chahiye, to `T + d` even hona chahiye.
2. `L` `T` se zyaada nahi ho sakta, kyunki left pan zyaada se zyaada saare weights rakhta hai. `L ≤ T` ka matlab `T + d ≤ 2T`, yaani `d ≤ T`.

Hum dekhenge ki ye 2 shartein kaafi bhi hain. Sabse chhote `n` ke liye ye rahi:

| `n` | `T` | `d` with a split | `d` without a split |
|---|---|---|---|
| 1 | 1 | 1 | 0, and every `d` above 1 |
| 2 | 3 | 1, 3 | 0, 2, and every `d` above 3 |
| 3 | 6 | 0, 2, 4, 6 | 1, 3, 5, and every `d` above 6 |
| 4 | 10 | 0, 2, 4, 6, 8, 10 | the odd `d`, and every `d` above 10 |

Pattern saaf hai: `d` ki parity `T` jaisi honi chahiye, aur wo `T` se aage nahi jaana chahiye. Pehle examples.

**Example 1:** `n = 3`, `d = 0` → `1` / `3`.

**Kyun ye example?** `T = 6`, to `L = (6 + 0) / 2 = 3`. Hume aise weights chahiye jo jodkar 3 banein. Akela weight 3 chalta hai: left 3, right 1 + 2 = 3. Pans barabar hain. Ek aur sahi jawab `2` / `1 2` hota, aur checker dono accept karta hai.

**Example 2:** `n = 4`, `d = 2` → `2` / `4 2`.

**Kyun ye example?** `T = 10`, `L = 6`. Sabse bade weight se shuru karo: 4 6 me fit hota hai, lo, abhi 2 kg chahiye. 3 2 me fit nahi hota, chhod do. 2 fit hota hai, lo, 0 chahiye. To left pan par 4 aur 2 hain. Check: `6 - (3 + 1) = 2`.

**Example 3:** `n = 3`, `d = 7` → `-1`.

**Kyun ye example?** `T = 6`, aur `d = 7 > 6`. Saare weights left par aur right par kuch nahi, tab bhi farak sirf 6 hai.

**Example 4:** `n = 3`, `d = 1` → `-1`.

**Kyun ye example?** Yahan `d = 1 ≤ 6`, to weights kaafi bhaari hain. Par `T + d = 7` odd hai, to `L = 3.5`, jo poore weights ka koi set nahi bana sakta. Doosri taraf se dekho: `L - R` aur `L + R` ki parity hamesha same hoti hai, kyunki unka farak `2R` hai. `T = 6` even hai, to `L - R` even hai, aur wo kabhi 1 nahi ho sakta. Ye case chhootna aasaan hai, kyunki samples ise kabhi nahi dikhate.

**Example 5:** `n = 5`, `d = 15` → `5` / `5 4 3 2 1`.

**Kyun ye example?** `T = 15 = d`, to `L = 15`: har weight left par, aur right pan khaali rehta hai. Statement khaali pan allow karta hai. Ginti wali line 5 hai, aur right pan bas print nahi hota.

**Lalchaane wala galat mod.** Example 3 ke baad sirf `if (d > total) print -1` likhna natural hai. `-1` wale har sample me `d > T` hai, to program saare samples pass karta hai. **Lekin ye galat jawab deta hai!** `3 1` par program integer division se `(6 + 1) / 2 = 3` nikaalta hai, left pan `3` banata hai, aur print karta hai. Farak `3 - 3 = 0` hai, 1 nahi. Checker use reject karta hai, kyunki sahi jawab `-1` hai. Odd case integer division ke peeche chhup gaya: usne chupchaap 3.5 ko neeche 3 kar diya.

### Brute force

Left pan ke liye weights ka har subset try karo. `2^n` subsets hain. Har ek ka sum `s` nikaalo; farak `s - (T - s)` hai. Pehla subset print karo jahan ye `d` ke barabar ho, ya `-1` agar koi na ho.

```
for mask in 0 .. 2^n - 1:
    s = sum of the weights w with bit w-1 of mask set
    if s - (T - s) == d: print this subset, stop
print -1
```

Ye statement ko loop ki tarah likha gaya hai, to ye sahi hai, `-1` ke liye bhi. Par `n = 25` ke aas-paas ke baad `2^n` bekaar hai, aur `n` 10^5 ho sakta hai. Ise hum `n ≤ 12` par apna `-1` rule aur apna construction dono check karne ke liye use karte hain.

### Optimal

2 shartein check karo, phir sabse bade weight se neeche ki taraf greedy tareeke se left pan banao.

```
T = n(n+1)/2
if d > T or (T + d) is odd: print -1
else:
    rest = (T + d) / 2
    for w = n down to 1:
        if w <= rest: put w on the left, rest -= w
    print the count, then the weights on the left
```

**Proof, part 1: agar split hai, to dono shartein sach hain.** Humne dikhaya ki `L = (T + d) / 2` poora number hona chahiye, to `T + d` even hai; aur `L ≤ T`, to `d ≤ T`.

**Proof, part 2: agar dono shartein sach hain, to greedy `rest = 0` tak pahunchta hai.** Tab `L` ek poora number hai jisme `0 ≤ L ≤ T`. Loop ke dauraan hum 1 baat sach rakhte hain: **weight `w` dekhne se theek pehle, `rest ≤ 1 + 2 + ... + w = w(w + 1) / 2`.** Shuru me `w = n` aur `rest = L ≤ T`, to ye sach hai. Ab 1 step dekho:

- Agar `w ≤ rest`, hum `w` lete hain, aur naya `rest` `rest - w ≤ w(w + 1) / 2 - w = (w - 1)w / 2` hai. Ye theek sum `1 + ... + (w - 1)` hai, to agle weight ke liye baat sach rehti hai.
- Agar `w > rest`, hum `w` chhod dete hain, aur `rest ≤ w - 1`. `w ≥ 2` ke liye `w - 1 ≤ (w - 1)w / 2`, to baat phir sach hai. `w = 1` ke liye chhodne ka matlab `rest < 1`, to `rest = 0`.

Aakhri weight ke baad `w = 0` aur baat kehti hai `rest ≤ 0`. Kyunki hum kabhi `rest` se bada weight nahi lete, `rest` kabhi 0 se neeche nahi jaata. To `rest = 0`: left ke weights jodkar theek `L` banate hain. Har weight zyaada se zyaada ek baar use hota hai, to left pan sahi set hai, aur baaki har weight right par jaata hai.

**Sabse bade weight se kyun?** `n = 4`, `L = 7` par ulta order try karo. Sabse chhote se: 1, 2 aur 3 lo, sum 6 hai, aur abhi 1 kg chahiye, par bacha akela weight 4 hai, jo bahut bhaari hai. Atak gaye, jabki `4 + 3 = 7` chalta hai. Sabse bade se shuru karna chhote weights ko reserve me rakhta hai, aur aakhri kuch kilogram theek karne ke liye theek chhote weights hi chahiye. Invariant numbers me yahi kehta hai.

To greedy kabhi atak nahi sakta. Ye ek achhi baat bhi samjhata hai: weights 1 se `n` 0 se `T` tak har sum bana sakte hain, bina kisi gap ke.

**Kya left pan kabhi khaali hota hai?** Uske liye `L = 0` chahiye, yaani `T + d = 0`. Par `n ≥ 1` ke liye `T ≥ 1`. To hamesha `k ≥ 1`, aur doosri line kabhi khaali nahi. Right pan khaali ho sakta hai, jaise Example 5 me, aur ye theek hai, kyunki hum use print nahi karte.

**Ye kitna tez hai?** Har test me weights par 1 pass: O(`n`). Saare tests par `n` ka sum zyaada se zyaada 10^5 hai, aur output me zyaada se zyaada 10^5 numbers hain.

> **Note:** Yahan sabse bade item se neeche wala greedy invariant `rest ≤ 1 + 2 + ... + w` ki wajah se safe hai. Jab bhi aisa greedy use karo, zor se bolo ki har step ke baad kya sach rehta hai; wahi proof hai.

**C++ details.** `n` aur `d` ko `long long` me padho, aur `T = n * (n + 1) / 2` `long long` me nikaalo. `int n = 100000` ke saath `n * (n + 1)` lagbhag 10^10 hai aur division se pehle overflow hota hai. Output 1 string me banao: ginti, newline, single spaces se alag weights, newline.

**Java details.** `n`, `d`, `T` aur `rest` ke liye `long` use karo. Har test ke weights `StringBuilder` me jama karo aur gino, taaki ginti wali line unse pehle print ho sake. Aakhir me sab ek baar print karo.

**Output ka size.** `n = 10^5` aur bade `d` wala test lagbhag har weight left par rakhta hai: 6 digits tak ke 10^5 numbers, aadhe megabyte se zyaada text. Unhe C++ me `endl` ya Java me `System.out.println` se 1-1 karke print karna har baar output flush karta hai aur slow hai. Pehle text banao aur ek baar print karo.

**Output format.** Split wale test ke liye theek 2 lines print karo: `k`, phir `k` weights kisi bhi order me. Bina split wale test ke liye 1 line: `-1`. Checker numbers padhta hai, to weights ka order aur exact spaces matter nahi karte, par ginti honi chahiye, aur sahi honi chahiye: checker use ye jaanne ke liye use karta hai ki agla test kahan shuru hota hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya hum `-1` dono baar print karte hain, jab `d > T` aur jab `T + d` odd ho?
- Kya C++ aur Java me `T` aur `d` 64-bit hain?
- Kya hum weights se pehle ginti `k` print karte hain?
- Kya har weight 1 se `n` tak hai, aur zyaada se zyaada ek baar use hua hai?

[[code-tabs]]

Saare 5 versions same order follow karte hain: `T` nikaalo, 2 shartein check karo, phir `n` se 1 tak greedy chalao. Weights ghatte order me nikalte hain, jise checker kisi bhi doosre order ki tarah accept karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: tests `3 0`, `4 2`, `2 1` aur `3 7`.

[[visual:weights-split-dry-run]]

`3 0` ke liye target 3 hai, aur pehla weight 3 use bhar deta hai. `4 2` ke liye target 6 hai: weight 4 liya, 3 chhoda, 2 liya. `2 1` ke liye target 2 hai, aur weight 2 use bhar deta hai. `3 7` ke liye `d` total 6 se bada hai, to jawab `-1` hai. Output milta hai; koi doosra sahi split bhi accept hota.

Pehle samples chalao. Parity check na ho tab bhi saare 3 pass hote hain, to haath se kuch tests check karo jo har galat idea ko todne ke liye chune gaye hain:

- `3 1`: `d ≤ T`, par `T + d = 7` odd hai. Jawab `-1` hai. Parity check ke bina program 0 farak wala split print karta hai.
- `1 0`: `T = 1`, `T + d = 1` odd hai: `-1`. 1 weight ke saath pans kabhi barabar nahi ho sakte.
- `100000 0`: `T = 5000050000`, jo even hai, to `L = 2500025000`. `int` total yahan overflow hota hai.
- `5 15`: har weight left par: ginti 5 hai.

Phir stress test. Kyunki koi bhi sahi split accept hota hai, hum outputs ko `cmp` se compare nahi kar sakte. Uski jagah checker brute force aur hamare solution ko ek doosre ke against jaanchta hai.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  python3 checker.py t.in a.out b.out > /dev/null || { echo "ref wrong on seed $i"; break; }
  python3 checker.py t.in b.out a.out > /dev/null || { echo "brute wrong on seed $i"; break; }
done
```

Saare rounds pass hue. `./ref` ki jagah parity check bhoolne wale program ke saath checker round 1 me "no split exists, the answer is -1" ke saath ruk gaya. Random `d` values lagbhag aadhe samay `T` ke against odd hoti hain, to ye bug random tests turant pakad lete hain, par samples kabhi nahi.

Checker asal me kya karta hai? Har test ke liye wo `n` se `T` nikaalta hai aur khud tay karta hai ki split hai ya nahi. Agar nahi, to wo sirf `-1` accept karta hai. Agar haan, to wo `k` padhta hai, phir `k` numbers, aur 3 cheezein check karta hai: har number 1 aur `n` ke beech hai, koi number do baar nahi aata, aur sum theek `(T + d) / 2` hai. Wo kabhi hamare apne split se compare nahi karta, to koi bhi sahi split pass hota hai.

> **Note:** "Koi bhi print karo" wali problem ko checker se test karo, `cmp` se nahi. Alag sahi jawab bug nahi hai, aur checker hi ekmaatra imaandaar judge hai.

**Time complexity:** har test par O(`n`), kul O(sum of `n`).

**Space complexity:** 1 test ke left pan ke weights ke liye O(`n`).

Dilchasp baatein:

- **2 equations, 1 unknown.** `L - R = d` aur `L + R = T` seedhe `L = (T + d) / 2` dete hain.
- **Parity chhupi hui shart hai.** `L - R` aur `L + R` ki parity hamesha same hoti hai, to `d` aur `T` ki parity same honi chahiye.
- **1 se `n` har sum cover karte hain.** Sabse bade weight se greedy prove karta hai ki 0 se `T` tak har sum ban sakta hai.

Aam galtiyan:

- `-1` sirf `d > T` par print karna aur parity check bhoolna.
- Ginti wali line bhoolna, ya use weights ke baad print karna.
- `n * (n + 1) / 2` ko 32-bit `int` me nikaalna.
- `d` ko `int` me padhna, jabki wo 10^10 tak jaata hai.

**Ye problem jo jaal sikhata hai: impossible case.** Statement kehta hai "ya `-1`", aur seedhi wajah, `d > T`, hi wo akeli wajah hai jo samples dikhate hain. Doosri wajah, `T + d` odd, integer division ke peeche chhupti hai, jo bina kisi chetaavni ke `L` ko neeche round kar deta hai, to program 1 kg galat split print karta hai. Har submit se pehle wo har shart likho jisme koi jawab nahi hota, har ek ko equations se prove karo, aur har ek ke liye 1 input test karo.

Related problems: is chapter ka `snack-box-packing` bhi proof wala greedy maangta hai, aur S3 ka pehle wala `impossible-gives-minus-one` wahi aadat sikhata hai ki har wo case dhoondho jahan jawab `-1` hai.

Interview follow-ups:

- **Agar weights koi bhi diye gaye numbers hon, 1 se `n` nahi?** Tab problem subset sum ban jaati hai, aur greedy safe nahi rehta: weights 3, 3 aur 4 aur `L = 6` ke saath greedy pehle 4 leta hai aur atak jaata hai. Sums par dynamic programming table chahiye.
- **Agar `d` negative ho sake?** Tab right pan bhaari hona chahiye. `|d|` ke liye solve karo aur output me pans badal do.
- **Agar left par kam se kam weights use karne hon?** Sabse bade weight wala greedy ye pehle hi karta hai: koi bhi `k` weights zyaada se zyaada `n + (n - 1) + ... + (n - k + 1)` banate hain, aur greedy sabse bade pehle leta hai, to wo sabse chhoti mumkin ginti me `L` tak pahunchta hai.

**Kuch bhi banane se pehle `-1` ki har wajah dhoondho, phir proof wale greedy se 1 jawab banao, aur use theek us shakal me print karo jo checker padhta hai: pehle ginti, phir weights.**
