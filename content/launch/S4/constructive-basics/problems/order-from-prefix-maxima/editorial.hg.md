## Samasya

**Har mele ke liye board readings `q[1..n]` milti hain, jahan `q[i]` pehle `i` draws me sabse bada ticket hona chahiye. 1 se `n` tak ke tickets ka koi bhi order `p` print karo jiska running maximum theek `q` ho, ya -1 print karo agar kisi order ki ye readings nahi hain.**

```
Input:
3
5
3 3 4 5 5
3
2 2 2
4
1 3 2 4

Output:
3 1 4 5 2
-1
-1
```

`3 1 4 5 2` ka running maximum `3, 3, 4, 5, 5` hai, yaani board. Board `2 2 2` kehta hai ki 3 alag tickets me sabse bada 2 hai, jo ho nahi sakta. Board `1 3 2 4` 3 se 2 par neeche jaata hai, aur "ab tak ka sabse bada" kabhi neeche nahi jaata.

## Samasya samjho

Ye ek **construction** problem hai, ek mod ke saath: input galat bhi ho sakta hai. Humein ya to fit hone wala draw order dobara banana hai, ya saabit karna hai ki koi fit nahi hota aur -1 print karna hai. Jab order hota hai, to aksar bahut se hote hain, aur checker unme se koi bhi accept karta hai.

Chalo board ki 2 tarah ki jagahon ke naam rakhte hain.

- **Jump:** jagah 1, ya wo jagah jahan `q[i] > q[i - 1]`. Board ek naya, bada number dikhata hai.
- **Flat jagah:** wo jagah jahan `q[i] = q[i - 1]`. Board nahi badla.

Aur numbers ke naam: `p[i]` draw `i` ka ticket hai, aur `q[i] = max(p[1], ..., p[i])` wo hai jo board ko dikhana chahiye.

Ye raha Sample 1, jagah dar jagah:

| jagah | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| q (board) | 3 | 3 | 4 | 5 | 5 |
| kind | jump | flat | jump | jump | flat |
| p (ek jawab) | 3 | 1 | 4 | 5 | 2 |

