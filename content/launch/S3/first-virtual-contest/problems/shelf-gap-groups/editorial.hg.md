## Samasya

**`t` dukaanein hain. Har ek me `n` martbaan oonchaaiyaan `a_i` aur ek number `d` hai. Martbaanon ko sabse kam shelves me baanto taaki har shelf par sabse ooncha martbaan minus sabse chhota martbaan zyaada se zyaada `d` ho, aur shelves ki ginti print karo.**

```
Input:
3
6 3
8 1 15 4 9 2
1 7
5
5 0
3 3 1 3 1

Output:
3
1
2
```

Pehli dukaan me sorted oonchaaiyaan `1 2 4 8 9 15` hain. Shelves `1 2 4`, `8 9` aur `15` sabka fark zyaada se zyaada 3 hai, aur 2 shelves se kaam nahi chalta. Doosri dukaan me 1 martbaan hai. Teesri dukaan me `d = 0`, to sirf barabar martbaan shelf share kar sakte hain: `1`s ke liye 1 shelf aur `3`s ke liye 1.

## Samasya samjho

**Statement padhna.** Ye A3 hai, set ki pehli problem jise asli idea aur chhota proof chahiye. Lagbhag 15 minutes ka plan rakho. 4 phrases ise tay karte hain: **any way** (input ka order shelf ka order nahi), **tallest minus shortest** (poori shelf ka fark, padosiyon ka nahi), **fewest shelves**, aur limits **`a_i, d ≤ 2·10^9`**.

Kahaani: Raghav Lucknow ki kirana dukaanon me adjustable shelves lagata hai. Har shelf apne sabse oonche martbaan par set hoti hai, to oonchi shelf par chhota martbaan jagah barbaad karta hai. Maalik shelf tabhi allow karta hai jab uska sabse ooncha martbaan sabse chhote se zyaada se zyaada `d` micrometre ooncha ho. Kahaani ke bina: numbers ke multiset ko sabse kam groups me baanto jahan har group me `max − min ≤ d` ho.

Phrases, 1-1 karke:

- **"The jars can be put on the shelves in any way".** Shelf martbaanon ka koi bhi set hai. Input ka order bilkul maayne nahi rakhta, to hum sort karne ke liye aazaad hain.
- **"Tallest jar − shortest jar ≤ `d`".** Shart poori shelf ke baare me hai. `d = 3` ke saath 3 martbaan `10 13 16` saath allowed nahi, chahe har kadam 3 ka ho: fark 6 hai.
- **"Fewest shelves".** Hum 1 number print karte hain. Har martbaan apni shelf par hamesha chalta hai, to jawab 1 aur `n` ke beech hai.
- **`1 ≤ a_i ≤ 2·10^9`, `0 ≤ d ≤ 2·10^9`.** Har value 32-bit `int` me fit hoti hai, jiski sabse badi value 2147483647 hai. Par oonchaai plus `d` 4·10^9 tak ja sakta hai, jo fit nahi hota.

Galat solutions ke peeche ki galat padhaai:

- Martbaanon ko aane ke order me shelves par rakhna, bina sort kiye.
- Har martbaan ko uski shelf ke sabse chhote martbaan ki jagah pichhle martbaan se compare karna.
- `int` ke saath `a[i] > start + d` likhna, jisse sum wrap ho jaata hai.

> **Note:** "In any way", "any order", "you may rearrange": in shabdon ka matlab hai input ka order shor hai. Tumhara pehla kadam sort karna hona chahiye, aur doosra ye poochhna ki sabse chhote element ko kya karna padega.

Hal ka dhaancha:

```
read t -> for each shop: read n, d, a -> sort -> greedy shelves from the shortest jar -> print the count
```

## Hal tak pahuncho

> **Note:** Set A, problem A3. Suggested time: 15 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho. Asli round me A3 aksar wo jagah hai jahan leaderboard phail jaata hai: bina 1 minute ke proof ke "sahi lagne wala" greedy hi yahan log 20 minutes khote hain.

