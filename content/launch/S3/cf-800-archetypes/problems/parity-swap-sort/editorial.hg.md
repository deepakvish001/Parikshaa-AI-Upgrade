## Samasya

**Weights ki `t` rows me se har ek ke liye batao ki kya odd sum wale 2 padosiyon ke swaps se row halke se bhaari tak sort ho sakti hai. YES ya NO print karo; koi bhi letter case chalega.**

```
Input:
4
5
1 4 3 6 5
3
7 5 2
4
2 4 6 8
3
6 4 9

Output:
YES
NO
YES
NO
```

`1 4 3 6 5` me `4` aur `3` swap karo (sum 7), phir `6` aur `5` (sum 11), aur row `1 3 4 5 6` ho jaati hai. `7 5 2` me weights `7` aur `5` dono odd hain, to wo kabhi swap nahi ho sakte, aur `7` hamesha `5` ke aage rehta hai. `2 4 6 8` pehle se sorted hai, to 0 swaps kaafi hain. `6 4 9` me even weights `6` aur `4` galat order me fanse hain.

## Samasya samjho

Apne shabdon me: hamare paas numbers ki ek row hai. Ek move paas paas khade 2 numbers chunta hai, 1 even aur 1 odd, aur unhe swap karta hai. Hum jitne chahein utne moves kar sakte hain, ek bhi nahi bhi. Kya row non-decreasing ban sakti hai?

Jo phrases maayne rakhte hain:

- **"paas paas khade 2 weights".** Sirf padosi swap hote hain, kabhi door khade 2 weights nahi. Ye 1 shabd, padosi, is problem aur ek aasaan problem ka fark hai. Us aasaan problem se hum ek galat mod ke roop me milenge.
- **"2 weights ka sum odd hai".** Sum theek tab odd hai jab 1 number even ho aur doosra odd. To rule asal me kehta hai: sirf ek even weight aur ek odd weight swap ho sakte hain. 2 even weights aapas me kabhi swap nahi hote, aur 2 odd weights bhi nahi.
- **"non-decreasing", "barabar weights kisi bhi order me khade ho sakte hain".** Lakshya `a_1 ≤ a_2 ≤ ... ≤ a_n` hai. Paas paas barabar weights theek hain. Ye yaad rakho: `≤` ki jagah `<` wala laaparwaah check `2 2` ko NO bana deta hai.
- **"shaayad ek bhi nahi".** Jo row pehle se sorted hai wo YES hai, chahe usme koi move mumkin hi na ho, jaise `2 4 6 8`.
- **"`t` rows" aur "`n` ka sum zyaada se zyaada 10^5 hai".** Saari rows milkar zyaada se zyaada 10^5 weights. Hum har weight kuch baar padh sakte hain, par orders me search nahi kar sakte.

Budget: `n` weights ki row ke `n!` tak orders hain. `n = 8` par ye pehle hi 40320 hai, aur `n = 20` par 10^18 se zyaada. Pahunchne wale orders me search karna sirf chhoti rows jaanchne ka tool hai. Hume aisa rule chahiye jo row ek baar padhe.

Ye chapter aasaan problems ko families me baantta hai. Ye ek khaas tarah ka **parity** problem hai: move allowed hai ya nahi, ye odd aur even par nirbhar hai. Aise problems me pehla sawaal "move kya kar sakta hai" nahi, balki "move kya kabhi nahi kar sakta" hai.

> **Note:** Jab moves parity se seemit hon, pehla sawaal: hum koi bhi moves karein, kya wahi ka wahi rehta hai? Aisi fixed baat ko **invariant** kehte hain. Agar lakshya invariant todta hai, to jawab NO hai, aur koi search nahi chahiye.

## Hal tak pahuncho

**Pehla sawaal:** ek move kya kabhi nahi badalta?