> **Note:** Sample `3 1 4 5 2` print karta hai, par `3 2 4 5 1` ka board bhi wahi hai aur wo bhi accept hota hai. Checker jo bhi tum print karo uska running maximum dobara nikaalta hai. Tumhara output sample ke numbers se match hona zaroori nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read t -> for each fete: read n and q -> check the board -> fill the jumps and the flat places -> print p or -1
```

### Input ke sawaal

- Kitne mele? **1 se 10^4 tak.**
- Kitne tickets? **Har mele me 1 se 10^5 tak,** aur kul zyada se zyada 10^5.
- Reading ki values kya ho sakti hain? **1 se `n` tak.** Iske alawa kuch vaada nahi: board neeche ja sakta hai, bahut neeche reh sakta hai, ya kabhi `n` tak na pahunche.
- Kya 64 bits chahiye? **Nahi.** Har number zyada se zyada `10^5` hai.

### Output ke sawaal

- Kitne numbers? **Theek `n`, har ticket 1 se `n` ek baar, ya akela number -1.**
- Kya jawab unique hai? **Aksar nahi.** Sahi running maximum wala koi bhi order accept hota hai.
- Output kitna bada? `10^5` numbers tak, lagbhag 600 KB. Use 1 buffer me banao.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Is chapter me hamesha ki tarah, **pehle chhote cases, haath se.** `n = 3` lo. 6 orders hain:

| order p | board q |
|---|---|
| 1 2 3 | 1 2 3 |
| 1 3 2 | 1 3 3 |
| 2 1 3 | 2 2 3 |
| 2 3 1 | 2 3 3 |
| 3 1 2 | 3 3 3 |
| 3 2 1 | 3 3 3 |

Sirf 5 alag boards aate hain: `1 2 3`, `1 3 3`, `2 2 3`, `2 3 3`, `3 3 3`. Har ek upar jaata hai ya rukta hai, 3 par khatam hota hai, aur `q[1] ≥ 1`, `q[2] ≥ 2`, `q[3] ≥ 3` rakhta hai. `1 1 3` (jagah 2 par 1), `2 2 2` (kabhi 3 tak nahi) ya `3 2 3` (neeche jaata hai) jaise boards kabhi nahi aate. Aur `3 3 3` 2 orders se aata hai: board humein chhupe tickets ka order nahi batata.

**Example 1:** `3 3 4 5 5` → `3 1 4 5 2`.

**Kyun ye example?** Isme dono tarah ki jagahein hain. Jumps tay hain, aur 2 flat jagahon ko wo 2 tickets milte hain jo koi jump use nahi karta, 1 aur 2.

**Example 2:** `2 2 2` → `-1`.

**Kyun ye example?** Board kabhi neeche nahi jaata, to "neeche jaana" wala check pass ho jaata hai. Par ye kehta hai ki 3 alag tickets me sabse bada 2 hai. 3 alag positive numbers ka sabse bada hamesha kam se kam 3 hota hai. Yahi invariant `q[i] ≥ i` hai.

**Example 3:** `1 3 2 4` → `-1`.

**Kyun ye example?** Board neeche jaata hai. "Ab tak ka sabse bada" sirf ruk sakta hai ya badh sakta hai, to ye board galat hai, baad me kuch bhi aaye.

**Example 4:** `4 4 4 4` → `4 1 2 3`.

**Kyun ye example?** Sirf 1 jump, jagah 1 par, aur 3 flat jagahein. 4 ke baad 1, 2, 3 ka koi bhi order chalta hai, to is case ke 6 sahi jawab hain. Ye sabse zyada bharne ke kaam wala case bhi hai, jo dheeme solution ke liye maayne rakhta hai.

Observations:

- **Jump par ticket tay hai.** Agar board jagah `i` par `q[i]` tak uchhalta hai, to wahan nikla ticket pehle ke sab se bada hai, aur ab wahi sabse bada hai: wo theek `q[i]` hai.
- **Flat jagah par ticket chhupa hai.** Wo `q[i]` se chhota hona chahiye (warna board badal jaata), aur pehle use hua ticket nahi hona chahiye.
- **Jump tickets reserved hain.** Flat jagah aisa ticket nahi le sakti jo **baad** ke kisi jump ko chahiye. To tickets 2 groups me bant-te hain: jump values, har ek apni tay jagah ke saath, aur baaki, jo flat jagahein bharte hain.
- **Ginti milti hai.** Jumps ki values alag hain (har jump par board sach me badhta hai), to "baaki" tickets theek utne hain jitni flat jagahein. Agar har flat jagah ko 1 baaki ticket mile, to har ticket theek ek baar use hota hai.

**Wo invariant jo -1 saabit karta hai.** 2 cheezein board ko namumkin bana sakti hain:

1. **Ye neeche jaata hai:** kisi `i` ke liye `q[i] < q[i - 1]`. Ab tak ka sabse bada kabhi chhota nahi hota.
2. **Ye bahut neeche hai:** kisi `i` ke liye `q[i] < i`. Pehle `i` tickets 1 se upar ke `i` alag numbers hain, to unka sabse bada kam se kam `i` hai.

Dhyaan do ki 2 "board kabhi `n` tak nahi pahunchta" ko bhi cover karta hai: aakhri jagah par `q[n] < n` `q[n] ≥ n` todta hai. Hum saabit karenge ki humein **sirf** yahi 2 checks chahiye: agar board kabhi neeche nahi jaata aur har jagah `q[i] ≥ i`, to order hai.

**Pehle ek galat mod.** `4 4 4 4` dekh kar koi kehta hai "chhupa ticket shayad board ke theek neeche wala hai": har flat jagah par `q[i] - 1` rakho. Sample 1 par ye jagah 2 par 2 rakhta hai (theek) aur jagah 5 par 4. **Par ye galat jawab deta hai!** Ticket 4 jagah 3 par pehle hi nikal chuka, to andaaza fail hota hai, aur program aise board ke liye -1 print karta hai jiska jawab hai. **Seekh: flat jagah par board se neeche ka koi bhi unused ticket chalega, par tumhe aisa chunna hai jo sach me free ho. Andaaze ka formula free ticket nahi hai.**

**Ek doosra galat mod.** Ek aur solution jump wahan mark karta hai jahan board **badalta** hai, `q[i] ≠ q[i - 1]`, na ki jahan wo **badhta** hai. `1 3 2 4` par ye jagah 3 ke 2 ko jump maanta hai, wahan ticket 2 rakhta hai, aur aisa order print karta hai jiska board `1 3 3 4` hai. **Par ye galat jawab deta hai!** Jawab -1 hai. **Seekh: running maximum sirf upar jaata hai. Pehle ye check karo, aur jump ko `q[i] > q[i - 1]` se define karo.**

### Brute force

Sabse seedha sahi idea: tickets ka har order try karo aur uska board `q` se milao.

```
for each order p of 1..n:
    best = 0
    for i = 1..n: best = max(best, p[i]); compare best with q[i]
    if every place matches: print p and stop