Oonchaaiyaan sort karo: `b_1 ≤ b_2 ≤ ... ≤ b_n`. Sabse chhote martbaan `b_1` ko dekho. Wo kisi shelf par hai. Us shelf ka har martbaan kam se kam `b_1` hai (usse chhota kuch nahi) aur zyaada se zyaada `b_1 + d` (fark ka niyam). To `b_1` ki shelf sirf range `[b_1, b_1 + d]` ke martbaan rakh sakti hai.

**Greedy:** `b_1 + d` tak oonchaai wala **har** martbaan `b_1` ki shelf par rakho. Unhe hatao, aur bache hue sabse chhote martbaan ke saath dohraao.

**Ye kabhi bura kyun nahi? Exchange argument.** Shelves me koi bhi best batwaara lo. Maan lo `S` wo shelf hai jisme `b_1` hai. Maan lo koi martbaan `x` jiska `x ≤ b_1 + d` hai, doosri shelf `T` par baitha hai. `x` ko `T` se `S` par le jaao:

- `S` valid rehti hai: uske saare martbaan, `x` samet, `b_1` aur `b_1 + d` ke beech hain.
- `T` valid rehti hai: martbaan hatane se fark kabhi bada nahi hota. Agar `T` khaali ho jaaye, to hum ek shelf bacha bhi lete hain.

To shelves ki ginti nahi badhti. Ye tab tak dohraao jab tak `b_1 + d` tak ka har martbaan `S` par na ho. Ab `S` theek greedy ki pehli shelf hai, aur baaki martbaan usi tarah ki chhoti problem banate hain, jis par wahi argument phir chalta hai. Induction se, greedy best batwaare se zyaada shelves use nahi karta. Ye optimal hai.

Sorted order me greedy ki pehli shelf array ka prefix hai: `b_1 + d` tak ke saare martbaan. To poora algorithm ek single scan hai.

```
sort a
shelves = 0
for each jar x in sorted order:
    if shelves == 0 or x - start > d:
        shelves = shelves + 1
        start = x            // the shortest jar of the new shelf
print shelves
```

**Example 1:** `8 1 15 4 9 2`, `d = 3` → 3.

**Kyun ye example?** Input mila-jula hai. Sorted ye `1 2 4 8 9 15` hai. 1 par shelf khulti hai aur 4 tak ke martbaan leti hai: `1 2 4`. Phir 8 11 tak ki shelf kholta hai: `8 9`. Phir 15 teesri kholta hai. Input order me martbaan 8 aur 9, ya 1 aur 2, door-door hain, aur jo program sort nahi karta wo unhe saath nahi rakh sakta.

**Example 2:** `10 13 16`, `d = 3` → 2.

**Kyun ye example?** Har kadam theek `d` hai, par teeno 3 ka fark 6 hai. 10 ki shelf 13 leti hai (13 − 10 = 3) par 16 nahi (16 − 10 = 6). To 2 shelves: `10 13` aur `16`. Jo program sirf `16 − 13 ≤ 3` check karta hai wo teeno 3 ko saath rakhta hai aur 1 print karta hai.

**Example 3:** `3 3 1 3 1`, `d = 0` → 2.

**Kyun ye example?** `d = 0` ke saath shelf sirf barabar martbaan rakhti hai, to jawab alag oonchaaiyon ki ginti hai. Greedy ise bina special case ke sambhaalta hai: `1`s pehli shelf par jaate hain, aur pehla `3` 3 − 1 = 2 > 0 deta hai, to doosri kholta hai.

**Example 4:** oonchaaiyaan `1500000000` aur `1600000000`, `d = 10^9` → 1.

**Kyun ye example?** Fark 10^8 hai, `d` se kaafi neeche, to 1 shelf. Par `1500000000 + 10^9` = 2500000000, jo 2147483647 se zyaada hai. 32-bit `int` me ye sum wrap hokar negative number ban jaata hai, aur `1600000000 > negative` sach hai, to `int` wala program doosri shelf kholta hai.

Edge cases, kisi bhi code se pehle:

- `n = 1`: 1 shelf.
- Saare martbaan barabar: kisi bhi `d` ke liye 1 shelf, `d = 0` ke liye bhi.
- `d = 0`: alag oonchaaiyon ki ginti.
- `d` sabse bade fark jitna ya zyaada: 1 shelf.

