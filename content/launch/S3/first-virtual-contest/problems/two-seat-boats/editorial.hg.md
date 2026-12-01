## Samasya

**Har din `n` rowers ki powers `p_i` hain. Ek canoe me theek 2 rowers baithte hain aur wo tabhi jaata hai jab unki powers ka jod kam se kam `S` ho. Har rower zyaada se zyaada 1 canoe me chalata hai. Canoes ki sabse badi ginti print karo.**

```
Input:
3
4 5
3 3 4 2
3 100
10 20 30
5 10
8 7 6 5 1

Output:
2
0
2
```

`S = 5` ke saath pairs `2 + 4` aur `3 + 3` dono 5 tak pahunchte hain: 2 canoes. `S = 100` ke saath sabse strong 2 bhi sirf `20 + 30 = 50` dete hain: koi canoe nahi. `S = 10` ke saath power 1 wale rower ko power 9 ka partner chahiye, aur kisi ke paas wo nahi. Baaki 4 rowers 2 canoes banate hain, jaise `5 + 8` aur `6 + 7`.

## Samasya samjho

**Statement padhna.** Ye practice set ka problem B4 hai. Statement ek story ke peeche pairing problem chhupata hai, aur ye nahi batata ki kaunsa tool use karna hai. Chalo ise seedhe shabdon me likhte hain.

Humare paas `n` numbers hain. Humein jitne ho sake utne disjoint pairs chunne hain, jahan har pair ka sum kam se kam `S` ho. "Disjoint" ka matlab koi number 2 pairs me use nahi hota. Jo numbers kisi pair me nahi, wo bas chhoot jaate hain. Humne kitne pairs banaye, wo print karte hain.

Jo phrases maayne rakhte hain:

- **"theek 2 seats".** 1 rower wala canoe nahi ginta, chahe wo rower akela `S` se strong ho. To `n = 1` hamesha 0 deta hai, jaisa sample 2 dikhata hai.
- **"kam se kam `S`".** `S` ke barabar sum kaafi hai. `S = 5` ke saath `2 + 3` ek canoe hai.
- **"zyaada se zyaada 1 canoe".** Har rower ek baar use hota hai ya bilkul nahi.
- **"`S` 2 · 10^9 tak" aur "`p_i` 10^9 tak".** 2 powers ka sum zyaada se zyaada 2 · 10^9 hai. Ye abhi bhi 32-bit signed `int` me fit hota hai, jiski sabse badi value 2147483647 hai, par bas mushkil se. Bahut solutions phir bhi `long long` ya `long` use karte hain, taaki limits ka chhota sa badlaav unhe tod na sake.
- **"`n` ka sum zyaada se zyaada 2 · 10^5 hai".** Har din sort karna theek hai: total lagbhag 2 · 10^5 · 18 steps. Rowers ke har pair ko dekhne wala kuch bhi nahi: 1 bade din ke liye wo 2 · 10^10 pairs hain.

Jab statement tool ka naam na le, to use pehchaanein kaise? 3 signals: jawab pairs ki ginti hai, pair ki condition uske sum ke baare me hai, aur input ka order maayne nahi rakhta (rowers kisi bhi order me bheje ja sakte hain). Jo order maayne nahi rakhta, wo sort karne ka nyota hai. Sorted list par sum ki condition dono sire dekhne ka nyota hai.

Hum kya print karte hain? Har din 1 number: canoes ki ginti, khud pairs nahi.

> **Note:** "Har pair par ek condition ke saath jitne ho sake utne pairs chuno" contest problems ka ek parivaar hai. Jab condition sirf 2 values ke sum par depend kare, sorting lagbhag hamesha pehla step hai, kyunki ye har value ko un partners ke paas rakh deta hai jinhe wo use kar sakti hai aur jinhe nahi.

## Hal tak pahuncho

> **Note:** Set B, problem B4. Suggested time: 20 minute. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Pehle haath se examples, har ek me 1 seekh.

**Example 1:** powers `10 9 3 2`, `S = 12`. Jawab 2.