print -1
```

Ye sahi hai, par lagbhag 10 tickets ke baad `n!` orders bekaar hain. Hamara brute force ise chhote tests par tez solution jaanchne ke liye `n` 8 tak use karta hai.

**Sahi** idea ko dheema chalaane ka bhi ek tareeka hai. Har flat jagah par sabse chhota free ticket phir se 1 se scan karke dhoondho: har used ya jump ke liye reserved ticket chhodo, aur pehle free par ruko. Har scan apne pehle use hue saare tickets par chalta hai. `n n n ... n` jaise board par flat jagah `k` lagbhag `k` tickets scan karti hai, to total lagbhag `1 + 2 + ... + n = n^2 / 2` hai, jo `n = 10^5` ke liye `5 · 10^9` hai. C++ me isme 1 second limit ke saamne 4 seconds se zyada lagte hain.

Barbaadi kahan hai? Sabse chhota free ticket sirf aage badhta hai: ek baar ticket 7 use ho gaya, to wo kabhi phir free nahi hota. To hum 1 pointer rakh sakte hain jo yaad rakhe ki pichhla scan kahan ruka.

### Optimal

Har mele ke liye:

1. **Check karo ki board upar jaata hai.** Agar kahin `q[i] < q[i - 1]`, to -1 print karo.
2. **Jump values mark karo.** `isRec[q[1]] = true`, aur jab bhi `q[i] > q[i - 1]`, `isRec[q[i]] = true`.
3. **Jagahon par left se right chalo** ek pointer `v` ke saath, 1 se shuru:
   - Jump par, `p[i] = q[i]`.
   - Flat jagah par, `v` ko har jump value ke aage badhao. Ab `v` sabse chhota ticket hai jo na jump value hai na used. Agar `v ≥ q[i]`, to -1 print karo. Warna `p[i] = v` aur `v` ko 1 kadam aage badhao.

Chalo Example 1 chalaate hain, `q = 3 3 4 5 5`. Jump values 3, 4, 5 hain.

| jagah | q | kind | v pehle | ticket | v baad |
|---|---|---|---|---|---|
| 1 | 3 | jump | 1 | 3 | 1 |
| 2 | 3 | flat | 1 | 1 | 2 |
| 3 | 4 | jump | 2 | 4 | 2 |
| 4 | 5 | jump | 2 | 5 | 2 |
| 5 | 5 | flat | 2 | 2 | 3 |

Order `3 1 4 5 2` hai. Aur Example 2, `q = 2 2 2`: jump value sirf 2 hai. Jagah 1 2 leti hai. Jagah 2 `v = 1` leti hai, jo 2 se neeche hai. Jagah 3 `v` ko 2 (ek jump value) se 3 par le jaati hai, aur `3 ≥ 2`: -1 print karo. Greedy ne namumkin hona khud dhoondh liya, theek wahan jahan `q[3] = 2 < 3`.

Aur `q = 2 2 5 5 6 6`: jump values 2, 5, 6; flat jagahein 2, 4, 6 ko 1, 3, 4 milte hain, har ek wahan ke board (2, 5, 6) se neeche. Order `2 1 5 3 6 4` hai.

**Ye sahi kyun hai?** Agar hum order print karte hain, to wo sahi hai: jumps naya sabse bada ticket rakhte hain, flat jagahein chhota rakhti hain, to running maximum `q` hai; har ticket zyada se zyada ek baar use hota hai kyunki pointer sirf aage jaata hai aur jump values chhodta hai; aur ginti milti hai, to har ticket theek ek baar use hota hai.

Agar hum step 3 me -1 print karte hain, to koi order nahi hai. Chalo flat jagah `i` par ginte hain. Maan lo jagahein `1..i` me `r` jumps hain, to unme `i - r` flat jagahein hain, aur unme se `i - r - 1` jagah `i` se pehle aati hain. Sabse naya jump value khud `q[i]` hai, to `r - 1` jump values `q[i]` se neeche hain, aur baad ki har jump value usse upar. To `q[i]` se neeche ke tickets jo jump values nahi hain, unki ginti `(q[i] - 1) - (r - 1) = q[i] - r` hai. Har pehli flat jagah ne inme se ek alag ticket liya, kyunki uska ticket wahan ke board se neeche tha, aur wahan ka board zyada se zyada `q[i]` tha. To `q[i]` se neeche ke free non-jump tickets ki ginti hai

```
(q[i] - r) - (i - r - 1) = q[i] - i + 1
```

Ye theek tab kam se kam 1 hai jab `q[i] ≥ i`. To step 3 sirf aisi jagah par atakta hai jahan `q[i] < i`, jise hamara invariant pehle hi namumkin kehta hai. Doosri taraf, jab har `q[i] ≥ i`, to board se neeche hamesha ek free ticket hai, to greedy kabhi nahi atakta aur ek order print karta hai.

Chalo formula `q[i] - i + 1` ko apne examples par jaanchte hain. Example 4 me, `q = 4 4 4 4`, flat jagahein 2, 3 aur 4 hain, `4 - 2 + 1 = 3`, `4 - 3 + 1 = 2` aur `4 - 4 + 1 = 1` free choices ke saath: jagah 2 par chunne ko 3 tickets, phir 2, phir 1. Ye `3 · 2 · 1 = 6` orders hain, 4 ke baad 1, 2, 3 ke 6 orders. Example 2 me, `q = 2 2 2`, jagah 2 ke paas `2 - 2 + 1 = 1` choice hai (ticket 1) aur jagah 3 ke paas `2 - 3 + 1 = 0` choices: atak gaye, -1. Sample 3 me, `q = 1 1 3`, jagah 2 ke paas hi `1 - 2 + 1 = 0` choices hain. Formula theek batata hai ki greedy kahan fail hota hai.

Ye ginti ek achhi baat bhi dikhati hai: har flat jagah par board se neeche ka **koi bhi** free non-jump ticket chalega, kyunki ginti `q[i] - i + 1` is par nirbhar nahi ki pehle kaunse use hue. Hum sabse chhota sirf isliye lete hain kyunki 1 pointer use average `O(1)` me dhoondh leta hai.

> **Note:** Ye chapter ka pattern "ek sire se greedy bharo" hai: pehle jo tay hai wo rakho (jumps), phir baaki ko sabse chhote unused values se bharo. Proof ek ginti ka argument hai: har step par kaafi free values bachi hain.

**C++.**

```cpp
for (int i = 1; i < n; i++)
    if (q[i] < q[i - 1]) { bad = true; break; }