Ek move ek even weight ko ek odd weight se swap karta hai. Sirf even weights dekho, aur odd wale bhool jao. Move se pehle even weights left se right kisi order me khade hain. Move 1 even weight leta hai aur use 1 jagah khiskaata hai, 1 odd weight ke aage se. Wo kisi aur even weight ke aage se nahi nikalta. To even weights ka order, left se right padha jaaye to, move ke baad bhi wahi hai. Odd weights ke liye bhi yahi sach hai.

To hamare paas ek invariant hai: **even weights apna left-to-right order hamesha rakhte hain, aur odd weights bhi.** Hum ise chhote cases par haath se test karte hain.

**Example 1:** `1 4 3 6 5` → YES.

**Kyun ye example?** Ye pehla sample hai, aur ye dikhata hai ki moves kya kar sakte hain. Even weights `4 6` hain, order me. Odd weights `1 3 5` hain, order me. Row sorted nahi hai, par har kind hai. 2 moves ise theek karte hain: `4 3` swap karke `1 3 4 6 5` pao, phir `6 5` swap karke `1 3 4 5 6`. Har move ne ek even aur ek odd weight ko sahi order me rakha, aur 1 kind ke andar ka order kabhi nahi chhua.

**Example 2:** `7 5 2` → NO.

**Kyun ye example?** Odd weights `7 5` hain, galat order me. Invariant se, `7` hamesha `5` ke aage rehta hai. Sorted row `2 5 7` me `5` `7` ke aage hai. To sorted row pahunch se bahar hai. Dhyaan do ki humne koi move try nahi kiya; akele invariant ne jawab de diya.

**Example 3:** `3 2 1` → NO.

**Kyun ye example?** Ye jaal hai. Yahan padosiyon ka har jodaa swap ho sakta hai: `3 2` ka sum 5 hai, `2 1` ka sum 3. To lagta hai ki row sort ho sakti hai. Par odd weights `3 1` hain, galat order me, aur even `2` unke beech me hai. Chalo haath se check karte hain. `3 2 1` se hum `2 3 1` ya `3 1 2` tak pahunch sakte hain. `2 3 1` se jodaa `3 1` 2 odd weights hain, to akela move wapas jaata hai. `3 1 2` se bhi yahi. To sirf 3 orders tak pahunch hai: `3 2 1`, `2 3 1` aur `3 1 2`. Sab me `3` `1` ke aage hai. Jawab NO hai, jaise invariant kehta hai.

**Example 4:** `2 2 1` → YES.

**Kyun ye example?** Barabar weights. Even weights `2 2` hain, jo non-decreasing hai, kyunki barabar allowed hai. `1` ko aage le jao: `2 1 2`, phir `1 2 2`. Sorted. Jo check har kind ko strictly increasing maange wo yahan NO bolega.

**Example 5:** `4 2` → NO, aur `9` → YES.

**Kyun ye example?** `4 2` me sirf even weights hain, to koi move mumkin hi nahi, aur ye sorted nahi hai. Akela weight hamesha sorted hai.

**Guess:** jawab theek tab YES hai jab even weights, left se right padhe jaayein to, non-decreasing hon, aur odd weights, left se right padhe jaayein to, non-decreasing hon.

Har example maanta hai. Par phir se: examples proof nahi hain. 1 direction hum dikha chuke hain (agar koi kind order se bahar hai, jawab NO hai). Doosri direction, "agar dono kinds order me hain, to row sach me sort ho sakti hai", saaf nahi hai. Shaayad koi even weight atak jaaye aur kisi cheez ke aage se na nikal paaye? Hume ise prove karna hoga.

