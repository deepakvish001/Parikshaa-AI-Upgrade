## Samasya

**`n` balances aur ek number `k` diya hai. Positions ke wo jode `i < j` gino jinke balances me theek `k` ka fark ho.**

```
Input:
6 2
3 -1 1 5 3 -3

Output:
6
```

6 jode hain: 3 aur 1, 3 aur 5, -1 aur 1, -1 aur -3, aur doosra 3, 1 ke saath aur 5 ke saath.

## Samasya samjho

Ye problem ek interview warm-up hai. Interviewer 3 line ka text deta hai aur rukta hai. Rubric ke 4 hisse hain: problem solving, coding, communication aur testing. Jo candidate turant type karna shuru kar deta hai, wo pehle bug se pehle hi 3 hisson me points kho deta hai. Isliye hum waise shuru karte hain jaise chapter ne sikhaaya: pehle clarify sawaal poochte hain, bol kar, aur har ek ka jawab statement se dete hain.

**Pehle ye sawaal poochho.**

1. **Input format: theek kya diya hai?** Pehli line me `n` aur `k` hain. Doosri line me `n` balances hain. Balance paise me ek amount hai. To hum 2 numbers padhte hain, phir `n` numbers.
2. **Ranges: cheezein kitni badi ho sakti hain?** `n` 80000 tak hai. Har balance -2·10^9 se 2·10^9 tak hai, aur `k` 0 se 2·10^9 tak. Har value 32-bit `int` me aa jaati hai (2147483647 tak). Par `x + k` 4·10^9 tak ja sakta hai, aur wo fit nahi hota. Ye sawaal pehla overflow jaal kholta hai.
3. **Kya values negative ho sakti hain?** Haan: overdraft negative hota hai. To balance ko array index banane wali koi bhi trick bahar hai. 2 negative values ka fark bhi sambhaalna hai: `|-1 - (-3)| = 2`.
4. **Kya balances repeat ho sakte hain?** Haan. Same balance wale 2 accounts phir bhi 2 accounts hain. Har ek apne jode banata hai. Sample me 3 do baar aata hai, aur dono copies 1 ke saath aur 5 ke saath jode banati hain.
5. **Kya `k` 0 ho sakta hai?** Haan. Tab joda matlab **same** balance wale 2 accounts. Ye wo sawaal hai jo zyaadatar candidates kabhi nahi poochte, aur yahi case sabse zyaada code todta hai.
6. **Output format: kya print karna hai?** 1 integer, ginti. Wo kitna bada ho sakta hai? Agar saare 80000 balances barabar hain aur `k = 0`, to har joda ginta hai: 80000 · 79999 / 2 = 3199960000. Ye 2147483647 se zyaada hai. To ginti 64-bit hai. Ye sawaal doosra overflow jaal kholta hai.
7. **Expected complexity?** `n = 80000` par lagbhag 3.2·10^9 jode hain. Har ek check karna 1 second ke liye bahut slow hai. Interviewer lagbhag `n log n` chahta hai.
8. **Kya (i, j) aur (j, i) ek hi joda hai?** Haan: hum `i < j` wali positions ginte hain, to har joda ek baar.

> **Note:** Ye sawaal bol kar poochna deri nahi hai. Isi se communication me score milta hai, aur 8 me se 3 jawab (`k = 0`, 64-bit ginti, 64-bit `x + k`) tay karte hain ki tumhara code sahi hai bhi ya nahi.

Interview ki shuruaat 4 sentences me aisi sun sakti hai: "To main positions ke jode ginta hoon, values ke nahi, aur repeats alag se ginte hain. Values negative ho sakti hain aur 2·10^9 tak jaati hain, to main arithmetic 64 bits me karunga. Jab `k` 0 hai, joda matlab 2 barabar balances. Jawab 2^31 se aage ja sakta hai, to wo bhi 64-bit number hai." Interviewer ne abhi code ki ek line nahi dekhi, aur tum dikha chuke ho ki tumne problem waise padhi jaise ek dhyaan rakhne wala engineer ticket padhta hai.

Hal pata nahi, par dhaancha pata hai:

```
read n, k and the balances -> count pairs at distance exactly k -> print 1 number
```

## Hal tak pahuncho

