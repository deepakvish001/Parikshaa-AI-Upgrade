## Samasya

**`t` test cases hain. Har ek me `n` items bik rahe hain: item `i` ki keemat `a_i` rupees hai aur wo stall `c_i` par bikta hai. Theek 2 alag items kharido jo 2 alag stalls se aaye hon, aur kam se kam paise do. Wo sabse chhota total print karo, ya `-1` agar aisa koi pair nahi hai.**

```
Input:
3
5
8 2 6 3 9
1 1 2 1 3
2
6 6
2 2
2
10 1
1 2

Output:
8
-1
11
```

Pehle test me 2 sabse saste items 2 aur 3 ke hain, par dono stall 1 ke hain, to wo pair rule todta hai. Sabse achcha allowed pair hai 2 wala item (stall 1) aur 6 wala item (stall 2): total 8. Doosre test me dono items stall 2 ke hain, to koi pair allowed nahi aur jawab `-1` hai. Teesre test me ek hi pair hai aur wo allowed hai: 10 + 1 = 11.

## Samasya samjho

Kahaani: Nagpur se ek school trip ek food street par rukti hai. Teacher Farida kehti hain ki har student theek 2 snacks kharidega, aur 2 snacks 2 alag stalls se aane chahiye, taaki zyaada stall waale kuch kamaayen. Ravi kam se kam kharch karna chahta hai. Kahaani ke bina: (price, stall) pairs ki list me se alag stalls wali 2 entries chuno jinki prices ka sum sabse chhota ho.

Ye ek **min/max** problem hai, is chapter ka doosra archetype. Min/max problem me jawab sabse chhoti ya sabse badi values se banta hai, aur kaam ye pata karna hai ki theek kaun si values.

Wo shabd jo problem tay karte hain:

- **"Exactly 2 different items".** Item `i` aur item `j` me `i ≠ j` hona chahiye. 2 items ki price same ho sakti hai; wo phir bhi alag items hain.
- **"From 2 different stalls".** Hume `c_i ≠ c_j` chahiye. Yahi 1 rule poori mushkil hai. Iske bina jawab 2 sabse chhoti prices hota.
- **"Or `-1`".** Agar har item ek hi stall se hai, to koi pair allowed nahi. Ye `n = 1` par bhi hota hai.
- **`a_i ≤ 2 · 10^9`.** Har price 32-bit `int` me aa jaati hai, jo 2147483647 tak rakhta hai. 2 prices ka sum 4 · 10^9 tak ja sakta hai, jo nahi aata.

> **Note:** Ek value `int` me aati hai, iska matlab ye nahi ki aisi 2 values ka sum bhi aayega. Sabse bada jawab dekho, sabse bada input nahi. Yahan wo 4 · 10^9 hai, to total ke liye C++ me `long long` aur Java me `long` chahiye.

Hal ka dhaancha:

```
read t -> for each test: read n, the prices, the stalls -> cheapest allowed pair or -1 -> print 1 number
```

## Hal tak pahuncho

Min/max problem me **pehla sawaal jo poochna hai**: *best jawab kaun se items use kar sakta hai?* Agar hum saabit kar dein ki koi best jawab hamesha sabse saste item ko rakhta hai, to search saare pairs se ghat kar 1 loop ban jaati hai. To us idea par bharosa karne se pehle chhote cases par use test karte hain.

**Example 1:** prices `8 2 6 3 9`, stalls `1 1 2 1 3` → 8.

**Kyun ye example?** Ye jaal hai. 2 sabse sasti prices 2 aur 3 hain, aur dono stall 1 ki hain. Sabse saste item (price 2, stall 1) ko kisi doosre stall ka partner chahiye. Stall 2 ek item 6 ka bechta hai aur stall 3 ek 9 ka, to partner 6 hai aur jawab 8 hai. Dhyaan do ki sabse sasta item ab bhi jawab me hai. Sirf uska partner badla.

**Example 2:** prices `6 6`, stalls `2 2` → `-1`.