vector<char> isRec(n + 2, 0);
isRec[q[0]] = 1;
for (int i = 1; i < n; i++)
    if (q[i] > q[i - 1]) isRec[q[i]] = 1;
int v = 1;
for (int i = 0; i < n; i++) {
    if (i == 0 || q[i] > q[i - 1]) { p.push_back(q[i]); continue; }
    while (v <= n && isRec[v]) v++;
    if (v >= q[i]) { stuck = true; break; }
    p.push_back(v);
    v++;
}
```

Arrays 0-based hain, to condition `q[i] ≥ i + 1` `v >= q[i]` ke andar chhupi hai: hum ise alag se test nahi karte, greedy khud dhoondh leta hai.

**Java.**

```java
for (int i = 1; i < n; i++)
    if (q[i] < q[i - 1]) { bad = true; break; }
boolean[] isRec = new boolean[n + 2];
isRec[q[0]] = true;
for (int i = 1; i < n; i++)
    if (q[i] > q[i - 1]) isRec[q[i]] = true;
int v = 1;
for (int i = 0; i < n; i++) {
    if (i == 0 || q[i] > q[i - 1]) { p[i] = q[i]; continue; }
    while (v <= n && isRec[v]) v++;
    if (v >= q[i]) { stuck = true; break; }
    p[i] = v;
    v++;
}
```

`isRec` ka size `n + 2` hai taaki `v` array ke bahar gaye bina `n + 1` tak ja sake; tab `v >= q[i]` sach hai aur hum -1 print karte hain.

**Checker kaise likhoge?** Har mele ke liye:

1. Khud tay karo ki order hai ya nahi: board kabhi neeche nahi jaata, aur har 1-based `i` ke liye `q[i] ≥ i`. Iske liye expected file par bharosa mat karo.
2. Agar output token -1 hai, to sirf tab accept karo jab koi order na ho.
3. Warna theek `n` tokens padho, jaancho ki har ek 1 se `n` tak ka integer hai, aur koi dohraata nahi.
4. Unpar running maximum ke saath chalo aur har jagah use `q[i]` se milao.
5. Aakhri mele ke baad extra tokens reject karo.

Ye sab `O(n)` hai. Hamara `checker.py` theek yahi karta hai. Ise likhna tumhari samajh ka sabse achha test bhi hai: agar tum theek bata sako ki jawab kab -1 hai, to tumne problem saabit kar di.

**Complexity boxes.** Brute force `O(n! · n)` hai, 1 se dobara scan `O(n^2)`. 1 pointer ke saath har ticket zyada se zyada ek baar paar hota hai, to har mela `O(n)` hai, aur isse behtar nahi ho sakta kyunki hum `n` numbers padhte aur print karte hain.

## Code likho

Code se pehle sanity checks:

- Kya "neeche jaata hai" wala check kuch bhi banne se pehle hota hai?
- Kya jump `q[i] > q[i - 1]` (badhta) hai, `q[i] ≠ q[i - 1]` (badalta) nahi?
- Kya jagah 1 hamesha jump hai?
- Kya saari jump values left se right chalne se **pehle** mark hoti hain, taaki flat jagah kabhi baad ke jump ka ticket na le?
- Kya pointer jump values chhodta hai aur sirf aage jaata hai?
- Kya flat jagah par test `v >= q[i]` hai (free ticket board se sach me neeche hona chahiye)?
- Kya `isRec` `v = n + 1` ke liye kaafi bada hai?
- Kya har mele ke liye arrays reset hote hain?

**Input padhna.** Har mele ka apna `n` hai, to input alag lambai ke blocks ki dhaara hai. `n` padho, phir theek `n` readings, aur aage badho. Python me sabse aasaan tareeka hai saare tokens ek saath padhna aur ek position `pos` rakhna jo har mele ke liye `1 + n` aage badhe. C++ aur Java me `n` padho aur size `n` ka naya array bharo. Ek aur jaal: jab "neeche jaata hai" check jaldi fail hota hai, us mele ki baaki readings pehle hi padhi ja chuki hain, to agla mela sahi jagah se shuru hota hai. Agar padhte waqt check karo, to `continue` se pehle saari `n` readings zaroor padh lo.

**Stress test karo.** Random chhote boards 2 tarah se banao: random order ke running maximum ki tarah (hamesha valid), aur random non-decreasing sequences ki tarah (aksar invalid). Apna solution chalao, uske output par checker chalao, aur -1 verdict brute force se milao. Doosri tarah zaroori hai: random valid boards kabhi -1 branch test nahi karte.

[[code-tabs]]

C++ aur Java code step dar step milte hain: "neeche jaata hai" check, jump values mark karna, aur pointer `v` ke saath 1 walk. C version size `10^5 + 3` ke fixed arrays use karta hai aur har mele ke liye `isRec` ke sirf pehle `n + 2` cells saaf karta hai. JavaScript version marks ke liye `Uint8Array` use karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pointer `v` dekho: ye free tickets 1 aur 2 order me deta hai, aur doosre mele me 3 se takraata hai, jo board se neeche nahi.

[[visual:lucky-draw-dry-run]]

Pehle mele ko `3 1 4 5 2` milta hai. Doosra mela jagah 2 ko ticket 1 se bharta hai, phir jagah 3 ke liye 2 se neeche koi free ticket nahi paata aur -1 print karta hai. Teesra mela pehle check par ruk jaata hai, kyunki board 3 se 2 par neeche jaata hai.

Chalo pehle jawab ko waise bhi jaanchte hain jaise checker karta hai, index 0 se. `p = 3 1 4 5 2`. Index 0: ticket 3, running maximum 3, board 3. Index 1: ticket 1, maximum 3 hi rehta hai, board 3. Index 2: ticket 4, maximum 4, board 4. Index 3: ticket 5, maximum 5, board 5. Index 4: ticket 2, maximum 5 hi rehta hai, board 5. 1 se 5 tak har ticket ek baar aata hai, aur har jagah milti hai: accepted. Agar humne iski jagah `3 4 1 5 2` print kiya hota, to index 1 board 3 ke saamne maximum 4 deta, aur checker use usi jagah saaf message ke saath reject karta. Haath se 1 aisa check karna dikhata hai ki checker ko input aur tumhare output ke alawa kuch nahi chahiye.

**Time complexity:** har mela `O(n)`: `q` par 2 passes aur 1 walk, aur pointer `v` kul zyada se zyada `n + 1` kadam chalta hai. Kul `O(t + sum of n)`, limits par lagbhag `3 · 10^5` simple steps, dobara scan ke `5 · 10^9` ke saamne.

**Space complexity:** `q`, `p` aur marks ke liye `O(n)`.

Dilchasp observations:

- **Board jumps tay karta hai aur baaki chhupaata hai.** Jawab ki saari azaadi flat jagahon me hai.
- **2 conditions sab tay karti hain.** Kabhi neeche nahi, aur `q[i] ≥ i`. Doosri ek pigeonhole argument hai: `i` alag positive numbers ka maximum kam se kam `i` hai.
- **Board se neeche ka koi bhi free ticket chalta hai.** `q[i]` se neeche free tickets ki ginti `q[i] - i + 1` hai, pehle kuch bhi chuna ho. Sabse chhota chunna sirf speed ke liye hai.
- **Sirf aage jaane wala pointer `O(n^2)` ko `O(n)` banata hai.** Jab bhi "sabse chhoti unused value" sirf badhti hai, dobara scan ki jagah pointer rakho.
- **Bharne se pehle reserve karo.** Jump values pehle mark karna hi flat jagah ko baad ke jump ka ticket churaane se rokta hai.

Humne kaise test kiya:

- Brute force, jo har order try karta hai, ne har chhota test jaancha (8 tickets tak), valid boards ke saath aur aise boards ke saath jo neeche jaate hain, bahut neeche rehte hain ya `n` se neeche rukte hain.
- Neeche jaakar wapas chadhne wale boards (`3 2 3`, `2 3 4 5 4`) jump ko koi bhi badlaav maanna pakadte hain.
- Kabhi neeche na jaane wale par beech me ya ant me `q[i] < i` wale boards (`1 1 4 4`, `2 2 3 3`) chhoota hua neeche ka check pakadte hain.
- Valid boards jinke chhupe tickets `q[i] - 1` nahi (Sample 1) "board ke theek neeche" wala andaaza pakadte hain.
- `q = n n ... n` aur `n = 10^5` ke random order ka running maximum 1 se dobara scan ko limit se 4 guna se zyada chalaate hain.
- 10 tickets ke 10^4 mele melon ke beech arrays reset karna aur output format jaanchte hain.

Aam galtiyan:

- Ye check na karna ki board upar jaata hai.
- Jagah ko jump kehna jab board badalta hai, na ki jab badhta hai.
- Jump values reserve karna bhoolna, to flat jagah baad ke jump ka ticket le leti hai.
- Ye check na karna ki free ticket board se neeche hai.
- Free ticket lene ki jagah chhupe tickets ka formula andaaza lagana.
- Har flat jagah par 1 se dobara scan karna, jo `O(n^2)` hai.

Is chapter ke related problems: `k-inversions-order` (left se right bana ek aur permutation, budget greedy kharch karte hue), `no-fixed-point-order` (har jagah ek property wala permutation, aur ek chhota case jo -1 hai) aur `runs-binary-string` (pehle tay dhaancha rakho, phir extra tukde wahan chhupao jahan wo kuch na badlein).

Interview follow-ups:

- **Iski jagah lexicographically sabse bada order print karo.** Har flat jagah par board se neeche ka **sabse bada** free ticket lo. Ginti ka argument kehta hai ki ye bhi hamesha surakshit hai, par ab tumhe "`q[i]` se neeche sabse badi free value" ke liye ek structure chahiye, jaise sorted set ya free values ka stack.
- **Kitne orders ye board dete hain?** Flat jagah `i` par theek `q[i] - i + 1` choices hain, pehle ke chunaav se alag. To ginti flat jagahon par `q[i] - i + 1` ka product hai (bada ho to kisi prime ke modulo).
- **Agar board running minimum dikhaye to?** Sab ulta karo: jumps neeche jaate hain, tay ticket `q[i]` hai, aur flat jagah ko board se **upar** free ticket chahiye, condition `q[i] ≤ n - i + 1` ke saath.
- **Agar running maximum aur running minimum dono diye hon?** Tab har jagah ya to unme se ek se tay hai ya dono ke beech sach me fit honi chahiye, aur ginti wale check me thodi aur saavdhaani chahiye.
- **Agar kuch readings gayab hon (0 dikhein)?** Ab readings bhi tum chunte ho; jo greedy board ko jitna ho sake neeche rakhe wo achhi shuruaat hai, aur haath se chhote cases niyam dikha denge.

**Revision card:** -1 tabhi jab `q` neeche jaaye ya `q[i] < i`; jumps (`q[i] > q[i - 1]`) `q[i]` par tay hain; unhe mark karo, phir flat jagahon ko left se right 1 pointer se sabse chhote unused non-jump ticket se bharo, jo `q[i]` se neeche hona chahiye; `O(n)`.

**Jab data kuch jagahein tay kar de, to pehle unhe rakho aur unki values reserve karo; phir khaali jagahein greedy se bharo, aur ginti se saabit karo ki hamesha kaafi values bachi hain.**
