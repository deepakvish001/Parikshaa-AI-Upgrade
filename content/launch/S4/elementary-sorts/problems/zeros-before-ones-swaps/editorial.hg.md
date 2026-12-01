## Samasya

**`n` characters `0` aur `1` ki string `s` ek train ke wagons batati hai. 1 move 2 padosi wagons swap karta hai. Sabse kam moves print karo jo har `0` ko har `1` se pehle le aayein.**

```
Input:
7
1010010

Output:
8
```

Har `0` ko dekho aur uske aage ke `1` gino. Place 2 wale `0` ke aage 1 hai, places 4 aur 5 wale har `0` ke aage 2, aur place 7 wale `0` ke aage 3. Ye `1 + 2 + 2 + 3 = 8` hai, aur 8 moves sach me `0000111` tak pahunchne ke liye kaafi hain, aur isse kam nahi chalenge. Ye editorial isi baare me hai ki ye seedhi si ginti hi jawab kyun hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle pakka karo ki move kya hai aur "sabse kam" kya poochh raha hai.

Statement ko tod kar dekho:

- **Move 2 padosiyon ko swap karta hai.** Places `i` aur `i + 1` ke wagons jagah badalte hain. Tum kisi wagon ko doosron ke upar se utha nahi sakte, aur door khade 2 wagons swap nahi kar sakte.
- **Goal `00...011...1` jaisi koi string hai.** `0` aur `1` ki ginti kabhi nahi badalti, to goal string theek 1 hai: saare `0`, phir saare `1`.
- **Hume sabse kam moves chahiye,** moves ki list nahi. Goal tak pahunchne ke kai alag move sequences ho sakte hain; hum sirf ye print karte hain ki sabse chhota kitna chhota hai.
- **Pehle se order me matlab 0.** Saare `0`, saare `1`, ya `0` phir `1`: kuch karna nahi.

Hal ka dhaancha, use jaanne se pehle:

```
s -> (some count over the string) -> one 64-bit number
```

> **Note:** "Sabse kam moves" wale problems me 2 sawaal chhupe hote hain: ek lower bound ("tum ise X se kam me kabhi nahi kar sakte") aur ek plan ("ye raha theek X wala tareeka"). Jawab tabhi saabit hota hai jab dono mil jaayein. Sochte waqt dono dimaag me rakho.

Ye bhes badla hua sorting lesson hai. Galat order wale padosiyon ko swap karna theek wahi hai jo bubble sort karta hai. Sawaal ye hai ki aise kitne swaps chahiye, aur kya hum unhe kiye bina gin sakte hain.

### Input ke sawaal

- String kitni lambi hai? **1 se 2 · 10^5.**
- Kaunse characters? **Sirf `0` aur `1`.** String ke andar koi space nahi.
- Kya ye saari `0` ya saari `1` ho sakti hai? **Haan.** Tab jawab 0 hai.

### Output ke sawaal

- Jawab kitna bada ho sakta hai? `z` zeros aur `o` ones lo, `z + o = n`. Sabse buri string me saare `o` ones pehle aate hain, aur har `0` ko har `1` ke paar jaana hai: `z · o` moves. Ye sabse bada tab hai jab `z = o = 10^5`: **10^10**.
- Kya ye `int` me aata hai? **Nahi.** `int` 2147483647 par rukta hai, lagbhag 2 · 10^9. C++ me `long long` aur Java me `long` chahiye.
- Kya jawab unique hai? **Haan.** Moves ki sabse kam ginti 1 number hai, koi bhi moves use paayein.
- Kya farak padta hai ki pehle kaunse wagons hilaayein? **Ginti ke liye nahi.** Hum dekhenge ki har kaam ka move theek utna hi bhala karta hai, to kaam ke moves (har ek `10` ko `01` banata hai) kisi bhi order me goal tak utne hi moves me pahunchte hain.

Chhote sawaal, aur unme se ek code me ek type pehle hi tay kar deta hai.

## Hal tak pahuncho

Chalo kuch strings haath se karte hain.

**Example 1:** `1010010` → 8.

**Kyun ye example?** Isme 2 tarah ke wagons mile hain, 2 padosi `0` hain jinke aage `1` ki ginti same hai, aur iska jawab itna chhota hai ki move dar move check ho sake.

**Example 2:** `00011` → 0.

**Kyun ye example?** Ye pehle se order me hai. Solution ko 0 print karna chahiye, crash nahi, negative number nahi.

**Example 3:** `1100` → 4.