### Brute force

Bina kisi greedy idea ke bhi hum chhoti dukaanein theek hal kar sakte hain. Martbaanon ke har subset ke liye, use good mark karo agar uska sabse ooncha minus sabse chhota zyaada se zyaada `d` ho. Phir `best[mask]` nikaalo, `mask` ke martbaan cover karne wale sabse kam good subsets: `mask` ke sabse neeche wale martbaan wala har good subset try karo, aur baaki ke best me 1 jodo.

```
for every mask: good[mask] = (max - min of the jars in mask) <= d
best[0] = 0
for every mask > 0:
    low = lowest jar in mask
    best[mask] = min over good sub ⊆ mask containing low of best[mask - sub] + 1
answer = best[all jars]
```

Ye mask aur sub-mask ke saare pairs par chalta hai: lagbhag 3^`n` steps. `n` ≤ 12 ke liye theek, 2·10^5 ke liye bekaar. Iski keemat ye hai ki ye greedy par bharosa nahi karta, to use test kar sakta hai.

### Optimal

Upar wala sorted greedy. Sort O(`n log n`) leta hai, aur scan O(`n`).

Chalo ise sample 2, dukaan 1 par chalate hain: `130 100 105 141`, `d = 10`. Sorted: `100 105 130 141`. 100 par koi shelf nahi, to shelf 1 `start = 100` ke saath khulti hai. 105 − 100 = 5 ≤ 10: ye judta hai. 130 − 100 = 30 > 10: shelf 2 khulti hai, `start = 130`. 141 − 130 = 11 > 10: shelf 3 khulti hai. Jawab 3.

**Galat mod 1: sort nahi.** Kahaani dukaan me aate martbaanon ki baat karti hai, to jaise aayein waise shelves bharna lubhaata hai: current shelf ka sabse chhota aur sabse ooncha martbaan rakho, aur jab agla martbaan niyam tode to nayi 1 kholo. **Lekin ye galat jawab deta hai!** `d = 3` ke saath `8 1 15 4 9 2` par: 8 shelf kholta hai; 1 7 door hai, to doosri kholta hai; 15 teesri kholta hai; phir 4 15 se door hai, 9 4 se door hai, aur 2 9 se door hai, to har ek 1 aur kholta hai: 3 ki jagah 6 shelves. Statement ne "in any way" kaha tha; input ka order koi shart nahi.

**Galat mod 2: pichhle martbaan se compare karo.** Sort ke baad ek bahut natural loop `if a[i] - a[i-1] > d: shelves++` hai. Ye wahi greedy jaisa dikhta hai, par galat cheez naapta hai. Niyam shelf ke sabse chhote martbaan ke baare me hai, aur chhote kadam jud jaate hain: `d = 3` ke saath `10 13 16` ke kadam 3 ke hain, to ye loop teeno 3 ko 1 shelf par rakhta hai, jiska fark 6 hai. Contest me ye bug ganda hai kyunki dono samples pass hote hain: unme paas-paas ke martbaanon ka har group sanyog se chhota hai. Humare hidden tests me `d` tak ke kadamon me badhti oonchaaiyon ki lambi chains hain.

**Galat mod 3: `int` me `start + d`.** Oonchaaiyaan aur `d` har ek `int` me fit hote hain, to C++ ya Java solution sab kuch `int` me padh kar `a[i] > start + d` test kar sakta hai. `start` aur `d` 2·10^9 ke paas hon to sum 4·10^9 ke paas hai aur overflow hota hai. Java me ye wrap hokar negative ban jaata hai; C++ me signed overflow undefined behaviour hai aur aksar wahi karta hai. Tab har martbaan bahut ooncha dikhta hai aur apni shelf paata hai. Humare tests me 2·10^9 ke paas oonchaaiyaan aur `d` hain.