**Kyun ye example?** Ye sabse natural idea ko todta hai. "2 sabse strong rowers zaroor achha canoe banayenge" `10 + 9 = 19` ko bhejta hai. Phir `3 + 2 = 5` bahut kamzor hai, aur jawab 1 aata. Par `10 + 2 = 12` aur `9 + 3 = 12` dono `S` tak pahunchte hain, to 2 canoes mumkin hain. 2 strong rowers ko saath rakhna strength barbaad karta hai: 19 zaroorat se 7 zyaada hai.

**Example 2:** powers `1 8 4 5 2 7`, `S = 9`. Jawab 3.

**Kyun ye example?** Sorted powers `1 2 4 5 7 8` hain. Sabse kamzor ke saath sabse strong `1 + 8 = 9`, `2 + 7 = 9` aur `4 + 5 = 9` deta hai: har rower use hota hai, aur har canoe theek 9 tak pahunchta hai. Padosiyon ko jodna, `8 + 7`, `5 + 4`, `2 + 1`, sirf 2 canoes deta hai. Pattern "sabse kamzor ke saath sabse strong" dikhne lagta hai.

**Example 3:** powers `8 7 6 5 1`, `S = 10`. Jawab 2.

**Kyun ye example?** Yahan sabse kamzor rower bachaaya nahi ja sakta. Sabse strong partner ke saath bhi `1 + 8 = 9 < 10`. Agar sabse strong kaafi nahi, to koi nahi. To rower 1 kinaare par rehta hai, aur hum baaki solve karte hain: `5 6 7 8`, jo 2 canoes deta hai.

In 3 examples me poora method pehle se hai. Powers sort karo. Bache hue sabse kamzor rower aur bache hue sabse strong rower ko dekho:

- Agar saath me wo `S` tak pahunchte hain, unhe 1 canoe me bhejo.
- Agar nahi, to sabse kamzor kisi ke saath pair nahi ho sakta, kyunki koi sabse strong se strong nahi. Sabse kamzor ko kinaare par chhodo.

Code se pehle edge cases:

- `n = 1`: 0 canoes.
- Saare rowers strong (maan lo `S = 1`): `n / 2` canoes, neeche round karke.
- Koi pair nahi ban sakta: 0.
- Sum theek `S` ke barabar: wo ginta hai.
- Odd `n`: kam se kam 1 rower bach jaata hai.
- 10^9 ke paas ki powers aur 2 · 10^9 ke paas `S`: sum `int` ke kinaare ke paas hai.

### Brute force

Pairs banane ka har tareeka try karo. Pehla free rower lo. Ya to wo kinaare par rehta hai, ya kisi aur free rower ke saath chalata hai jiski power kaafi ho. Baaki par recurse karo, aur sabse achhi ginti rakho.

```
best(free rowers):
    if no rower is free: return 0
    i = first free rower
    result = best(free rowers without i)              # i stays ashore
    for every free j != i with p[i] + p[j] >= S:
        result = max(result, 1 + best(free without i and j))
    return result
```

Free rowers ke set (ek bitmask) par memory ke saath ye sahi hai aur lagbhag 20 rowers tak chalta hai. Hamara `brute.py` zyaada se zyaada 10 rowers wale dinon ke liye theek yahi karta hai. 2 · 10^5 rowers ke liye ye bekaar hai, par ye hamare stress test ka judge hai, aur yahi tool galat greedy ideas ke counterexamples dhoondta hai.

### Optimal

Powers ko badhte order me sort karo. 2 pointers rakho: `lo` bache hue sabse kamzor rower par, `hi` bache hue sabse strong rower par.

```
sort p
lo = 0, hi = n - 1, boats = 0
while lo < hi:
    if p[lo] + p[hi] >= S:
        boats += 1; lo += 1; hi -= 1     # weakest + strongest: 1 canoe
    else:
        lo += 1                          # weakest pairs with nobody
print boats
```

Har step kam se kam 1 pointer hilata hai, to loop zyaada se zyaada `n` baar chalta hai. Sort `O(n log n)` leta hai, aur poora running time wahi hai.

Ab zaroori hissa. Ye ek greedy hai, aur **bina proof ka greedy ek andaaza hai.** Example 1 ne dikhaya ki natural andaaza kitni aasaani se fail hota hai. Chalo dono moves prove karte hain.