**Kyun ye example?** Ye sabse natural galat idea pakadta hai. Kisi bhi 2 wagons ke free swaps ke saath place 1 ko place 4 se aur place 2 ko place 3 se badalna 2 swaps leta. Par wo wagons padosi nahi hain. Padosi moves ke saath jawab 4 hai.

Chalo Example 3 me sach me wagons hilaate hain, ek ek move, keemat mehsoos karne ke liye:

- `1100`: places 2 aur 3 swap → `1010`.
- `1010`: places 1 aur 2 swap → `0110`.
- `0110`: places 3 aur 4 swap → `0101`.
- `0101`: places 2 aur 3 swap → `0011`.

4 moves. Har `0` left ki taraf 2 places chala, har ek 2 `1` ke paar. 2 zeros guna 2 ones 4 hai.

Ab dekhte hain ki ek move wagons ke ek pair ke saath kya kar sakta hai. Places `i < j` ke pair ko **bad pair** kaho jab `s[i] = 1` aur `s[j] = 0`: koi khaali wagon kisi bhare wagon ke aage kahin khada hai. Goal string me ek bhi bad pair nahi. Example 1, `1010010`, me unhe place 1 se gino:

- place 2 wala `0` place 1 ke `1` ke saath bad pair banata hai: 1 pair;
- place 4 wala `0` places 1 aur 3 ke `1` ke saath: 2 pairs;
- place 5 wala `0` unhi 2 ke saath: 2 pairs;
- place 7 wala `0` places 1, 3 aur 6 ke `1` ke saath: 3 pairs.

8 bad pairs, aur jawab 8 hai. Ye sanyog nahi hai.

Kyun, ye raha. Ek move places `i` aur `i + 1` ke 2 padosiyon ko swap karta hai. Sirf un 2 wagons wala pair apna order badalta hai; baaki har pair apna order rakhta hai, kyunki koi aur wagon kisi ke paar nahi jaata. To:

- `10` ko `01` me swap karna **theek 1** bad pair hataata hai.
- `01` ko `10` me swap karna theek 1 bad pair banata hai.
- `00` ya `11` swap karna kuch bhi nahi badalta.

To **koi move 1 se zyada bad pair nahi hata sakta**. Agar string me `B` bad pairs hain, to tumhe kam se kam `B` moves chahiye: ye lower bound hai. Aur theek `B` moves wala plan bhi hai: jab tak string order me nahi, usme kahin na kahin `1` ke theek baad `0` hai, aur us pair ko swap karna 1 bad pair hataata hai. `B` baar dohraao aur koi nahi bachta. Lower bound aur plan mil gaye, to jawab `B` hai.

> **Note:** Bad pairs ka ek naam hai: **inversions**, wo pairs jo galat order me khade hain. Order se bahar pair ka padosi swap inversion count ko theek 1 se badalta hai. Isiliye bubble sort utne hi swaps karta hai jitne list me inversions hain, aur insertion sort utne hi shifts.

### Brute force

Pehla program jo lagbhag har koi likhta hai bas moves karta hai. String par bubble sort chalao: left se sweep karo, aur jab bhi `1` ke theek baad `0` ho, unhe swap karo aur 1 gino. Jab kisi sweep me koi swap na ho, ruk jao.

```
swaps = 0
repeat:
    moved = false
    for i = 1 to n - 1:
        if s[i] == '1' and s[i + 1] == '0':
            swap s[i], s[i + 1]; swaps = swaps + 1; moved = true
until not moved
print swaps
```

Chalo ise Example 1, `1010010`, par sweep dar sweep check karte hain:

- Sweep 1: ye places 1 aur 2, phir 3 aur 4, phir 4 aur 5, phir 6 aur 7 par swap karta hai: 4 swaps, `0100101` milta hai.
- Sweep 2: 3 swaps, `0001011` milta hai.
- Sweep 3: 1 swap, `0000111` milta hai.
- Sweep 4: koi swap nahi, to loop ruk jaata hai.

`4 + 3 + 1 = 8`, bad pairs ki ginti ke barabar. Sweep 1 me place 3 se shuru hua `1` 2 places chalta hai, place 5 tak, kyunki sweep use right ki taraf le jaata rehta hai. To 1 sweep kai swaps kar sakta hai, par har ek swap phir bhi sirf 1 bad pair theek karta hai, aur total 8 se kam nahi ho sakta. Aakhri sweep koi swap nahi karta; wo bas saabit karta hai ki kuch karne ko nahi bacha, jo lesson ka early stop hai. Swaps ki jagah sweeps ginna yahan 4 dega, ek alag aur galat cheez: passes ki ginti moves ki ginti nahi hai.