**Kyun ye example?** Har item 1 stall se hai. Items ka pair hai, par stalls ka pair nahi. Jawab `-1` `n` ke chhote hone ki wajah se nahi; stalls ki wajah se hai.

**Example 3:** prices `3 3 1 1`, stalls `2 2 2 4` → 2.

**Kyun ye example?** Isme ties hain. Price 1 wale 2 items alag stalls (2 aur 4) ke alag items hain, to wo total 2 ka legal pair banate hain. Same price ka matlab same item nahi.

**Example 4:** prices `1 2 3 50`, stalls `3 3 3 4` → 51.

**Kyun ye example?** Yahan 3 sabse saste items sab stall 3 ke hain. Stall 3 ke bahar ke items 50 ke hain. Jawab ko 50 wala item use karna hi padega, stall 3 ke sabse saste item ke saath, jo 1 ka hai.

Guess karne se pehle Example 1 ke har pair ko haath se likho. Items hain (8, stall 1), (2, stall 1), (6, stall 2), (3, stall 1) aur (9, stall 3). Items 1, 2 aur 4 ka stall 1 same hai, to unke beech ke 3 pairs banned hain. Baaki 7 pairs allowed hain:

| Items | Prices | Total |
|---|---|---|
| 1 aur 3 | 8 + 6 | 14 |
| 1 aur 5 | 8 + 9 | 17 |
| 2 aur 3 | 2 + 6 | 8 |
| 2 aur 5 | 2 + 9 | 11 |
| 3 aur 4 | 6 + 3 | 9 |
| 3 aur 5 | 6 + 9 | 15 |
| 4 aur 5 | 3 + 9 | 12 |

Sabse chhota total 8 hai, items 2 aur 3 se. Item 2 poore test ka sabse sasta item hai. Doosra best, 9, item 4 use karta hai, jo doosra sabse sasta hai. To saste items sabse zyaada maayne rakhte hain, par stall wala rule tay karta hai ki unhe kaun sa partner milega.

Dekhte hain ye cases kya kehte hain. Har us example me jiska jawab hai, sabse sasta item best pair ka hissa tha. Uska partner tha "alag stall ka sabse sasta item". Yahi hamara guess hai:

**Guess.** Maan lo `m` ek sabse sasta item hai. Jawab hai `a_m` plus un items ki sabse chhoti price jinka stall `c_m` nahi hai. Agar kisi item ka stall `c_m` se alag nahi, to jawab `-1` hai.

Chapter ki chetaavni ye hai ki 4 examples par fit hone wala pattern abhi solution nahi hai. To hum ise saabit karte hain.

**Proof.** Koi bhi allowed pair `(x, y)` lo, yaani `c_x ≠ c_y`. Hum dikhaate hain ki `m` wala koi pair isse mehenga nahi.

- Agar `m` khud `x` ya `y` hai, to kuch karna hi nahi.
- Warna `m` ek teesra item hai. Stalls `c_x` aur `c_y` alag hain, to `c_m` dono ke barabar nahi ho sakta. Maan lo `c_m ≠ c_y` (doosra case `x` aur `y` ki jagah badal kar same hai). Tab `(m, y)` ek allowed pair hai: alag items aur alag stalls. Iski keemat `a_m + a_y ≤ a_x + a_y` hai, kyunki `a_m` sabse chhoti price hai.

To har allowed pair ke liye `m` wala ek allowed pair hai jo utna hi ya usse sasta hai. `m` wala best pair `c_m` ke alawa kisi stall ka sabse sasta partner leta hai. Theek yahi guess hai.

`-1` wale hisse ke liye 1 aur line chahiye. Agar har item stall `c_m` ka hai, to saare items 1 stall share karte hain aur koi pair allowed nahi. Agar koi item doosre stall ka hai, to wo `m` ke saath allowed pair banata hai. To "`m` ka koi partner nahi" aur "koi allowed pair hi nahi" ek hi baat hai.