**Lalchaane wala galat mod.** Kai log shortcut try karte hain: "ek move alag kinds ke kinhi bhi 2 padosiyon ko theek kar sakta hai, to asli dikkat sirf same kind ke 2 padosi galat order me hain". Wo program padosiyon ka har jodaa dekhta hai, aur NO sirf tab bolta hai jab 2 padosi same kind ke hon aur left wala bhaari ho. Ye saare 3 samples pass karta hai. **Lekin ye galat jawab deta hai!** `3 2 1` par ye sirf jode `3 2` aur `2 1` dekhta hai, dono alag kinds ke, aur YES bolta hai. 2 odd weights `3` aur `1` galat order me hain, par wo padosi nahi, to check unhe kabhi compare nahi karta. Invariant poori kind ke baare me hai, sirf padosiyon ke baare me nahi.

### Brute force

Shuru se pahunchne wale saare orders queue ke saath dhoondho, jaise hum maze explore karte hain. Har order se, odd sum wale padosiyon ka har jodaa try karo aur unhe swap karo. Agar sorted order dikhe, jawab YES; agar search khatam ho jaaye, jawab NO.

```
start = a; goal = sorted(a)
seen = {start}; queue = [start]
while queue not empty:
    cur = queue.pop_front()
    if cur == goal: return YES
    for i in 0 .. n-2:
        if cur[i] + cur[i+1] is odd:
            nxt = cur with positions i and i+1 swapped
            if nxt not in seen: add it to seen and queue
return NO
```

Ye statement ke rules ko bilkul follow karta hai, to ye sahi hai. Par ye `n!` tak orders visit kar sakta hai. `n = 8` par ye theek hai; `n = 15` par ye 10^12 se zyaada hai. Hum ise stress test ke liye rakhte hain.

### Optimal

Hum guess prove karte hain: **YES theek tab jab har kind left se right non-decreasing ho.**

**Proof, part 1: agar 1 kind order se bahar hai, to jawab NO hai.** Maan lo 2 even weights `x` aur `y` aise khade hain ki `x` `y` se pehle hai aur `x > y`. Ek move ek even weight ko ek odd weight se swap karta hai, to koi move kabhi 1 even weight ko doosre ke aage nahi le jaata. To har pahunchne wale order me `x` `y` se pehle rehta hai. Sorted row me har bhaari weight har halke weight ke baad khada hai, to `x` ko `y` ke baad hona chahiye. Sorted row tak pahunch nahi. Yahi tark 2 odd weights ke liye bhi chalta hai.

**Proof, part 2: agar dono kinds order me hain, to row sort ho sakti hai.** Hum bubble sort use karte hain aur dikhate hain ki jo bhi swap wo chahta hai wo allowed hai.

Bubble sort 1 step dohraata hai: 2 padosi `a_i > a_{i+1}` dhoondho, aur unhe swap karo. Aisa har swap galat order wala theek 1 jodaa hataata hai, aur koi nahi jodta, to zyaada se zyaada `n · (n - 1) / 2` steps ke baad koi padosi galat order me nahi, matlab row sorted hai.

Ab aisa koi bhi step lo, `a_i > a_{i+1}` ke saath. Kya ye 2 weights same kind ke ho sakte hain? Tab 1 kind ke 2 weights galat order me khade honge. Par har kind ke andar ka order kabhi nahi badalta, aur shuru me har kind non-decreasing thi. To har kind ke andar, bhaari weight kabhi halke se pehle nahi khada. To `a_i` aur `a_{i+1}` alag kinds ke hain, unka sum odd hai, aur swap allowed hai. Bubble sort ka har step ek legal move hai, aur bubble sort sorted row par khatam hota hai.

Dono directions sach hain. Dekho proof ne invariant do baar use kiya: ek baar NO kehne ke liye, aur ek baar ye dikhane ke liye ki bubble sort kabhi mana kiya hua swap nahi maangta.

To algorithm 1 pass hai. Aakhri dekha gaya even weight aur aakhri dekha gaya odd weight rakho. Har naye weight ko uski apni kind ke aakhri weight se compare karo. Agar wo chhota hai, wo kind order se bahar hai.

