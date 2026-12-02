## Samasya

**`n ≤ 20` switches hain, aur switch `j` mask `s[j]` ki lights palatta hai (light `b` bit `b` hai, bits 0 se numbered). Saari lights band se shuru hoti hain. `q` target patterns `t` me se har ek ke liye wo sabse kam switches print karo jinke palatne milkar theek `t` dete hain, ya -1 agar switches ka koi group ye nahi karta.**

```
Input:
3 4 5
1 6 7
7
6
0
8
1

Output:
1
1
0
-1
1
```

Switch 0 light 0 palatta hai, switch 1 lights 1 aur 2, switch 2 lights 0, 1 aur 2. Pattern 7 akele switch 2 se aata hai, ya switches 0 aur 1 saath se; sabse kam 1 hai. Pattern 0 ko koi press nahi chahiye. Light 3 kisi switch par nahi, to pattern 8 namumkin hai.

## Samasya samjho

Turant code par mat koodo. Kahani kisi order me button dabaane ki hai, aur pehla kaam ye dekhna hai ki order, aur do baar dabaana, maayne nahi rakhte. Tab problem masks ka ek saaf sawaal ban jaata hai.

- **Switch apni lights palatta hai.** Palatna XOR hai: light `b` theek tab badalti hai jab `s[j]` ki bit `b` 1 ho. To switch `j` dabaane ke baad pattern `p` `p ^ s[j]` ban jaata hai.
- **Order maayne nahi rakhta.** XOR commutative aur associative hai: `p ^ a ^ b = p ^ b ^ a`. Pehle switch 0 phir switch 1 wahi pattern deta hai jo pehle switch 1 phir switch 0.
- **Switch do baar dabaana cancel ho jaata hai.** `p ^ a ^ a = p`. To press plan sirf isse maayne rakhta hai ki **kaunse switches odd baar dabe**, aur sabse kam presses kabhi kisi switch ko do baar nahi dabaate.
- **To plan switches ka ek group hai, `n` bits ka mask.** Group ki bit `j` 1 hai jab switch `j` ek baar dabaaya gaya. Saari band se ye jo pattern banata hai wo group ke switches par `s[j]` ka XOR hai, aur iski keemat group me 1 bits ki ginti hai.

Ye rahe Sample 1 ke switches 4-bit masks ki tarah (light 3 left par):

| switch | `s[j]` | lights 3 2 1 0 |
|---|---|---|
| 0 | 1 | 0 0 0 1 |
| 1 | 6 | 0 1 1 0 |
| 2 | 7 | 0 1 1 1 |

Switches 0 aur 1 saath me `0001 ^ 0110 = 0111 = 7` palatte hain, wahi lights jo akela switch 2. Dono pattern 7 banate hain, 2 presses me aur 1 press me. Hume 1 chahiye.

Ab sawaal ye hai: **switches ke saare `2^n` groups me se kin groups ka XOR `t` ke barabar hai, aur unme sabse chhota size kya hai?**