Ab hum bol kar sochte hain, sabse slow sahi idea se tez idea tak, aur pehle examples haath se karte hain.

**Example 1:** `n = 6, k = 2`, balances `3 -1 1 5 3 -3` → `6`.

**Kyun ye example?** Isme negative values hain aur ek repeat hui value hai. Pehle sort karo taaki jode aasaani se dikhein: `-3 -1 1 3 3 5`. Ab values par chalo aur 2 right me dekho:

```
-3 -> -1 : 1 · 1 = 1 pair
-1 ->  1 : 1 · 1 = 1 pair
 1 ->  3 : 1 · 2 = 2 pairs   (3 appears twice)
 3 ->  5 : 2 · 1 = 2 pairs
 5 ->  7 : 7 is missing, 0 pairs
```

Kul 1 + 1 + 2 + 2 = 6. Multiplication par dhyaan do. Agar balance `v` `c` baar aata hai aur `v + k` `d` baar, to wo `c · d` jode banate hain. Hume akele accounts dekhne ki zaroorat hi nahi.

**Example 2:** `n = 5, k = 0`, balances `7 7 -2 7 -2` → `4`.

**Kyun ye example?** Ye `k = 0` wala case hai. Ab joda matlab 2 barabar balances. Value 7 teen yaani 3 baar aati hai, to wo 3 · 2 / 2 = 3 jode banati hai. Value -2 2 baar aati hai: 1 joda. Kul 4. Dekho Example 1 ka rule yahan kya karega: 7 ka partner 7 + 0 = 7 hai, wahi group, aur `c · d` ban jaata hai 3 · 3 = 9. Ye har account ko khud ke saath ginta hai, aur har asli jode ko do baar.

**Example 3:** `n = 3, k = 1000000000`, balances `2000000000 -1294967296 1000000000` → `1`.

**Kyun ye example?** Ye 32-bit arithmetic pakadne ke liye bana hai. Asli joda sirf 2000000000 aur 1000000000 hai. Par 2000000000 + 1000000000 = 3000000000 `int` me fit nahi hota. 32 bits me ye wrap hokar 3000000000 - 4294967296 = -1294967296 ban jaata hai, aur ye balance list me hai. Jo code partner ko `int` me nikaalta hai, wo ek aisa joda dhoondh leta hai jo hai hi nahi, aur 2 print karta hai.

Sawaalon se nikle edge cases, code se pehle likhe hue:

- `n = 1`: koi joda nahi, 0 print karo.
- `k = 0` aur saari values alag: 0.
- `k = 0` aur saari 80000 values barabar: 3199960000, `int` se aage.
- `k > 0` aur saari values barabar: 0.
- -2·10^9 aur 2·10^9 par values, `k = 2·10^9` ke saath: `|2·10^9 - (-2·10^9)| = 4·10^9`, `k` nahi.
- `k` har fark se bada: 0.

### Brute force

Pehle bol kar kaho: "Sabse simple sahi cheez hai har joda check karna."

```
count = 0
for i = 1 .. n:
    for j = i + 1 .. n:
        if |a_i - a_j| == k: count = count + 1
print count
```

Ye saaf taur par sahi hai: yahi definition hai. Ye `k = 0` aur repeats bina soche sambhaal leta hai, kyunki ye positions dekhta hai, values nahi. Isliye ye stress test ke liye hamara checker hai. Dhyaan do ki isse bhi 2 cheezein chahiye: fark 64 bits me nikle, aur ginti 64-bit ho.

Ab iski keemat batao, kyunki interviewer poochega: `n · (n - 1) / 2` checks, `n = 80000` par lagbhag 3.2·10^9. C++ me ye kai second hai. Python me kai minute.

### Optimal

Bol kar socho ki brute force kya barbaad karta hai. Ek fixed `a_i` ke liye ye saari `n` values scan karta hai, 2 khaas values dhoondhne ke liye: `a_i + k` aur `a_i - k`. Value dhoondhna theek wahi kaam hai jo sorting (ya hash map) tez banata hai.

Plan, step by step:

1. **Balances sort karo.** Ab barabar balances ek doosre ke paas baithte hain.
2. **Unhe group karo.** Sorted list par chalo aur 2 lists banao: `vals` (har alag balance ek baar) aur `cnts` (kitne accounts me wo hai).
3. **`k > 0` ke liye sirf right me dekho.** Har group `v` ka partner `v + k` hai. Hum `v - k` bhi nahi dhoondhte: wo joda tab milta hai jab hum chhoti value par khade hote hain. Isi tarah har joda ek baar ginta hai. `cnt(v) · cnt(v + k)` jodo.
4. **`k = 0` ke liye group ke andar raho.** `c` barabar balances ka group `c · (c - 1) / 2` jode deta hai: `c` accounts me se 2 chuno.
5. **`v + k` ko doosre pointer se dhoondho.** Jaise `v` badhta hai, `v + k` bhi badhta hai. To `v + k` dhoondhne wala pointer `j` sirf right chalta hai. Poore run me wo har group par zyaada se zyaada ek baar chalta hai.

```
sort a; build vals, cnts
ans = 0; j = 0
for i over the groups:
    c = cnts[i]
    if k == 0: add = c * (c - 1) / 2
    else:
        target = vals[i] + k
        move j right while vals[j] < target
        add = c * cnts[j] if vals[j] == target else 0
    ans = ans + add
print ans
```

Ye sahi kyun hai? Positions ka koi bhi joda lo jisme `|a_i - a_j| = k`. Agar `k > 0`, to 2 balances alag hain: chhote ko `v` kaho, to doosra `v + k` hai. Wo joda theek ek baar ginta hai, product `cnt(v) · cnt(v + k)` me, jab loop group `v` par khada hota hai. Group `v + k` se wo nahi ginta, kyunki wahan se hum sirf `v + 2k` dekhte hain. Agar `k = 0`, to 2 balances barabar hain, to wo ek hi group me hain, aur `c · (c - 1) / 2` uske andar har unordered joda ek baar ginta hai. Aur kuch nahi ginta. To sum theek brute force ka jawab hai.

Example 1 par groups `-3:1, -1:1, 1:1, 3:2, 5:1` hain, aur adds 1, 1, 2, 2 aur 0. Kul 6. Ye raha pointer, step by step. Positions groups ko 0 se ginti hain:

```
i = 0, v = -3, target -1: j moves 0 -> 1, finds -1, add 1 · 1
i = 1, v = -1, target  1: j moves 1 -> 2, finds  1, add 1 · 1
i = 2, v =  1, target  3: j moves 2 -> 3, finds  3, add 1 · 2
i = 3, v =  3, target  5: j moves 3 -> 4, finds  5, add 2 · 1
i = 4, v =  5, target  7: j moves 4 -> 5, past the end, add 0
```

`j` kul 5 baar chala, kabhi peeche nahi. Isiliye sorting ke baad loop O(n) hai, O(n^2) nahi: andar wala `while` nested dikhta hai, par uske saare steps milkar groups ki ginti se zyaada nahi hote.

**Galat mod 1: `k = 0` ko baaki `k` jaisa maan lo.** Rule "`cnt(v) · cnt(v + k)` jodo" itna saaf hai ki har `k` ke liye use lagaane ka mann karta hai. **Lekin ye galat jawab deta hai!** Example 2 par ye 4 ki jagah 13 print karta hai: value 7 ke liye 3 · 3 aur value -2 ke liye 2 · 2. Jisne sawaal 5 chhod diya, wo theek yahi likhta hai, aur `k > 0` wala har test pass hota hai.

**Galat mod 2: `int` se gino.** Tareeka sahi hai, par `ans` ek `int` hai. 80000 barabar balances aur `k = 0` par jawab 3199960000 wrap hokar -1095007296 ban jaata hai: 32 bits me number modulo 2^32 = 4294967296 rakha jaata hai, aur 3199960000 - 4294967296 = -1095007296. Jisne sawaal 6 chhod diya, use kabhi pata nahi chalta, kyunki samples ke jawab chhote hain. Negative ginti kam se kam aasaani se dikh jaati hai; jo wrap hui ginti positive reh jaaye, wo nahi dikhti, to "ye ajeeb lag raha hai" par bharosa mat karo.