Sabse saste item me ties ho to? Proof ne kahin use nahi kiya ki `m` akela hai, sirf ye ki `a_m` sabse chhoti price hai. To koi bhi sabse sasta item `m` ban sakta hai. Example 3 me hum stall 2 wala price 1 ka item ya stall 4 wala 1 chun sakte hain; dono 2 dete hain.

> **Note:** Proof ek swap hai: koi bhi jawab lo aur uske 1 item ko sabse saste item se badlo, bina use bura kiye. Ye "exchange argument" min/max aur greedy problems ka standard proof hai. Jab tumhara guess kahe "sabse chhota hamesha use hota hai", to swap dhoondho.

### Brute force

Har pair `i < j` try karo. Jab `c_i = c_j` ho to chhod do. Sabse chhota `a_i + a_j` rakho. Agar koi pair nahi mila, to `-1` print karo.

```
best = none
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if c[i] != c[j] and (best is none or a[i] + a[j] < best):
            best = a[i] + a[j]
print best, or -1 if best is none
```

Ye seedha sahi hai: ye har allowed pair dekhta hai. Iski keemat lagbhag `n^2 / 2` steps hai. `n = 5 · 10^4` par ye 1.25 · 10^9 checks hain: C++ me kai seconds aur Python me minutes. Hum ise sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Proof ek 2-pass tareeka deta hai:

```
m = 0
for i = 1 .. n-1:
    if a[i] < a[m]: m = i
best = -1
for i = 0 .. n-1:
    if c[i] != c[m] and (best == -1 or a[i] < best): best = a[i]
print -1 if best == -1, else a[m] + best
```

Pehla pass ek sabse sasta item dhoondhta hai. Doosra pass doosre stalls ke har item ko dekhta hai aur sabse sasti price rakhta hai. Har pass O(`n`) hai, to ek test O(`n`) leta hai aur poora input O(sum of `n`).

Example 1 par: pehla pass `m` = item 2 (price 2, stall 1) dhoondhta hai. Doosra pass items 1, 2 aur 4 (stall 1) chhodta hai, 6 (stall 2) aur 9 (stall 3) dekhta hai, aur 6 rakhta hai. Jawab 2 + 6 = 8 hai.

Example 4 par: `m` = item 1 (price 1, stall 3). Doosre stall ka akela item 50 hai. Jawab 51 hai.

**Ek aur sahi tareeka.** Har stall ka sabse sasta item dhoondho. Allowed pair 2 alag stalls use karta hai, aur har stall se us stall ka sabse sasta item lena chahiye. To jawab 2 sabse chhote stall minimums ka sum hai, ya `-1` agar sirf 1 stall hai. Ye bhi `n` size ke array ke saath O(`n`) hai (stall numbers zyaada se zyaada `n` hain). Dono tareeke same number dete hain; pehle 1 ko koi extra array nahi chahiye.

**Galat mod 1: 2 sabse chhoti prices.** Sabse tez idea hai "prices sort karo aur pehli 2 jodo". Ye stalls ko poori tarah bhool jaata hai. **Lekin ye galat jawab deta hai!** Example 1 par ye 2 + 3 = 5 print karta hai, par wo 2 items dono stall 1 ke hain. Ye kabhi `-1` bhi print nahi karta: Example 2 par ye 12 print karta hai. Koi bhi test jahan 2 sabse saste items ka stall same ho, ise tod deta hai.

**Galat mod 2: teesra sabse sasta daal do.** Ek zyaada smart dikhne wala fix: "price se sort karo. Agar 2 sabse saste ek stall ke hain, to sabse sasta aur teesra sabse sasta lo." Ye sample 1 ke saare 3 tests aur sample 2 ke dono tests paas karta hai. Ye fit hone wala pattern lagta hai. Par kuch nahi kehta ki teesra sabse sasta item doosre stall ka hai. Example 4 (`1 2 3 50`, stalls `3 3 3 4`) par ye 1 + 3 = 4 print karta hai, phir se stall 3 ka pair, 51 ki jagah. Ye fix partner ko dhoondhne ki jagah guess karta hai ki wo kahan hai. Hamara proof kehta hai partner "doosre stall ka sabse sasta item" hai, aur wo item sorted order me kahin bhi ho sakta hai.