**Move 1: sabse kamzor kisi ke saath pair nahi hota, to use kinaare par chhodo.** Maan lo `p[lo] + p[hi] < S`, jahan `p[hi]` bachi hui sabse badi power hai. Kisi bhi aur bache rower `j` ke liye `p[j] ≤ p[hi]`, to `p[lo] + p[j] ≤ p[lo] + p[hi] < S`. Koi partner kaam nahi karta. `lo` ko kinaare par chhodne se kuch nahi khota.

**Move 2: agar sabse kamzor aur sabse strong `S` tak pahunchte hain, to koi best plan unhe pair karta hai.** Koi bhi best plan lo, use `O` kaho. Hum `O` ko step by step badalte hain, uske canoes kabhi kam kiye bina, jab tak usme canoe `(lo, hi)` na aa jaaye. 3 cases hain.

- **`O` me `hi` kinaare par hai.** Agar `lo` bhi kinaare par hai, canoe `(lo, hi)` jodo: `O` ko 1 aur canoe milta hai, jo best plan ke liye namumkin hai, to ye case ho hi nahi sakta. Agar `lo` kisi `x` ke saath chalata hai, `x` ko `hi` se badlo. Canoe `(lo, hi)` `S` tak pahunchta hai, jaisa humne maana, aur ginti wahi rehti hai.
- **`O` me `lo` kinaare par hai, aur `hi` kisi `y` ke saath chalata hai.** `y` ko `lo` se badlo. Canoe `(lo, hi)` `S` tak pahunchta hai, aur ginti wahi rehti hai.
- **`lo` `x` ke saath chalata hai, aur `hi` `y` ke saath.** Partners badlo: canoes `(lo, hi)` aur `(x, y)` banao. Pehla maan ke hisaab se `S` tak pahunchta hai. Doosre ke liye `p[y] ≥ p[lo]`, kyunki `lo` sabse kamzor hai, to `p[x] + p[y] ≥ p[x] + p[lo] ≥ S`, kyunki `(lo, x)` `O` me valid canoe tha. Dono canoes valid hain, aur ginti wahi rehti hai.

Har case me humein ek best plan milta hai jisme canoe `(lo, hi)` hai. To unhe saath bhejna surakshit hai, aur baaki problem kam rowers par wahi problem hai. Dono 2 moves saath me, baar baar, ek best plan dete hain.

Is tarah ke proof ko **exchange argument** kehte hain: koi bhi best jawab lo, aur dikhao ki tum use bina bigaade apne greedy ke jawab me badal sakte ho. Greedy prove karne ka ye standard tareeka hai, aur upar ke 3 cases yaad rakhne layak achha template hain.

Chalo sample 1 ke teesre din par walk chalate hain: sorted `1 5 6 7 8`, `S = 10`.

- `lo = 1`, `hi = 8`: `9 < 10`. Power 1 kinaare par rehta hai.
- `lo = 5`, `hi = 8`: `13 ≥ 10`. Canoe 1.
- `lo = 6`, `hi = 7`: `13 ≥ 10`. Canoe 2.
- `lo` aur `hi` mil gaye: ruko. Jawab 2.

Aur Example 1 par, sorted `2 3 9 10` aur `S = 12`:

- `lo = 2`, `hi = 10`: `12 ≥ 12`. Canoe 1. Sabse kamzor rower ko sabse strong partner milta hai, aur sum theek `S` hai: koi strength barbaad nahi.
- `lo = 3`, `hi = 9`: `12 ≥ 12`. Canoe 2.
- Jawab 2, jahan padosi wale idea ko sirf 1 mila tha.

Ab galat mod.

**Galat mod 1: upar se padosiyon ko jodo.** Sort ke baad 2 sabse strong ko jodo, phir agle 2 ko, aur aise hi, jab 2 padosi kam padein to ek rower chhod do. Ye surakshit lagta hai, aur har sample pass karta hai. **Lekin ye galat jawab deta hai!** `S = 12` ke saath `10 9 3 2` par ye `10 + 9` bhejta hai aur phir `3 + 2` ko bahut kamzor paata hai: 2 ke bajaye 1 canoe. Galti theek wahi 1 hai jisse hamara exchange argument bachata hai: ek strong rower aise doosre strong rower par kharch hota hai jise madad ki zaroorat nahi thi.