> **Note:** Interview me poochho "switch do baar dabaana 2 presses ginta hai ya use undo karta hai?" aur "kya khaali plan allowed hai?". Yahan doosra press pehle ko undo karta hai, to wo kabhi kaam ka nahi, aur khaali plan allowed hai: wo 0 presses me saari-band pattern deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read the switches -> go through every group of switches once, fill a table pattern -> fewest switches -> answer each target with 1 lookup
```

### Input ke sawaal

- Kitne switches? **1 se 20 tak.** To zyada se zyada `2^20 = 1048576` groups, lagbhag `10^6`.
- Kitni lights? **1 se 20 tak.** To zyada se zyada `2^20` patterns, aur har pattern ki 1 entry wali table memory me aaraam se aati hai.
- Kitne targets? **1 se 10^5 tak.** Jitna hum ek-ek karke search kar sakte hain usse bahut zyada.
- Kya switch kuch na palte (`s[j] = 0`)? **Haan.** Wo kabhi madad nahi karta.
- Kya 2 switches barabar ho sakte hain? **Haan.** Dono dabaane se cancel ho jaata hai.
- Kya target namumkin ho sakta hai? **Haan,** jaise jab wo aisi light jalaata hai jise koi switch nahi chhoota.

### Output ke sawaal

- Kitni lines? **Har target ki 1.**
- Agar target 0 ho to? **0 print karo,** khaali group.
- Agar koi group target na de to? **-1 print karo.**
- Jawab kitna bada? **Zyada se zyada `n`,** jab har switch dabaana pade.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1, switches `1 6 7`, targets `7 6 0 8 1` → `1 1 0 -1 1`.

**Kyun ye example?** Isme ek pattern hai jise banane ke 2 tareeke hain, 2 alag sizes ke saath, to hume chhota lena hai. Isme target 0 (koi press nahi) bhi hai, aur ek target jo aisi light use karta hai jise koi switch nahi chhoota (-1).

**Example 2:** Sample 2, switches `1 2 4 8`, targets `15 5 0` → `4 2 0`.

**Kyun ye example?** Har switch 1 light hai, to har pattern ka theek 1 group hai, aur jawab bas jalti lights ki ginti hai. Ye 1 se bade jawab dikhata hai, saare `n` switches tak.

**Example 3:** Sample 3, switches `0 5`, targets `5 4 0` → `1 -1 0`.

**Kyun ye example?** Switch 0 kuch nahi palatta. Uske saath aur uske bina wala group ek hi pattern deta hai, to table ko chhota wala rakhna hai. Aur akeli light 2 nahi ban sakti: switch 1 lights 0 aur 2 hamesha saath palatta hai.

**Example 4:** 5 lights ke saath switches `3 6 12 24 17`, targets `1 31 0` → `-1 -1 0`.

**Kyun ye example?** Har switch theek 2 lights palatta hai. 2 lights palatne se jalti lights ki ginti -2, 0 ya +2 badalti hai, to ye kabhi nahi badalta ki wo ginti odd hai ya even. 0 jalti lights se shuru karke odd ginti namumkin hai. Patterns 1 aur 31 me 1 aur 5 lights hain, dono odd, to dono -1 print karte hain. Ek jaldi wala parity tark bina kisi search ke "namumkin" saabit kar sakta hai.

Chalo Example 1 ke har group ko list karte hain, mask 0 se mask 7 tak. Mask ki bit `j` ka matlab hai switch `j` dabaaya gaya:

| mask | dabaaye switches | unki lights ka XOR | switches |
|---|---|---|---|
| 0 | koi nahi | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 2 | 1 | 6 | 1 |
| 3 | 0, 1 | 1 ^ 6 = 7 | 2 |
| 4 | 2 | 7 | 1 |
| 5 | 0, 2 | 1 ^ 7 = 6 | 2 |
| 6 | 1, 2 | 6 ^ 7 = 1 | 2 |
| 7 | 0, 1, 2 | 1 ^ 6 ^ 7 = 0 | 3 |

Ab table ko pattern ke hisaab se padho, sabse chhota size rakhkar:

- Pattern 0: masks 0 aur 7, sizes 0 aur 3. Sabse kam **0**.
- Pattern 1: masks 1 aur 6, sizes 1 aur 2. Sabse kam **1**.
- Pattern 6: masks 2 aur 5, sizes 1 aur 2. Sabse kam **1**.
- Pattern 7: masks 3 aur 4, sizes 2 aur 1. Sabse kam **1**.
- Har doosra pattern, jaise 8: koi mask nahi. **-1**.

Targets `7, 6, 0, 8, 1` padhkar `1, 1, 0, -1, 1` dete hain. Ye sample se match karta hai.

Observations:

- **Jawab sirf switches par tike hain, targets par nahi.** Table "pattern → sabse kam switches" kisi bhi target ko padhne se pehle ek baar ban sakti hai.
- **Har group ka XOR ek chhote group se 1 step door hai.** Mask 6 mask 4 plus switch 1 hai, to uska XOR `xr[4] ^ s[1] = 7 ^ 6 = 1` hai. Agar masks par badhte order me chalein, to chhota group hamesha pehle ho chuka hota hai.
- **Size bhi waise hi 1 badhta hai.** Mask 6 me mask 4 se 1 switch zyada hai.
- **Kai groups ek pattern share kar sakte hain.** Table ko minimum rakhna hai, pehla ya aakhri nahi.

**Pehle ek galat mod.** "Masks par order me chalo aur har pattern ko table me pehli baar dikhne par likh do; baad ke masks bade hain, to wo zyada switches use karte hain." Example 1 me pattern 7 pehli baar mask 3 par aata hai (switches 0 aur 1, size 2), aur mask 4 (switch 2, size 1) baad me aata hai. **Par ye galat jawab deta hai!** Ye target 7 ke liye 2 print karta hai, aur jawab 1 hai. Bada mask **number** bada **group** nahi hai: mask 4 `100` hai, 1 switch, jabki mask 3 `011` hai, 2 switches. **Seekh: mask numbers ka order group sizes ka order nahi hai. Har baar sizes milaao aur chhota rakho.**

**Ek doosra galat mod.** "Non-empty masks par 1 se `2^n - 1` tak chalo, aur unse table bharo." Table har jagah -1 se shuru hoti hai, aur loop mask 0 par kabhi nahi jaata. Example 1 me target 0 ke liye ye 3 print karta hai (mask 7, saare 3 switches), aur Example 2 me -1. **Par ye galat jawab deta hai!** Target 0 ko koi press nahi chahiye. **Seekh: khaali group bhi ek group hai. Loop se pehle `best[0] = 0` set karo.**

**Ek teesra galat mod, greedy wala.** "Lights ek-ek karke jalaao: sabse neeche ki galat light ke liye, wo pehla switch dabaao jo use chhoota hai." Example 1 me target 7 ke liye light 0 galat hai, aur light 0 wala pehla switch switch 0 hai. Ab lights 1 aur 2 galat hain, aur switch 1 dono theek karta hai. Ye 2 presses hain. **Par ye galat jawab deta hai!** Akela switch 2 lights 0, 1 aur 2 palatta hai, to 1 press kaafi hai. Jo press abhi 1 light theek karta hai wo baad ke behtar press ka raasta rok sakta hai, aur greedy rule ye nahi dekh sakta. **Seekh: jab choices XOR se ek doosre par asar daalti hain, local rule safe nahi. Sirf `2^20` groups ke saath, hum sab dekh sakte hain.**

### Brute force

Seedha tareeka har target ko alag sambhalta hai: switches ka har group try karo, uska XOR banao, aur match karne wala sabse chhota group rakho.

```
for each target t:
    ans = -1
    for mask = 0 .. 2^n - 1:
        x = XOR of s[j] for the j in mask
        if x == t and (ans == -1 or popcount(mask) < ans): ans = popcount(mask)
    print ans