**Galat mod 3: sahi idea, par `int` ke saath.** C++ ya Java me prices ko `int` me rakhna theek hai, par `a[m] + best` bhi `int` me calculate hota hai. 1999999000 ki 2 prices milkar 3999998000 banti hain, jo 2147483647 se zyaada hai. Sum ghoom kar negative number ban jaata hai. Program kuch aisa print karta hai: -294969296.

**Galat mod 4: `-1` bhool jaana.** Agar `best` `LLONG_MAX` jaisi badi value se shuru ho aur tum use kabhi check na karo, to sirf ek stall wala test koi kachra number print karta hai. `-1` (ya koi bhi "nahi mila" nishaan) se shuru karna aur print se pehle use check karna isse bachata hai.

> **Note:** Samples statement samjhaane ke liye chune jaate hain, tumhare bugs pakadne ke liye nahi. Galat mod 2 yahan har sample paas karta hai. Kisi pattern par bharosa karne se pehle use todne ki koshish karo: teesre sabse saste item ko bhi usi stall ka bana do.

**C++.** Prices ko `long long` me padho (ya `int` me padh kar jodne se pehle cast karo). `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karo. Jawab 1 `string` me jodo aur aakhir me ek baar print karo. `m` aur `best` ko test loop ke andar declare karo, taaki har test naye sire se shuru ho.

**Java.** Tez reader use karo: `BufferedReader` ke saath `StringTokenizer`, ya hamare reference jaisa chhota byte reader. Prices `long[]` me rakho, ya kam se kam `(long) a[m] + best` calculate karo. Ek `StringBuilder` output jodta hai. Har test file ke 5 · 10^4 numbers ke liye kabhi `Scanner` mat use karo; wo kai guna dheema hai.

**Python aur JavaScript.** Python integers kabhi overflow nahi hote. JavaScript me har number ek double hai, 2^53 tak exact, aur hamara sabse bada sum 4 · 10^9 hai, to yahan saade numbers theek hain.

## Code likho

Type karne se pehle check karo:

- Kya `m` ek sabse sasta item hai, saare items par `<` se dhoondha gaya?
- Kya doosra loop stall `c[m]` ke items chhodta hai, `m` khud bhi?
- Kya sum 64-bit type me calculate hota hai?
- Kya `-1` print hota hai jab kisi item ka stall alag nahi, `n = 1` bhi?
- Kya `m` aur `best` har test ke liye reset hote hain?

[[code-tabs]]

Saare 5 versions same 2 passes follow karte hain. Pehla pass sabse sasti price ka index `m` rakhta hai. Doosra pass `best` rakhta hai, `c[m]` ke alawa kisi stall ki sabse sasti price. Phir har test 1 line jodta hai, `-1` ya `a[m] + best`, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par chalte dekhte hain.

[[visual:pair-dry-run]]

Pehle test me sabse sasta item ek baar badalta hai, item 2 par jiski price 2 hai aur stall 1. Doosra pass stall 1 ke items chhodta hai aur stall 2 ka 6 rakhta hai; stall 3 ka 9 wala item sasta nahi. Jawab 2 + 6 = 8 hai. Doosre test me dono items stall 2 ke hain, to `best` `-1` hi rehta hai aur program `-1` print karta hai. Teesre test me sabse sasta item item 2 hai (price 1, stall 2), uska partner item 1 hai (price 10, stall 1), aur jawab 11 hai.

Edge cases haath se:

- `n = 1`: doosra loop sirf `m` ko paata hai, jiska stall same hai. Jawab `-1`.
- Saare items 1 stall ke: `-1`.
- Alag stalls ke same price wale 2 items: jawab us price ka dugna.
- 3 sabse saste items 1 stall me: partner list me aur neeche se aata hai.
- Har price 2 · 10^9 aur 2 stalls: jawab 4 · 10^9 ko 64 bits chahiye.

Phir brute force ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 1 se 10 tak ki prices aur zyaada se zyaada 3 stalls use karte hain, to ties aur shared stalls aksar hote hain. Hamara solution har seed par brute force se match hua. "2 smallest" version hamare 12 chhote random tests me se 11 par fail hua, aur "third cheapest" version 9 par.

Chhote tests me itne kam stalls kyun? 8 items aur 8 alag stalls ke saath lagbhag har pair allowed hota hai, aur 2 sabse saste items ka stall shayad hi kabhi same hota hai. Tab galat programs sahi dikhte hain. Zyaada se zyaada 3 stalls ke saath shared stalls aam baat hain, aur bugs jaldi dikhte hain. Stress test utna hi mazboot hai jitne cases uska generator banata hai.

**Time complexity:** har test O(`n`), kul O(sum of `n`): items par 2 passes.

**Space complexity:** prices aur stalls ke liye O(`n`).

Dilchasp baatein:

- **Sabse sasta item hamesha use ho sakta hai.** Exchange argument ise saabit karta hai: koi bhi allowed pair apne 1 item ko sabse saste item se badal sakta hai bina zyaada kharch ke.
- **Patch jaise fixes guess hote hain.** "Teesra sabse sasta lo" 1 fail case theek karta hai aur doosra bana deta hai. Proof theek batata hai ki partner kahan hai.
- **Jawab ka type jawab tay karta hai, input nahi.** Prices 32 bits me aati hain, unka sum nahi.

Humne kaise test kiya:

- Brute force ne kam stalls aur bahut ties wale chhote tests check kiye.
- Jin tests me 3 sabse saste items ka stall same hai, wo "third cheapest" patch pakadte hain.
- Sirf 1 stall wale tests, aur `n = 1` wale tests, `-1` check karte hain.
- 2 · 10^9 ke paas ki prices `int` total pakadti hain.
- Hazaaron chhote tests check karte hain ki `m` aur `best` reset hote hain.

Aam galtiyan:

- Stalls dekhe bina 2 sabse chhoti prices jodna.
- Baaki saare stalls me dhoondhne ki jagah sirf teesra sabse sasta item theek karna.
- C++ ya Java me `int` sum.
- `-1` ki jagah `LLONG_MAX` jaisa sentinel print karna.
- Same price wale 2 items ko ek hi item samajhna.

Is chapter ke related problems: `min-max-gap-fix` (ek aur min/max problem jahan jawab extremes se banta hai) aur `sort-and-pair-heights` (pehle sort, phir pairing, proof ke saath ki order sahi hai).

Interview follow-ups:

- **Agar 3 alag stalls se 3 items kharidne hon?** Har stall ka sabse sasta item lo aur 3 sabse chhote stall minimums jodo. Wahi swap argument dikhata hai ki har stall ko apna sabse sasta item dena chahiye.
- **Agar ye bhi print karna ho ki kaun se 2 items?** `best` ki value ke saath uska index bhi rakho, aur `m + 1` aur wo index print karo.
- **Agar 2 items ek hi stall se aane chahiye?** Har stall ke 2 sabse saste items jodo, aur aisa sabse chhota total lo. Ab sabse sasta item hamesha jawab me nahi hota: uske stall me shayad sirf 1 item ho.
- **Agar `q` sawaal hon, har ek 1 stall hata de?** 3 sabse chhote stall minimums rakho; 1 stall hatane par unme se kam se kam 2 bachte hain, jo jawab ke liye kaafi hain.

**Revision card:** ek sabse sasta item `m` hamesha kisi best pair me hota hai (swap argument). Uska partner `c[m]` ke alawa kisi bhi stall ka sabse sasta item hai; agar koi nahi, to `-1` print karo. O(`n`). Jaal: stalls bhoolna, teesre sabse saste se patch karna, `int` sum.

**Wo item dhoondho jise use karna hamesha safe hai, swap se use saabit karo, aur phir uska partner dhoondho, guess mat karo ki wo kahan hai.**