```
lastEven = 0; lastOdd = 0; ok = true
for x in a:
    if x is even:
        if x < lastEven: ok = false
        lastEven = x
    else:
        if x < lastOdd: ok = false
        lastOdd = x
answer YES if ok else NO
```

Hum dono "last" values 0 se shuru karte hain, jo har weight se kam hai, kyunki weights kam se kam 1 hain. Keemat har row par `O(n)` aur `O(1)` extra memory hai.

**Galat mod 2: "dono kinds hain to YES".** Ek aur mashhoor guess: "agar kam se kam 1 even aur 1 odd weight hai, hum kuch bhi kahin bhi le ja sakte hain, to YES; sirf 1 kind ho to YES tabhi jab pehle se sorted". Ye turant fail hota hai: sample 1 ke `7 5 2` me dono kinds hain, aur jawab NO hai. Wo rule ek alag problem ka sahi jawab hai, jahan odd sum wale koi bhi 2 weights swap ho sakte hain, sirf padosi nahi. Wahan ek odd weight 2 even weights ki adla-badli me helper ban sakta hai. Sirf padosiyon ke saath koi helper 2 even weights ko ek doosre ke aage nahi nikaal sakta. Yaad kiya hua rule dobara use karne se pehle "paas paas" padho.

**Galat mod 3: strict comparison.** Sahi idea, par failure test `x <= lastEven` ke saath. Tab `2 2 1`, jo Example 4 ke hisaab se YES hai, NO ban jaata hai, kyunki doosra `2` pehle se strictly bada nahi. Statement "non-decreasing" kehta hai, aur barabar weights kisi bhi order me khade ho sakte hain.

> **Note:** Statement me "sorted" ka matlab lagbhag hamesha non-decreasing hota hai. Barabar values jaan boojhkar check karo: `2 2` jaisa test kuch kharch nahi karta aur har wo `<` pakadta hai jo `≤` hona chahiye tha.

**C++ details.** Weights `int` me fit hote hain (zyaada se zyaada 10^6). Hum row store hi nahi karte: har weight padhte hain aur use turant `lastEven` ya `lastOdd` se compare karte hain. `ios::sync_with_stdio(false)` ke baad `cin` se padho, aur saare jawab 1 string me banao.

**Java details.** Ek chhota byte reader, ya `StreamTokenizer`, 10^5 numbers ke liye kaafi fast hai. `Scanner` se bacho. Jawab `StringBuilder` me jama karo. Saare weights positive hain, to yahan `x % 2 == 0` safe even test hai; negative numbers ke saath bhi `== 0` safe rehta, par odd ke liye `== 1` nahi.

## Code likho

Type karne se pehle statement se checklist:

- Kya hum har weight ko sirf **uski apni** kind ke aakhri weight se compare karte hain, padosi se nahi?
- Kya failure test `x < last` (strict) hai, taaki barabar weights pass hon?
- Kya hum har row ke liye `lastEven`, `lastOdd` aur `ok` reset karte hain?
- Kya har jawab theek `YES` ya `NO` hai, har line me 1?

[[code-tabs]]

Python version row ko 2 lists me baantta hai, even weights aur odd weights, aur har list check karta hai, jo padhne me aasaan hai. C++, Java, C aur JavaScript versions yahi 2 variables ke saath 1 pass me karte hain, lists store kiye bina.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: `1 4 3 6 5`, `7 5 2`, `2 4 6 8` aur `6 4 9`.

[[visual:parity-swap-dry-run]]

`1 4 3 6 5` ke liye even weights `4 6` hain aur odd weights `1 3 5`: dono order me, to YES. `7 5 2` ke liye odd weights `7 5` order se bahar hain: NO. `2 4 6 8` ke liye koi odd weight nahi, aur even weights order me hain: YES. `6 4 9` ke liye even weights `6 4` order se bahar hain: NO.