```

Ye saaf taur par sahi hai: ye har mumkin plan dekhta hai. Har mask ka XOR O(1) me banne par bhi (neeche wale lowest-bit step se), ye har target `2^n` steps leta hai. `n = 20` aur `q = 10^5` targets ke saath ye `10^6 · 10^5 = 10^11` steps hain. Computer ek second me lagbhag `10^9` simple steps karta hai, to 1 second ki limit ke saamne ye minutes leta hai. Agar har mask ka XOR shuru se banaya jaaye, to ye phir 20 guna bura hai.

Barbaadi kahan hai? Har target unhi `2^n` groups se guzarta hai aur wahi XORs banata hai. Groups target par nahi tike. Hume unpar ek baar chalna chahiye aur jo mila wo yaad rakhna chahiye.

### Optimal

Saare `2^n` groups par **ek baar** chalo, aur ek table bharo:

```
best[x] = the fewest switches whose XOR is x, or -1 if none
```

Table me `2^m` entries hain, har pattern ki 1. Phir har target `best[t]` hai.

**Har XOR O(1) me, sabse neeche ki set bit se.** `mask > 0` wale mask ke liye:

- `low = mask & -mask` uski sabse neeche ki set bit hai. Two's complement me `-mask` hai "`mask` ki har bit palto, phir 1 jodo". Palatne se sabse neeche ka 1 0 ban jaata hai aur uske neeche ke zeros 1s; 1 jodne par carry un 1s se guzarta hai aur usi jagah rukta hai, use phir se 1 banaakar. Us jagah ke oopar `-mask` me `mask` ki palti bits hain, to wahan AND 0 hai, aur `mask & -mask` theek sabse neeche ka 1 rakhta hai. `mask = 6 = 110` ke liye `-6` `...010` par khatam hota hai, aur `6 & -6 = 010 = 2`.
- `prev = mask ^ low` wahi group hai us switch ke bina. Ye chhota number hai, to badhte masks wale loop me ye pehle ho chuka hai.
- Switch ka number `ctz(low)` hai, trailing zeros ki ginti: C++ me `__builtin_ctz`, Java me `Integer.numberOfTrailingZeros`, Python me ek chhoti table ya `bit_length() - 1`.

To:

```
xr[mask] = xr[prev] ^ s[ctz(low)]
pc[mask] = pc[prev] + 1
```

aur har mask ke baad `best[xr[mask]] = min(best[xr[mask]], pc[mask])`, -1 ko "abhi kuch nahi" maankar.

Is step ka ek judwa bhi hai jo sabse neeche ki jagah sabse **oonche** switch ko use karta hai: har switch `j` ke liye, ab tak bane har group (`2^j` se neeche ke saare masks) ki ek copy switch `j` jodkar banti hai, to `xr[mask | (1 << j)] = xr[mask] ^ s[j]`. Ye wahi array usi O(2^n) time me bharta hai, har naye switch ke saath groups ki list dugni karta hai. Dono tareeke chalte hain; ye chapter sabse neeche ki bit use karta hai, kyunki wahi `mask & -mask` step submask loops aur Fenwick trees me phir aata hai.

Poora plan:

```
best[x] = -1 for every x;  best[0] = 0
xr[0] = 0, pc[0] = 0
for mask = 1 .. 2^n - 1:
    low = mask & -mask, prev = mask ^ low
    xr[mask] = xr[prev] ^ s[ctz(low)]
    pc[mask] = pc[prev] + 1
    if best[xr[mask]] == -1 or pc[mask] < best[xr[mask]]: best[xr[mask]] = pc[mask]