Upar ke tark se har swap 1 bad pair hataata hai, to ye theek `B` print karta hai, sahi jawab. Mushkil time ki hai. Ye ek ek karke `B` swaps karta hai, aur `B` 10^10 ho sakta hai. Khaali sweeps ko chhod bhi do, to 10^10 steps 1-second limit se bahut zyada lenge; ye tez C++ me lagbhag 10 seconds ka sirf swapping hai, aur sweeps milkar lagbhag `n² / 2 = 2 · 10^10` comparisons banate hain.

Ek aur bhi seedha brute force hai: moves ka har possible sequence breadth first try karo, jab tak goal string na aa jaaye. Ye "sabse kam" ko seedha saabit karta hai, bina kisi tark ke, aur isi se is problem ke tests chhoti strings par check hue. Par jitni strings ye dekhta hai wo `0` rakhne ke tareekon ki tarah badhti hain, aur lagbhag 20 wagons ke baad ye bekaar hai.

Ab lalchaane wala galat mod. "Goal me pehli `z` places par `0` hain, jahan `z` `0` ki ginti hai. Un pehli `z` places ke andar har `1` galat jagah hai, aur har ek peeche ke galat jagah wale `0` se badal sakta hai. To jawab pehli `z` places me `1` ki ginti hai." **Par ye galat jawab deta hai!** `1100` par ye 2 kehta hai. Wo ginti sabse kam swaps hai jab tum **kisi bhi** 2 wagons swap kar sako. Yahan places 1 aur 4 ka badla 1 move nahi; padosi moves se ye kai moves leta hai. Idea ek alag problem ke liye sahi hai, aur statement ka shabd "padosi" use bahar karta hai.

Doosra galat mod disha ka hai. Har `0` ke liye uske **baad** ke `1` ginna pairs `0 ... 1` ginta hai, jo pehle se sahi order me hain. `1010010` par ye 4 deta hai, acche pairs ki ginti, bure nahi.

### Optimal

Hume `B` chahiye, pairs `1 ... 0` ki ginti. Saare pairs `i < j` seedhe ginna phir O(n²) hai, lagbhag 2 · 10^10 checks. Par pairs ko ek ek karke dekhne ki zaroorat nahi. String ko left se ek baar chalo aur 1 number rakho: `ones`, ab tak kitne `1` dekhe. Jab `0` aaye, to un `ones` wagons me se har ek uske aage khada hai aur uske saath bad pair banata hai, aur aage right ka koi `1` nahi banata. To hum total me `ones` jodte hain.

```cpp
long long ones = 0, swaps = 0;
for (int i = 0; i < n; i++) {
    if (s[i] == '1') ones++;
    else swaps += ones;   // this 0 must pass every 1 to its left
}
cout << swaps << "\n";
```

```java
long ones = 0, swaps = 0;
for (int i = 0; i < n; i++) {
    if (s.charAt(i) == '1') ones++;
    else swaps += ones;   // this 0 must pass every 1 to its left
}
System.out.println(swaps);
```

Har bad pair theek ek baar gina jaata hai: uske `0` par, jab uska `1` pehle se `ones` me hai. Ek pass, O(n).

Isi number ko dekhne ka ek doosra tareeka bhi hai. `0` ko left se `k = 1, 2, ..., z` number do, aur `pos_k` ko `k`-th `0` ki place maano. Goal me use place `k` par khada hona hai, to wo left ki taraf `pos_k - k` places chalta hai, aur ye fark `pos_k - k` theek uske aage ke `1` ki ginti hai. Saare `0` par `pos_k - k` jodna Example 1 par wahi 8 deta hai: `0` places 2, 4, 5, 7 par hain, to `(2 - 1) + (4 - 2) + (5 - 3) + (7 - 4) = 1 + 2 + 2 + 3 = 8`. Ye accha check hai ki har `0` sirf left jaata hai aur zaroorat se zyada door kabhi nahi.

> **Note:** C++ aur Java me `ones` aur `swaps` dono 64-bit hone chahiye. `ones` khud 2 · 10^5 se neeche rehta hai, par `swaps += ones` 10^10 tak jod deta hai. Agar `swaps` `int` hai, to sum chupchaap wrap ho jaata hai aur tumhe galat, shayad negative, number milta hai bina kisi error message ke.

## Code likho

Submit karne se pehle sanity checks:

- Kya total `long long` / `long` hai?
- Kya `ones` `1` par badhta hai aur `0` par juda jaata hai, ulta nahi?
- Kya walk left se chalta hai, taaki `ones` har `0` ke **aage** ke wagons gine?
- Kya string 1 token ki tarah padhi gayi? Usme spaces nahi, to `cin >> s` aur `in.next()` poori padh lete hain.
- Jis string me kisi `0` se pehle `1` nahi, kya wo 0 print karti hai?

[[code-tabs]]

C++ aur C dono counters `long long` me rakhte hain; Java `long` use karta hai aur string `In` reader ke `next()` se padhta hai. Python ke integers kabhi overflow nahi hote, aur wo bytes seedhe compare karta hai (byte value 49 character `1` hai). JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 10^10 ka total saada number me safe hai. Saare 5 string par 1 pass karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur khaali wagons ka counter aur moves ka total badhte dekhte hain.

[[visual:wagon-swaps-dry-run]]

Khaali wagons guzarne ke saath `1` ki ginti 1, 2 aur phir 3 tak chadhti hai. Har bhara wagon us waqt ki ginti jodta hai: 1, phir 2, 2, aur aakhir me 3. Total 8 par khatam hota hai.

**Time complexity:** O(n). Har wagon par 1 comparison aur 1 jod wala 1 pass: 2 · 10^5 steps, jabki simulation me 10^10 tak swaps.

**Space complexity:** string ke alawa O(1).

Dilchasp baatein:

- **Galat pair ka har padosi swap theek 1 inversion theek karta hai.** Yahi ek fact lower bound aur plan dono deta hai, aur ye lesson ke bubble sort analysis ka dil hai.
- **Bubble sort ki swap ginti aur insertion sort ki shift ginti ek hi number hai,** inversion count. `0/1` string ke liye hum inversions 1 pass me gin sakte hain, kyunki sirf 2 values hain. Aam list ke liye zyada chahiye: wo is chapter ka task `bubble-swap-tally` hai, aur baad me merge sort unhe O(n log n) me ginta hai.
- **Free swaps aur padosi swaps alag problems hain.** Free swaps me jawab aage wale hisse me `1` ki ginti hai (zyada se zyada `n / 2`); padosi swaps me ye `n² / 4` tak ho sakta hai. Hamesha check karo ki kaunse moves allowed hain.
- **"Mere left me kya hai" se ginna ek pattern hai.** Pair ginne wale kai tasks 1 pass ban jaate hain jab tum har element ke liye poochho ki kitne pehle wale elements uske saath pair banate hain.

Aam galtiyan:

- `int` total, jo badi strings par overflow hota hai.
- Pehli `z` places me `1` ginna, free swaps ka jawab.
- Har `0` ke baad ke `1` ginna, galat disha.
- Swaps simulate karna, sahi par bahut slow.
- Java me string ko slow reader se character dar character padhna; ek `next()` kaafi hai.

Tests jo edge cases cover karte hain: kisi bhi wagon ke saath `n = 1`; dono order me 2 wagons; sirf `0` aur sirf `1`, poori length 2 · 10^5 par bhi; `0` se aur `1` se shuru hone wali alternating strings; kisi bhi sire par ek galat jagah wala wagon; har `1` har `0` se pehle, sabse bade jawab 10^10 ke saath aur 2.5 · 10^9 wala case jo `int` ko thode se todta hai; kam aur bahut `1` wali random strings; aur barabar wagons ki lambi lines.

Interview ke follow-ups:

- **Agar `1` aage ja sakte hon, jo bhi sasta ho?** Pairs `0 ... 1` usi tarah gino (har `1` par `zeros` jodo) aur 2 ginti me se chhoti print karo.
- **Agar wagon 3 tarah ke hon, `0`, `1` aur `2`, isi order me rakhne hon?** Jawab phir bhi inversions ki ginti hai: ab tak dekhe har tarah ki ginti rakho, aur har wagon par badi tarah wali ginti jodo.
- **Agar wagons peeche se 1-1 karke judte hon, aur har ek ke baad jawab print karna ho?** Wahi walk ye pehle se karta hai: naya `1` sirf `ones` badhata hai, naya `0` total me `ones` jodta hai, to har wagon ke baad jawab chalta hua total hai.
- **Kya tum khud moves print kar sakte ho?** Haan, par wo 10^10 tak ho sakte hain, to sirf chhote inputs ke liye: bubble sort 1 valid sabse chhota sequence deta hai.

**Jab har move theek 1 galat pair theek kare, to sabse kam moves galat pairs ki ginti hai; moves karne ki jagah unhe chalte total se gino.**