Pehle 3 samples chalao. "Sirf padosi" wala program saare pass karta hai, to hum aise haath ke tests jodte hain jo use, aur baaki galat ideas ko, todein:

- `3 2 1`: odd weights `3 1` order se bahar hain, par kabhi padosi nahi. NO.
- `2 2 1`: barabar even weights. YES.
- `7 5 2`: dono kinds hain, phir bhi NO.
- `9`: 1 weight. YES.

Phir stress test: bahut saari chhoti rows par brute force vs hamara solution, weights 1 se 6 tak, taaki dono kinds aur repeats baar baar aayein.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamare liye saare 300 rounds match hue. Yahi loop "sirf padosi" wale program ke saath round 1 me fail hota hai, row `3 6 6 5 4 5` par. Even weights `6 6 4` order se bahar hain, par `6` aur `4` padosi nahi, to program YES bolta hai. Brute force NO bolta hai, invariant ki tarah.

Time ke liye sabse bada input maayne rakhta hai: 10^5 weights. C++ solution ko lagbhag 0.01 seconds lagte hain, Python solution ko lagbhag 0.06 seconds.

> **Note:** Jab move sirf kuch jodon ke liye allowed ho, dhoondho ki moves kya nahi badal sakte. Invariant NO side muft me deta hai. Phir YES side ek plan dikhakar prove karo, yahan bubble sort, jo sirf allowed moves maange.

**Time complexity:** har row par O(n), saari rows par O(sum of `n`).

**Space complexity:** 1-pass versions me input ke alawa O(1); Python version me O(n), jo 2 lists banata hai.

Dilchasp baatein:

- **Invariant bina search ke NO bata deta hai.** Har kind ke andar ka order kabhi nahi badalta, to order se bahar kind matlab turant NO.
- **Bubble sort YES side prove karta hai.** Wo sirf galat order wale padosi swap karta hai, aur invariant dikhata hai ki aise padosi hamesha alag kinds ke hote hain.
- **Padosi banaam koi bhi jodaa.** "Padosi" ki jagah "koi bhi 2 weights" wale same parity rule ka jawab alag hai. Statement ka 1 shabd poora solution badal deta hai.

Aam galtiyan:

- Sirf same kind ke padosiyon ke jode check karna.
- "Koi bhi 2 weights" wala rule use karna: dono kinds hon to YES.
- `x <= last` test karna aur barabar weights par fail hona.
- Rows ke beech 2 "last" values reset karna bhoolna.

Is chapter ke related problems: `odd-sum-split` (odd numbers ginna jawab tay karta hai) aur `sort-and-pair-heights` (pehle sorting, phir proof ki sorted order ke padosi sabse achhe jode hain).

Interview follow-ups:

- **Agar odd sum wale koi bhi 2 weights swap ho sakein, sirf padosi nahi?** Tab jawab YES hai jab row pehle se sorted ho ya dono kinds hon. Dono kinds ke saath, ek odd weight 2 even weights ki jagah 3 swaps me badalne me madad kar sakta hai, to har order tak pahunch hai.
- **Sabse kam moves kitne?** 2 padosiyon ka swap galat order wale jodon ki ginti theek 1 se badalta hai, to hume kam se kam utne moves chahiye jitne aise jode hain. Bubble sort theek utne use karta hai. To jawab `i < j` aur `a_i > a_j` wale jodon ki ginti hai. Unhe merge sort se `O(n log n)` me gino.
- **Agar sirf even sum wale padosi swap ho sakein?** Tab even weight kabhi odd ke aage se nahi nikalta, to kinds ka pattern fixed hai. 1 kind ka har lamba run apne andar sort ho sakta hai, aur kuch nahi. Har run sort karo aur check karo ki poori row sorted hai ya nahi.

**Jab moves seemit hon, poocho ki wo kya kabhi nahi badal sakte: yahan har kind apna order rakhti hai, to check karo ki har kind sorted hai, aur YES side bubble sort se prove karo.**