for each target t: print best[t]
```

Chalo Example 1 par loop chalaate hain aur use oopar ki table dobara banaate dekhte hain. Mask 1: `low = 1`, `prev = 0`, `xr = 0 ^ s[0] = 1`. Mask 2: `low = 2`, `prev = 0`, `xr = 0 ^ s[1] = 6`. Mask 3: `low = 1`, `prev = 2`, `xr = 6 ^ 1 = 7`, size 2, to abhi ke liye `best[7] = 2`. Mask 4: `low = 4`, `prev = 0`, `xr = 7`, size 1, aur 1 2 se chhota hai, to `best[7] = 1`. Mask 5: `prev = 4`, `xr = 7 ^ 1 = 6`, size 2, koi badlaav nahi. Mask 6: `low = 2`, `prev = 4`, `xr = 7 ^ 6 = 1`, size 2, koi badlaav nahi. Mask 7: `prev = 6`, `xr = 1 ^ 1 = 0`, size 3, aur `best[0] = 0` rehta hai. Table hai `best[0] = 0`, `best[1] = 1`, `best[6] = 1`, `best[7] = 1`.

Example 3 dikhata hai ki loop bekaar switch ko kaise sambhalta hai. Switches `0 5` hain. Mask 1 akela switch 0 hai: `xr = 0`, size 1, par `best[0]` pehle se 0 hai, to kuch nahi badalta. Mask 2 switch 1 hai: `xr = 5`, size 1, to `best[5] = 1`. Mask 3 dono hain: `xr = 0 ^ 5 = 5`, size 2, jo 1 se chhota nahi, to kuch nahi badalta. Table `best[0] = 0` aur `best[5] = 1` ke saath khatam hoti hai, aur target 4 ko -1 milta hai. Kuch na palatne wala switch kabhi jawab bura nahi karta, kyunki minimum hamesha uske bina wala group pasand karta hai.

**Ye sahi kyun hai?** Switches ka har group 0 se `2^n - 1` tak ka koi mask hai, aur loop (plus mask 0 ke liye `best[0] = 0`) har ek par theek ek baar jaata hai. Har ek ke liye `xr[mask]` uska pattern hai: mask 0 ke liye ye sach hai, aur `xr[mask] = xr[prev] ^ s[j]` wo 1 switch jodta hai jo `prev` me nahi. `pc[mask]` uska size hai, usi step se. Table us pattern wale saare groups par minimum size rakhti hai, jo jawab ki definition hai. Jo pattern koi group nahi banata wo -1 rakhta hai.

**Ek tasveer jo madad karti hai.** Masks ko ek family tree samjho. 0 ke alawa har mask ka ek parent hai: wo khud apne sabse neeche ke switch ke bina. Mask 6 (`110`) ka parent 4 (`100`) hai, mask 4 ka parent 0. Bachche ka XOR parent ka XOR plus 1 switch hai. Masks par chhote se bade chalne se har parent apne bachchon se pehle aata hai, to har mask ka 1 XOR poora tree bana deta hai.

> **Note:** Table **patterns** se indexed hai, to uska size `2^m` hai, lights se tay. `xr` aur `pc` arrays **groups** se indexed hain, to unka size `2^n` hai, switches se tay. Inhe milaana aasaan hai kyunki dono limits 20 hain. `n = 3` switches aur `m = 4` lights ke saath, size `2^3 = 8` ki table me pattern 8 ki jagah nahi, aur `best[8]` array ke ant se aage chala jaata hai.

**C++.**

```cpp
vector<int> xr(1 << n, 0), pc(1 << n, 0);
vector<int> best(1 << m, -1);
best[0] = 0;
for (int mask = 1; mask < (1 << n); mask++) {
    int low = mask & -mask;
    int prev = mask ^ low;
    xr[mask] = xr[prev] ^ s[__builtin_ctz(low)];
    pc[mask] = pc[prev] + 1;
    int x = xr[mask];
    if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
}
```

`__builtin_ctz(low)` `low` ke trailing zeros ginta hai, jo switch ka number hai. 0 ke liye ye undefined hai, par yahan `low` kabhi 0 nahi kyunki `mask ≥ 1`.

**Java.**

```java
int[] xr = new int[1 << n], pc = new int[1 << n];
int[] best = new int[1 << m];
Arrays.fill(best, -1);
best[0] = 0;
for (int mask = 1; mask < (1 << n); mask++) {
    int low = mask & -mask;
    int prev = mask ^ low;
    xr[mask] = xr[prev] ^ s[Integer.numberOfTrailingZeros(low)];
    pc[mask] = pc[prev] + 1;
    int x = xr[mask];
    if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
}
```

Java arrays 0 se shuru hote hain, to `best[0] = 0` se pehle `Arrays.fill(best, -1)` chahiye; iske bina har namumkin pattern 0 print karta.

**Kitni memory?** `xr` aur `pc` me `2^20` entries hain har ek me aur `best` me `2^20`: `int` ke roop me lagbhag 4 MB ke 3 arrays, kul lagbhag 12 MB, 256 MB se bahut neeche. C version `pc` aur `best` ko bytes me rakhta hai, kyunki har ginti zyada se zyada 20 hai.

**Complexity ke dabbe.** Brute force O(q · 2^n) hai. Kya targets sort karna madad karega? Barabar targets kaam baant sakte hain, par `10^5` alag targets phir bhi `10^5` searches lete hain. Kya pehle sirf chhote groups search karein? Worst case me jawab `n` hai, to hum phir bhi saare groups dekhenge. `2^n` groups par ek baar aur `2^m` table par ek baar chalna sabse kam hai jo hum kar sakte hain agar har pattern poochha ja sakta hai, to O(2^n + 2^m + q) sahi nishaana hai.

Numbers mehsoos karne ke liye: `n = 10` switches ke saath brute force har target sirf `1024` steps leta hai, `10^5` targets ke liye kul `10^8`, aur shaayad paas bhi ho jaaye. `n = 20` par ye hazaar guna zyada hai. Is problem ki limits theek wahan chuni gayi hain jahan saare groups par 1 chakkar sasta hai par har target par 1 chakkar nahi.

## Code likho

Agar family tree wali tasveer saaf hai, to code 10 lines ka hai. Pehle sanity checks:

- Kya `best` ka size `2^m` hai aur `xr`, `pc` ka `2^n`?
- Kya `best` -1 se bhara hai, aur phir `best[0] = 0`?
- Kya loop mask 1 se shuru hota hai, mask 0 `best[0] = 0` se sambhla hua?
- Kya `prev = mask ^ low` (ya `mask - low`) hai, `mask` se chhota, to pehle se bhara hua?
- Kya update chhota size rakhta hai, pehla dekha hua nahi?
- Kya targets ke jawab loop khatam hone ke baad hi diye jaate hain?

**Input size ke baare me.** Sabse bade tests me 7 digits tak ke `10^5` targets hain, lagbhag 700 KB, aur `10^5` jawab. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `In` class, aur dono output 1 buffer me ikattha karte hain. Python version kuch list operations ke saath lagbhag `10^6` loop steps karta hai, lagbhag aadha second, apni limit ke andar aaraam se.

**Ise brute force se jaancho.** `n` 12 tak aur `m` 16 tak ke liye, har target ke liye size 0, 1, 2, ... ke groups try karo aur pehle chalne wale size par ruko; table se milaao. Aise switches lo jo ek doosre par tike hon (ek switch 2 doosron ke XOR ke barabar), warna "pehla mila" bug kabhi nahi dikhta: independent switches ke saath har pattern ka theek 1 group hai, aur pehla hi sabse chhota hai.

[[code-tabs]]

C++, Java, C aur JavaScript versions wahi loop follow karte hain. JavaScript me `ctz` nahi hai, to ye `31 - Math.clz32(low)` use karta hai: `Math.clz32` 32-bit number ke leading zeros ginta hai, aur akeli bit `low = 2^j` ke liye wo `31 - j` hai. Python version har `low` ko ek chhote dictionary se uske switch par map karta hai, jo das lakh baar `bit_length()` bulaane se tez hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum har group ko apne parent group se XOR lete dekhte hain, wo group jisme sabse neeche ka switch nahi.

[[visual:panel-presses-dry-run]]

7 groups patterns `1, 6, 7, 7, 6, 1, 0` dete hain. Table `best[0] = 0`, `best[1] = 1`, `best[6] = 1` aur `best[7] = 1` ke saath khatam hoti hai, aur targets padhkar `1 1 0 -1 1` dete hain.

**Time complexity:** groups par chalne ke liye O(2^n), table taiyaar karne ke liye O(2^m) aur har target O(1): O(2^n + 2^m + q), limits par lagbhag `2 · 10^6 + 10^5` steps. Har target wali search ko lagbhag `10^11` chahiye.

**Space complexity:** `xr`, `pc` aur `best` ke liye O(2^n + 2^m).

Dilchasp observations:

- **20 items ke subsets sirf das lakh hain.** Jab bhi `n` lagbhag 20 ho, saare masks par loop achha auzaar hai, aur lowest-bit step har mask ko O(1) banata hai.
- **Jab sawaal kaam share karte hon to pehle se nikaal lo.** Groups target par nahi tike, to 1 chakkar saare targets ka jawab deta hai.
- **XOR me order aur dohraav gaayab ho jaate hain.** Ye "presses ka sequence" ko "switches ka set" bana deta hai, aur set ek mask hai.
- **Parity "namumkin" jaldi saabit kar sakti hai.** Agar har switch even lights palatta hai, to odd pattern kabhi nahi pahunchta.
- **Wahi table doosre sawaalon ke jawab deti hai.** `best[x] != -1` batata hai kaunse patterns pahunch me hain; har pattern ke masks ginna batata ki kitne tareekon se.

Humne ise kaise test kiya:

- Brute force ne, badhte size ke groups ke saath, har chhota test check kiya.
- Aise switches jahan 1 switch 2 doosron ke XOR ke barabar hai, "pehla mila group" pakadte hain.
- 0 ke barabar targets bhoola hua khaali group pakadte hain.
- Switches se zyada lights, `2^n` se oopar ke targets ke saath, `2^n` size ki table pakadti hain.
- Kuch na palatne wale switches aur dohraaye switches check karte hain ki bekaar presses kabhi gine na jaayen.
- Light pairs ki chains aur rings saare `n` switches tak ke jawab dete hain, aur parity se namumkin targets.
- `10^5` targets ke saath `n = 20` har target wali search pakadta hai.

Aam galtiyan:

- `best[0] = 0` bhoolna.
- Pattern ke liye sabse chhote ki jagah pehla mila group rakhna.
- Table ka size `2^m` ki jagah `2^n` rakhna.
- Har mask ka XOR shuru se banana, har mask 20 steps (sahi, par 20 guna dheema).
- Har target ke liye saare groups phir se search karna.

Is chapter ke related problems: `menu-mask-decoder` (mask me switches padhna), `tiffin-pack-best-taste` (wahi "saare subsets ek baar, phir queries ke jawab" plan, XORs ki jagah sums ke saath) aur `submask-listing` (bit formula se masks par chalna).

Interview follow-ups:

- **Kitne nahi, kaunse switches dabaane hain wo print karo.** Jab `best[x]` behtar ho, uske saath mask bhi rakho, aur ant me uski bits decode karo.
- **Agar 60 lights hon par switches abhi bhi 20?** `2^60` ki table namumkin hai, par sirf `2^20` patterns aa sakte hain. Array ki jagah pattern se sabse kam switches ka hash map use karo.
- **Agar 40 switches hon to?** `2^40` groups par chalna bahut zyada hai. Switches ko 20 ke 2 aadhon me baanto, har aadhe ke XORs banao, aur 2 aadhon ko milaao: ye ek baad ke chapter ka meet-in-the-middle idea hai.
- **Kya koi graph view hai?** Haan. Patterns nodes hain, aur har switch `p` se `p ^ s[j]` tak ek edge hai. Pattern 0 se breadth-first search har pattern ke liye sabse kam presses O(2^m · n) me deta hai. Ye wahi table deta hai, kyunki sabse chhota raasta kabhi switch do baar use nahi karta.
- **Kya pahunch tez bata sakte hain?** Haan, bits par Gaussian elimination (XOR basis) se: ye O(n · m) me batata hai ki `t` ban sakta hai ya nahi. Par ye sabse kam switches nahi deta, isi liye ye problem groups par chalta hai.

**Revision card:** `best[*] = -1, best[0] = 0`; har mask `≥ 1` ke liye: `low = mask & -mask`, `xr[mask] = xr[mask ^ low] ^ s[ctz(low)]`, `pc[mask] = pc[mask ^ low] + 1`, `best[xr[mask]]` me min rakho; har target `best[t]` hai; O(2^n + 2^m + q).

**Jab sawaal bahut hon aur choices kam, to lowest-bit step se har subset par ek baar chalo, har nateeje ka best jawab rakho, aur har sawaal ka jawab 1 lookup se do.**