2 aasaan fixes hain. Oonchaaiyon, `start` aur `d` ke liye 64-bit numbers (`long long`, `long`) use karo. Ya test ko fark ki tarah likho, `a[i] - start > d`: sorted order me `a[i] ≥ start`, aur dono zyaada se zyaada 2·10^9 hain, to fark 0 aur 2·10^9 ke beech hai aur fit hota hai. Humare references dono karte hain, jiska koi kharcha nahi.

> **Note:** Shart ke har `+` aur `*` ke liye poochho "ye kitna bada ho sakta hai?". `int` me fit hone wali 2 values ka sum fit ho, ye zaroori nahi. `x > s + d` ko `x - s > d` likhna comparison ko range ke andar rakhne ka classic tareeka hai, par tabhi jab tum jaante ho ki `x - s` negative aur bada nahi ho sakta.

**C++.** `vector<long long>` me padho, `sort(a.begin(), a.end())`, aur `start` aur `d` ko `long long` rakho. Shelves ki ginti `int` me fit hoti hai. 2·10^5 tak numbers ke saath `ios::sync_with_stdio(false)` wala `cin` kaafi tez hai.

**Java.** Yahan `long[]` par `Arrays.sort` theek hai. Jin sites par doosre log tumhare code ke khilaaf tests bhej sakte hain, wahan primitives ka sort ek khaas order se dheema kiya ja sakta hai; sort se pehle array shuffle karna, ya `Long[]` sort karna, isse bachata hai. Byte buffer ya `StreamTokenizer` se padho; dhyaan do ki `StreamTokenizer` numbers ko `double` me padhta hai, jo 2^53 tak ki values ke liye sateek hai, to 2·10^9 safe hai.

**Python.** 2·10^5 numbers ke liye `sorted(map(int, ...))` aur ek saada loop kaafi tez hain. Python integers kabhi overflow nahi hote, to galat mod 3 nahi ho sakta, par galat mod 1 aur 2 ho sakte hain.

## Code likho

Type karne se pehle check karo:

- Kya scan se pehle array sort hai?
- Kya har martbaan `start` se compare hota hai, jo uski shelf ka pehla martbaan hai, pichhle martbaan se nahi?
- Kya `start`, `d` aur oonchaaiyaan 64-bit hain, ya test fark ki tarah likha hai?
- Kya har dukaan ke liye `shelves` aur `start` reset hote hain?

[[code-tabs]]

Saare 5 versions oonchaaiyaan sort karte hain aur 1 pass karte hain. Nayi shelf tab khulti hai jab abhi koi shelf na ho ya martbaan current shelf ke pehle martbaan se `d` se zyaada upar ho; wo martbaan naya `start` banta hai. Har dukaan output me 1 number jodti hai, jo aakhir me ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: `d = 10` ke saath `130 100 105 141`, phir `d = 0` ke saath `2000000000` ke 2 martbaan.

[[visual:shelves-dry-run]]

Dukaan 1 me shelves 100, 130 aur 141 par khulti hain. Martbaan 105 kabhi shelf nahi kholta: wo 100 se sirf 5 upar hai. Dukaan 2 me pehla martbaan shelf 1 kholta hai, aur doosra usse 0 upar hai, jo `d = 0` ke saath bhi allowed hai. Jawab 3 aur 1 hain.

Edge cases haath se:

- 1 martbaan: shelf 1 khulti hai, jawab 1.
- `d = 0` ke saath `7 7 7 7 7`: har fark 0 hai, jawab 1.
- `d = 0` ke saath `1 2 3 4 5`: har martbaan shelf kholta hai, jawab 5.
- `d = 5` ke saath `1 6 11 16`: shelves `1 6` aur `11 16`, jawab 2.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests me 9 tak martbaan hain, oonchaaiyaan 1 se 20 aur `d` 0 se 6, to chains aur shuffles aam hain. Humara greedy saare 300 par brute force se match hua. "Sort nahi" wala version zyaadatar par alag tha aur "pichhla martbaan" wala lagbhag aadhe par. `int` wala version saare 300 par match hua, kyunki chhote numbers kabhi overflow nahi hote; use sirf humare bade tests pakadte hain.