**Galat mod 2: sahi walk, par sort nahi.** 2-pointer walk sirf sorted list par sahi hai. Sort ke bina `p[hi]` bacha hua sabse strong rower nahi, to "sabse strong bhi kaafi nahi" jhooth hai, aur rowers bina wajah kinaare par bheje jaate hain. Sample 1 ise pakadta hai: `S = 10` ke saath `8 7 6 5 1` par walk 8 ko 1 se, phir 7 ko 1 se compare karta hai, aur aise hi, aur 0 par khatam hota hai.

**Galat mod 3: sahi rule, dheere se dhoondha.** "Sabse strong free rower ke liye sabko dekho aur sabse kamzor free partner chuno jo phir bhi `S` tak pahunche." Ye rule bhi sahi hai, usi exchange argument se. Par agar har search poori list chale, to total lagbhag `n · n / 2` steps hai: 2 · 10^5 rowers ke 1 din ke liye 2 · 10^10. TLE. 2 pointers wahi search total `O(n)` me karte hain, kyunki agle sabse strong rower ka sabse kamzor partner pichhle wale 1 ke left me kabhi nahi ho sakta.

> **Note:** Contest me greedy banate waqt code karne se pehle 2 minute counterexample dhoondne me lagao. Har taraf 1 strong aur 1 kamzor value wale chhote cases try karo, jaise `10 9 3 2`. Agar tod na sako, to exchange argument ka khaaka banane ki koshish karo.

**C++ details.** `n` ko `int` aur `S` aur powers ko `long long` me padho. Tab `p[lo] + p[hi]` ek `long long` sum hai, overflow ka koi sawaal nahi. `int` ke saath 10^9 ki 2 powers ka sum 2000000000 hai, jo abhi bhi fit hota hai, par limits me 1 unit zyaada use tod deta. `sort(a.begin(), a.end())` aur 2 indices hi chahiye.

**Java details.** `long[]` aur `Arrays.sort` use karo. `DataInputStream` ya `StreamTokenizer` jaise fast reader se padho: `Scanner` se 2 · 10^5 numbers bahut time lete hain. 1 `StringBuilder` se print karo.

**Python details.** `sorted(map(int, ...))`, phir 2 indices ke saath `while` loop. Python integers overflow nahi hote. Time me sort hi haavi hai.

## Code likho

Type karne se pehle checklist:

- Kya walk se pehle powers sorted hain?
- Kya loop tab rukta hai jab `lo` `hi` se milta hai, taaki koi rower khud ke saath canoe me na baithe?
- Kya comparison `>= S` hai, `> S` nahi?
- Kya sum aise type me hai jo 2 · 10^9 ko surakshit rakhe?
- Kya ginti har din 0 par reset hoti hai?

[[code-tabs]]

Har version me `boats` aur dono pointers dinon wale loop ke andar set hote hain, to 1 din se agle din kuch nahi risata. JavaScript version powers ko `Float64Array` me rakhta hai, jiska `sort` numeric hai. Bina compare function ke `sort()` wala saada array numbers ko text ki tarah sort karta, to 10 9 se pehle aata.

## Jaancho aur seekho

Chalo Python code ko sample 1 par dekhte hain.

[[visual:canoe-pairs-dry-run]]

`S = 5` ke saath `2 3 3 4` par walk 2 ko 4 se, phir 3 ko 3 se jodta hai: 2 canoes. `S = 100` ke saath `10 20 30` par `10 + 30` bahut kamzor hai, to 10 kinaare par rehta hai, phir `20 + 30` bahut kamzor hai, to 20 kinaare par rehta hai: 0 canoes. `S = 10` ke saath `1 5 6 7 8` par 1 kinaare par rehta hai, phir `5 + 8` aur `6 + 7` 2 canoes banate hain.

Pehle 3 samples chalao. Phir upar ke examples, jo samples cover nahi karte:

- `10 9 3 2`, `S = 12`: 2. Padosiyon ko jodna 1 deta hai.
- `1 8 4 5 2 7`, `S = 9`: 3.
- `9 9 9 1 1 1`, `S = 10`: 3. Har strong rower ek kamzor rower leta hai.

Phir stress test: 20 tak ki powers wale zyaada se zyaada 10 rowers ke hazaaron dinon par exhaustive brute force vs hamara solution, jahan dono tarah ke moves aksar hote hain.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

`./ref` ki jagah padosi wali pairing ke saath yahi loop pehle kuch seeds me ruk jaata hai aur ek chhota counterexample print karta hai. Upsolving ke dauraan greedy idea test karne ka ye sabse tez tareeka hai.

**Live contest me type karne ke tests.** Contest ke dauraan stress test ka time kam hi milta hai. 3 haath ke tests is problem ko achhe se cover karte hain: 1 jahan 2 sabse strong saath nahi chalane chahiye (`10 9 3 2`, `S = 12`), 1 jahan sabse kamzor ko kinaare par rehna hai (`8 7 6 5 1`, `S = 10`), aur 1 jahan sum theek `S` hai. Stress loop contest ke baad upsolving ke liye rakho.

Time ke liye: 2 · 10^5 rowers ka 1 din C++ me lagbhag 0.02 seconds aur Python me lagbhag 0.15 seconds leta hai, lagbhag saara sort me. Galat mod 3 ki dheemi search limit ke andar khatam nahi hoti.

**Time complexity:** sort ke liye har din O(n log n), plus walk ke liye O(n); total O(sum of `n` · log n).

**Space complexity:** 1 din ki powers ke liye O(n).

Dilchasp baatein:

- **Strength barbaad mat karo.** Pair ko sirf `S` tak pahunchna hai. `S` ke upar ki har unit wo strength hai jo kisi kamzor rower ko utha sakti thi. Sabse kamzor ke saath sabse strong barbaadi kam rakhta hai.
- **Sabse kamzor rower pehle tay hota hai.** Ya to sabse strong use le ja sakta hai, ya koi nahi. Dono jawab pakke hain, isliye greedy peeche dekhe bina aage badh sakta hai.
- **Exchange argument greedy ka proof tool hai.** Best jawab lo, partners badlo, dikhao ki kuch bigadta nahi.

Aam galtiyan:

- 2 sabse strong rowers ko jodna (galat mod 1).
- Unsorted list par 2 pointers chalana (galat mod 2).
- Har rower ke liye saare rowers par search: O(n^2), TLE.
- `>= S` ke bajaye `> S` use karna.
- `lo` aur `hi` ko ek hi rower par aane dena aur 1 insaan wala canoe ginna.

Is set ke related problems: `one-change-distinct` (problem B3, isse theek pehle) aur `halve-the-largest` (problem B5, agla problem).

Interview follow-ups:

- **Agar har canoe ki weight limit `W` ho, aur sabko paar jaana ho, kam se kam canoes me?** Ye ulta problem hai: sabse bhaari ko sabse halke ke saath jodo agar wo fit hon, warna sabse bhaari akela jaata hai. Wahi 2 pointers aur wahi tarah ka exchange argument.
- **Agar ye bhi batana ho ki kitne rowers kinaare par rehte hain?** Har canoe theek 2 rowers use karta hai, to `n - 2 · boats` rowers kinaare par rehte hain. Doosri walk ki zaroorat nahi.
- **Agar pairs print karne hon?** Har baar walk canoe banaye to `(p[lo], p[hi])` store karo. Original indices ke liye saadi powers ke bajaye (power, index) ke pairs sort karo.

Live contest me is problem ka penalty trap: galat mod 1. Padosi wali pairing teeno 3 samples pass karti hai, aur hidden tests aise dinon se bhare hain jinme kuch strong aur bahut kamzor rowers hain. Greedy submit karne se pehle `S = 12` ke saath `10 9 3 2` test karo ya ek chhote brute force ko counterexample dhoondhne do.

**Greedy utna hi achha hai jitna uska proof: sort karo, sabse kamzor ko sabse strong ke saath jodo, aur bharosa karne se pehle exchange argument check karo.**