**Galat mod 3: partner `int` me nikaalo.** Java me `int x` aur `int k` ke saath `cnt.get(x + k)` chupchaap wrap hota hai. Example 3 par ye 2 print karta hai: nakli partner -1294967296 mil jaata hai. C++ me yahi overflow undefined behaviour hai, jo aur bura hai: compiler flags ke saath result badal sakta hai. Ye sawaal 2 wala jaal hai.

**Galat mod 4: dono taraf dekho.** `cnt(v + k)` ke saath `cnt(v - k)` bhi jodne se `k > 0` par har joda do baar ginta hai. Agar tum ye dekh kar aakhir me 2 se bhaag do, to `k > 0` ke liye chal jaata hai. Par `k = 0` ke liye aadha karna khud-ke-saath wale jode theek nahi karta. Sirf right dekhna zyaada simple hai.

**Galat mod 5: balance ko array index banao.** "Ek array `cnt[value]` banao" 100 me se marks ke liye chalta hai. Yahan balances negative hain aur 2·10^9 tak jaate hain. Ye sawaal 3 hai.

> **Note:** Upar ka har galat mod 1 chhode hue clarify sawaal se milta hai. Interviewers sawaalon ko inaam isi asli wajah se dete hain: sawaal bugs ka andaaza lagaate hain.

**Hash map bhi chalta hai.** Har balance ko `HashMap` (Java) ya `unordered_map` (C++) me gino, phir har key `v` ke liye `cnt[v] · cnt[v + k]` jodo, wahi `k = 0` rule ke saath. Ye expected O(n) hai. Hum sorting lete hain kyunki usme koi worst case ki chinta nahi, aur pointer walk whiteboard par samjhaana aasaan hai.

**C++.** Balances `long long` me padho, `sort` se sort karo, aur `target`, `c`, `add` aur `ans` ko `long long` rakho. Tab `c * cnts[j]` 64-bit product hai, aur wo akele hi 40000 · 40000 = 1.6·10^9 tak ja sakta hai.

**Java.** `long[]` aur `Arrays.sort` lo. `BufferedReader` aur `StringTokenizer` se padho, kabhi `Scanner` nahi: 80000 numbers `Scanner` se slow hain. `long target = vals[i] + k` sirf isliye safe hai kyunki `vals` ek `long[]` hai; `int` values ke saath tumhe `(long) vals[i] + k` chahiye hota.

**Python aur JavaScript.** Python integers kabhi overflow nahi hote. JavaScript me yahan har value 2^53 se bahut neeche rehti hai, to plain numbers exact hain. `Float64Array` numbers ko sahi sort karta hai; plain array ka `sort()` unhe strings ki tarah compare karta.

## Code likho

Interview me type karne se pehle plan 2 sentences me bolo: "Main sort karta hoon, barabar balances group karta hoon, aur har group ke liye `cnt(v) · cnt(v + k)` jodta hoon, ya `k` 0 hone par `c · (c - 1) / 2`. Sab kuch 64-bit hai." Phir usi order me type karo. Chalaane se pehle sanity checks:

- Kya `k == 0` wali branch hai, aur kya wo `c · (c - 1) / 2` use karti hai, `c · c` nahi?
- Kya `target`, `add` aur `ans` 64-bit hain?
- Kya `j` sirf right chalta hai, taaki sorting ke baad loop O(n) rahe?
- Kya code `n` aur `k` ke baad theek `n` balances padhta hai?

[[code-tabs]]

C++ code ek `vector<long long>` sort karta hai, `vals` aur `cnts` banata hai, aur 1 pointer ke saath loop chalata hai. Java code `long[]` arrays aur group count `g` ke saath wahi hai. Python code sorted balances se 2 lists banata hai aur wahi loop chalata hai.

## Jaancho aur seekho

Pehle code ko sample 1 par chalte dekho.

[[visual:pairs-dry-run]]

Sorted balances `-3 -1 1 3 3 5` hain, to 5 groups hain. Group -3 me 1 account hai aur uske partner -1 me 1: 1 jodo. Group -1 ko 1 milta hai: 1 jodo, kul 2. Group 1 ko 3 milta hai, jisme 2 accounts hain: 2 jodo, kul 4. Group 3 me 2 accounts hain aur use 5 milta hai: 2 jodo, kul 6. Group 5 7 dhoondhta hai aur kuch nahi milta: 0 jodo. Program 6 print karta hai.