> **Note:** Chhote numbers wala stress test idea saabit karta hai, types nahi. Limits ke bilkul upar ke kuch haath se bane tests hamesha jodo, yahan 2·10^9 ki oonchaaiyaan aur `d`, ye check karne ke liye ki program unhe jhel leta hai.

**Time complexity:** sort ke liye har dukaan O(`n log n`), kul O(sum of `n` · log); scan khud O(`n`) hai.

**Space complexity:** array ke liye O(`n`).

Dilchasp baatein:

- **Poochho ki sabse chhote element ko kya karna padega.** Uska group `[b_1, b_1 + d]` tak simit hai, aur sirf ye fact greedy de deta hai.
- **Exchange argument ki 1 khaas line hai:** group se element hatana group ko kabhi nahi todta. Jab bhi tumhari shart ke liye ye sach ho, "pehle group ko jitna ho sake bharo" ek mazboot ummeedwaar hai.
- **Padosi ke kadam group ka fark nahi.** Poore group ke niyam ko group ke pehle element ke khilaaf check karna chahiye.

Humne kaise test kiya:

- Brute force bina greedy idea ke saare subsets par chhoti dukaanein hal karta hai.
- Shuffled inputs missing sort pakadte hain.
- `d` tak ke kadamon ki lambi chains pichhle martbaan wala comparison pakadti hain.
- 2·10^9 ke paas oonchaaiyaan aur `d` `int` me `start + d` pakadte hain.
- 2·10^5 chhoti oonchaaiyon ki ek dukaan aur 10^4 chhoti dukaanein speed aur resets check karti hain.

Aam galtiyan:

- Sort na karna.
- Pichhle martbaan se compare karna.
- 32-bit `int` me `start + d`.
- Har dukaan ke liye `shelves` aur `start` reset karna bhoolna.

Live contest me yahan penalty dilane wali sabse sambhavit galti galat mod 2 hai: ye dono samples pass karta hai, bilkul greedy jaisa dikhta hai, aur chain wale pehle test par verdict wrong answer aata hai. Submit se pehle `d = 3` ke saath `10 13 16` try karo aur 2 expect karo.

Is chapter ki related problems: `pair-total-count` (ek aur sorted array jahan sahi comparison sab tay karta hai) aur, sorting wale chapter se, `min-max-pair-sum` (pehle sort, phir proof wala greedy).

Interview follow-ups:

- **Agar har shelf zyaada se zyaada `k` martbaan rakh sake?** Sabse chhote martbaan ke liye wahi exchange argument ab bhi chalta hai, par ab uski shelf range me se zyaada se zyaada `k` martbaan leti hai: `k` sabse chhote lo. To scan tab bhi nayi shelf kholta hai jab current 1 bhar jaaye.
- **Agar print karna ho ki kaunsa martbaan kis shelf par jaata hai?** Oonchaaiyon ki jagah indices ko oonchaai se sort karo, aur scan ke dauraan har index ka shelf number likho.
- **Agar `d` diya na ho, aur theek `m` shelves use karke sabse bada fark jitna ho sake chhota karna ho?** `d` par binary search: kisi candidate `d` ke liye greedy batata hai kitni shelves chahiye, aur `d` badhne par wo number kabhi nahi badhta.
- **Agar martbaan 1-1 karke aayein aur bhavishya jaane bina turant rakhne padein?** Tab koi algorithm minimum ka vaada nahi kar sakta. Offline greedy ko sorted order chahiye, jo "in any way" dhyaan se padhne ki achchi wajah hai.

**Revision card:** sort karo; bache hue sabse chhote martbaan par shelf khulti hai aur `start + d` tak ka har martbaan leti hai; dohraao. Proof: sabse chhote martbaan ki shelf `≤ b_1 + d` wala har martbaan le sakti hai, kyunki doosri shelf se martbaan hatana use kabhi nahi todta. Jaal: sort nahi, pichhle martbaan se compare (`10 13 16`, `d = 3` ko 2 shelves chahiye), aur 32-bit `int` me `start + d` ka overflow.

**Pehle sort karo, sabse chhote martbaan ko apne `d` ke andar ka sab kuch lene do, aur har martbaan ko uski shelf ke pehle martbaan se naapo.**