**Ise kaise test karein.** Interview me rubric ka testing hissa is par score hota hai ki tum kya test karte ho, is par nahi ki kitna. Har clarify jawab ko 1 test me badlo:

- Repeats ke saath `k = 0`: `7 7 -2 7 -2` ko 4 dena chahiye, 13 nahi.
- `k = 0` aur saari values alag: `1 2 3 4 5` 0 deta hai.
- `k > 0` aur saari values barabar: `k = 3` ke saath `1 1 1 1` 0 deta hai.
- Negative values: `k = 4` ke saath `-8 -4 0 4 8` 4 deta hai.
- Partner overflow: Example 3 ko 1 dena chahiye, 2 nahi.
- Ginti overflow: `k = 0` ke saath 80000 barabar balances ko 3199960000 dena chahiye.
- `n = 1`: 0.
- `k` har fark se bada: 0.

Isse OA format ko dhyaan me rakh kar socho. Online assessment partial score deta hai: har hidden test kuch points ka hota hai. Upar ke galat solutions sab kuch nahi khote. `k = 0` wala bug sirf `k = 0` wale tests khota hai, shaayad ek tihaai. `int` ginti 1 ya 2 tests khoti hai. Brute force sirf bade tests khota hai. OA me ye 100 ki jagah 60 ya 70 ka score hai, aur tumhe kabhi pata nahi chalta kyun. Interview me yahi bugs zyaada mehenge padte hain, kyunki interviewer poochta hai "jab `k` 0 ho to kya hota hai?" aur tumhe live dhoondhte hue dekhta hai.

Phir stress test: bahut saare chhote random tests, brute force tez code ke khilaaf.

```
for i in $(seq 1 500); do
  echo "$i 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Small mode -10 se 10 tak ke balances aur 0 se 5 tak ka `k` leta hai, to `k = 0`, repeats aur negatives baar baar aate hain. Hamara solution saare 500 par brute force se mila. Jo version `k = 0` ko baaki values jaisa maanta hai, wo `k = 0` wale bilkul pehle seed par fail hua.

> **Note:** Chhoti values wala stress test `k = 0` bug pakadta hai, par overflow bugs kabhi nahi: chhoti values overflow nahi hoti. Unke liye limits ke paas haath se bane tests chahiye. Dono tarah ke tests plan karo.

**Time complexity:** sort ke liye O(n log n); grouping aur pointer walk O(n) hain.

**Space complexity:** balances aur groups ke liye O(n).

Interview follow-ups:

- **Agar jode print karne hon, ginne nahi?** Ginti 3.2·10^9 ho sakti hai, to pehle poochho ki kitne ho sakte hain. Agar output chhota hai, to wahi groups chalo aur positions print karo.
- **Agar `k` negative ho sakta hai?** `k < 0` ke liye `|a_i - a_j| = k` ka koi hal nahi, to 0 print karo. Phir bhi maan lene se poochhna behtar hai.
- **Agar balances 1 1 karke aayein aur har ek ke baad jawab dena ho?** Counts ka hash map rakho. Jab `x` aaye, `x` daalne se pehle `cnt[x - k] + cnt[x + k]` jodo (ya `k = 0` par `cnt[x]`).
- **Agar bahut saare sawaal hon, har ek ka apna `k`?** Ek baar sort aur group karo. Har sawaal phir groups par 1 pointer walk hai, har sawaal O(n), naya sort nahi.
- **Agar fark zyaada se zyaada `k` wale jode ginne hon?** Sort karo, aur har `i` ke liye pointer ko `a_i + k` tak ki aakhri value tak le jao. Wahi 2 pointers, alag ginti.

**Revision card:** sort karo, barabar values group karo, aur `k > 0` par `cnt(v) · cnt(v + k)` jodo ya `k = 0` par `c · (c − 1) / 2`. 64-bit partner, 64-bit ginti, O(n log n).

**Ek line likhne se pehle `k = 0`, negatives, repeats aur jawab ke size ke baare me poochho: har chhoda hua sawaal ek bug hai jo tum likhoge.**
