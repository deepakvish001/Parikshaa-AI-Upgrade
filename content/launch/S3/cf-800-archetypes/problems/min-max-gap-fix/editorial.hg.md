## Samasya

**`t` test cases me se har ek me, `n` numbers me se zyaada se zyaada 1 ko kisi bhi integer me badlo, aur (sabse bada − sabse chhota) ki sabse chhoti mumkin value print karo. Jawab 2^31 − 1 se aage ja sakta hai.**

```
Input:
3
4
1 5 6 100
3
7 7 7
2
-5 10

Output:
5
0
0
```

`1 5 6 100` me 100 wale tent ko 1 aur 6 ke beech kahin bhi le jao, maan lo 3 par: tents 1 se 6 tak hain, to spread 5 hai. `7 7 7` me saare tents pehle se saath khade hain. `-5 10` me 1 tent ko doosre ke upar rakh do: spread 0.

## Samasya samjho

Apne shabdon me: ek line par hamare paas `n` integers hain. Spread sabse bada minus sabse chhota hai. Hum zyaada se zyaada 1 number chun kar use apni pasand ke kisi bhi integer se badal sakte hain. Sabse chhota spread kitna mil sakta hai?

Jo phrases maayne rakhte hain:

- **"zyaada se zyaada 1 tent".** Hum kuch na badlein, ye bhi chalega. Aur "koi bhi integer position" ka matlab hai nayi value hum azaadi se chunte hain: wo kisi doosri value ke barabar ho sakti hai, ya unke beech kahin bhi.
- **"kai tents ek hi position share kar sakte hain".** Barabar values allowed hain, move se pehle bhi aur baad bhi. To spread 0 ho sakta hai.
- **"negative positions west me hain".** Values negative ho sakti hain. Spread phir bhi sabse bada minus sabse chhota hai; `-5` aur `10` ke saath wo 15 hai, 5 nahi.
- **"`-2 · 10^9 ≤ a_i ≤ 2 · 10^9`" aur "64-bit integers use karo".** Har value 32-bit `int` me fit hoti hai, jiski sabse badi value 2147483647 hai. Par 2 values ka difference 4 · 10^9 tak ho sakta hai. Wo fit nahi hota. Ye is problem ka overflow jaal hai, aur statement hume chetaavni bhi deta hai.
- **"`1 ≤ n`".** Camp me 1 tent ho sakta hai. Tab "doosra sabse chhota" hota hi nahi. Jo formula har sire se 2 values dekhe use `n = 1` aur `n = 2` par dhyaan chahiye.

Budget: saare camps milkar zyaada se zyaada 2 · 10^5 tents. Har tent aur har nayi position try karna bekaar hai; har tent ko ek samajhdaar nayi position ke saath try karke har baar spread dobara nikaalna bhi `O(n^2)` hai, 1 bade camp ke liye lagbhag 4 · 10^10. Hume sorting ya 1 pass chahiye.

Ye bhi dekho ki hum kya print karte hain: har camp ka 1 number, spread, move khud nahi. To jab 2 alag moves same spread dein, hume unme se chunna nahi padta.

Ye chapter aasaan problems ko families me baantta hai. Ye 1 **min/max aur sorting** problem hai: sawaal ki quantity "sabse bada − sabse chhota" hai. Aise problems me sabse pehle 1 sawaal poochna hai.

> **Note:** Min/max problem me pehla sawaal: kaunse gine chune elements jawab tay karte hain? Yahan spread sirf sabse chhoti aur sabse badi value par nirbhar hai. Baaki har value thoda hil jaaye to bhi kuch nahi badlega.

## Hal tak pahuncho

**Pehla sawaal:** spread sirf sabse west aur sabse east wale tent par nirbhar hai. To kaunsa tent hilaane layak hai?

Beech me kahin khade ek tent ke baare me socho, jo na sabse chhota hai na sabse bada. Agar hum use hilaayein, sabse chhota aur sabse bada tent wahin hain, to spread kam se kam utna hi hai jitna tha. Beech ka tent hilaana kabhi madad nahi karta.

To sirf 2 moves sochne layak hain: sabse chhoti value hilao, ya sabse badi value hilao. Aur hilaaya hua tent kahan jaaye? Baaki tents ki range ke andar kahin bhi. Tab wo na naya sabse chhota hai na naya sabse bada, aur spread bas baaki `n - 1` tents ka spread hai.

Chalo ise chhote cases par haath se check karte hain. Har case me hum pehle sort karte hain, kyunki tab sabse chhota shuru me aur sabse bada end me hota hai.

**Example 1:** `1 5 6 100` → 5.

**Kyun ye example?** Ye pehla sample hai, aur isme saaf outlier hai: 100 baaki se bahut door hai. Use andar le jao, aur baaki `1 5 6` ka spread 5 hai. Iski jagah west tent hilaane par `5 6 100` bachta hai, spread 95. Sabse achha 5 hai.

**Example 2:** `-1000 1 2 3 4` → 3.

**Kyun ye example?** Yahan outlier west me hai. East tent hilaane par `-1000 1 2 3` bachta hai, spread 1003. West tent hilaane par `1 2 3 4` bachta hai, spread 3. To hum hamesha sabse bada tent nahi hila sakte. Hume dono sire try karne hain.

**Example 3:** `1 1 9 9` → 8.

**Kyun ye example?** Har sire par 2 tents hain. Position 1 ka 1 tent hilaane par 1 par ek aur tent bachta hai. 9 ka 1 tent hilaane par 9 par ek aur bachta hai. Dono tarah spread 8 rehta hai. Hamara rule ise khud sambhaal leta hai: sabse chhota hilaane ke baad naya sabse chhota doosri value hai, jo phir se 1 hai.

**Example 4:** `10 -10 0` → 10.

**Kyun ye example?** Sorted ye `-10 0 10` hai. `-10` hilaane par `0 10` bachta hai, spread 10. `10` hilaane par `-10 0` bachta hai, spread 10. Barabari, aur dono same jawab dete hain. Negative values bhi positive ki tarah hi kaam karti hain.

**Example 5:** `5` → 0, aur `-5 10` → 0.

**Kyun ye example?** 1 tent ke saath spread shuru se 0 hai. 2 tents ke saath hum 1 ko doosre par rakh dete hain, aur spread 0 hai. In cases me kaam ka "doosra sabse chhota" ya "doosra sabse bada" nahi hai, to hum inka jawab kisi bhi formula se pehle denge.

Ye rahe examples 1 table me, sorted, dono candidates ke saath.

| sorted tents | west tent hilao | east tent hilao | jawab |
|---|---|---|---|
| `1 5 6 100` | 95 | 5 | 5 |
| `-1000 1 2 3 4` | 3 | 1003 | 3 |
| `1 1 9 9` | 8 | 8 | 8 |
| `-10 0 10` | 10 | 10 | 10 |
| `7 7 7` | 0 | 0 | 0 |

**Guess:** `n ≤ 2` ke liye jawab 0 hai. `n ≥ 3` ke liye values ko `a[0] ≤ a[1] ≤ ... ≤ a[n-1]` sort karo aur `a[n-1] - a[1]` (sabse chhota hilao) aur `a[n-2] - a[0]` (sabse bada hilao) me se chhota print karo.

Is chapter me hamesha ki tarah, examples par fit hone wala guess abhi proof nahi hai. Hum ise neeche prove karte hain. Par pehle, wo jaal jo samples bichhaate hain.

**Lalchaane wala galat mod.** Saare 3 samples me door wala tent east me hai: sample 1 me `100`, sample 2 me `30` aur `50`, sample 3 me `1000`. To jo program hamesha sabse bada tent hilaata hai aur `a[n-2] - a[0]` print karta hai, wo saare 3 samples pass karta hai. **Lekin ye galat jawab deta hai!** `-1000 1 2 3 4` par wo 1003 print karta hai, jabki west tent hilaane se 3 milta hai. Samples ne bas har outlier ek hi taraf rakh diya. Min/max problem ke 2 sire hote hain, aur hume dono check karne hain.

### Brute force

Har mumkin badlaav try karo. Har tent `i` ke liye, use har doosre tent `j` ki position par rakh kar dekho, aur spread nikaalo. "Kuch na badlo" bhi gino. Sabse chhota spread rakho.

```
best = max(a) - min(a)
for i in 0 .. n-1:
    for j in 0 .. n-1, j != i:
        b = a with b[i] = a[j]
        best = min(best, max(b) - min(b))
answer best
```

Nayi jagah ke roop me doosre tents ki positions kaafi kyun hain? Doosre tents ki range ke andar ki har position barabar achhi hai, aur doosre tent ki position us range ke andar hai. Range ke bahar ki position kabhi behtar nahi. To ye har kaam ka choice try karta hai. Iski keemat `O(n^3)` hai: 8 tents ke liye theek, 2 · 10^5 ke liye bahut slow. Hum ise stress test ke liye rakhte hain.

### Optimal

Hum `n ≥ 3` ke liye guess prove karte hain. Values sort karo: `a[0] ≤ a[1] ≤ ... ≤ a[n-1]`.

**Proof, part 1: jawab kam se kam `min(a[n-1] - a[1], a[n-2] - a[0])` hai.** Koi bhi plan lo jo zyaada se zyaada 1 value badle. Jo values nahi badli unhe dekho. Unme se kam se kam `n - 1` rehti hain.

- Agar humne kuch nahi badla, spread `a[n-1] - a[0]` hai, jo dono candidates se kam nahi.
- Agar humne sorted order me `0` aur `n-1` ke alawa kisi position ki value badli, to `a[0]` aur `a[n-1]` dono rehte hain, aur spread kam se kam `a[n-1] - a[0]` hai.
- Agar humne `a[0]` badla, values `a[1]` aur `a[n-1]` rehti hain, to spread kam se kam `a[n-1] - a[1]` hai.
- Agar humne `a[n-1]` badla, values `a[0]` aur `a[n-2]` rehti hain, to spread kam se kam `a[n-2] - a[0]` hai.

Har case me spread chhote candidate se kam nahi. (Agar 2 tents sabse chhoti position share karte hain, "`a[0]` badalna" matlab unme se 1 badalna; doosra `a[1]` hai, jo rehta hai, to tark phir bhi chalta hai.)

**Proof, part 2: chhota candidate sach me mil sakta hai.** Agar `a[n-1] - a[1]` chhota hai, `a[0]` ko `a[1]` kar do. Ab sabse chhoti value `a[1]` hai aur sabse badi `a[n-1]`, to spread theek `a[n-1] - a[1]` hai. Agar `a[n-2] - a[0]` chhota hai, `a[n-1]` ko `a[0]` kar do; spread theek `a[n-2] - a[0]` hai.

Chalo part 1 ko `1 5 6 100` par har tarah ke badlaav ke saath test karte hain. Kuch na badlo: spread 99. `5` ko kuch bhi karo: `1` aur `100` rehte hain, to kam se kam 99. `6` badlo: phir kam se kam 99. `1` badlo: `5` aur `100` rehte hain, kam se kam 95. `100` badlo: `1` aur `6` rehte hain, kam se kam 5. In lower limits me sabse chhoti 5 hai, aur part 2 100 ko 1 par le jaakar use paata hai.

Dono parts saath me: `n ≥ 3` ke liye jawab theek `min(a[n-1] - a[1], a[n-2] - a[0])` hai.

Proof ko `n ≥ 3` kyun chahiye? `n = 2` par part 2 phir bhi chalta hai: `a[1] - a[1] = 0`. Par `n = 1` par index `a[1]` hai hi nahi. Python me ye `IndexError` hai; C++ me ye aisi memory padhta hai jo hamari nahi. To formula use karne se pehle hum `n ≤ 2` ka jawab 0 dete hain. Proof apni seemaon ke baare me imaandaar hai: wo `a[1]` aur `a[n-2]` ki baat karta hai, to wo sirf tab chalta hai jab wo asli elements hon.

```
answer(a):
    if n <= 2: return 0
    sort a
    return min(a[n-1] - a[1], a[n-2] - a[0])     # in 64-bit integers
```

Sorting ki keemat `O(n log n)` hai. Ye kaafi fast hai, par hume sirf 4 values chahiye: 2 sabse chhoti aur 2 sabse badi. 1 pass jo unhe rakhe `O(n)` deta hai. Hamara C solution yahi karta hai, "jo gine chune elements jawab tay karte hain unhe dhoondho, baaki chhodo" ki ek chhoti misaal.

**Galat mod 2: differences `int` me.** Jo Java program positions `int[]` me rakhta hai aur `a[n-1] - a[1]` `int` me nikaalta hai, wo har sample pass karta hai, kyunki sample values chhoti hain. **Lekin ye bhi galat jawab deta hai!** `-2000000000 1000000000 2000000000` lo. Pehla candidate `2000000000 - 1000000000 = 10^9` hai, theek. Doosra `1000000000 - (-2000000000) = 3 · 10^9` hai, jo 2147483647 se zyaada hai. `int` me ye ghoom kar `-1294967296` ban jaata hai. Ab `Math.min` ye negative number chunta hai aur print karta hai. Sahi jawab 10^9 hai.

> **Note:** "Har value `int` me fit hoti hai" ka matlab "har difference `int` me fit hota hai" nahi. Size me 2 · 10^9 tak ki values ke saath difference 4 · 10^9 tak pahunchta hai. Limits padho aur poocho: mera program sabse bada kaunsa number compute karta hai, sirf padhta nahi?

**Galat mod 3: `n = 1` bhoolna.** Jo program har `n` par formula use karta hai, wo `n = 2` par kismat se 0 deta hai: `a[1] - a[1]` aur `a[0] - a[0]`. `n = 1` par wo `a[1]` padhta hai, jo hai hi nahi. Python me ye `IndexError` hai, aur judge runtime error dikhata hai. C++ me program kachra print kar sakta hai, jo WA ki tarah dikhta hai.

**C++ details.** `vector<long long>` me padho, sort karo, aur 2 differences `long long` me nikaalo. `long long d = a[n-1] - a[1];` likhna tabhi safe hai jab elements khud `long long` hon; agar wo `int` hote, to result store hone se pehle subtraction `int` me overflow ho jaata. `ios::sync_with_stdio(false)` ke baad `cin` se padho.

**Java details.** `long[]` aur `Arrays.sort` use karo. Primitive `long[]` par `Arrays.sort` 2 · 10^5 values ke liye kaafi fast hai. Aise fast byte reader se padho jo `-` sign samjhe. `StringBuilder` se print karo.

## Code likho

Type karne se pehle statement se checklist:

- Kya hum `a[1]` chhoone se pehle `n ≤ 2` ka jawab 0 dete hain?
- Kya hum dono candidates compare karte hain, west tent hilaana aur east tent hilaana?
- Kya values aur differences 64-bit (`long long`, `long`) hain?
- Kya hum har camp ki apni values sort karte hain, aur camps ke beech reset karte hain?

[[code-tabs]]

Python, C++, Java aur JavaScript versions sort karke 2 candidates padh lete hain. C version bina sort kiye 1 pass me 2 sabse chhoti aur 2 sabse badi values rakhta hai. JavaScript me saadhe numbers 2^53 tak exact hain, to 4 · 10^9 ki values ko `BigInt` nahi chahiye.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: `1 5 6 100`, `7 7 7` aur `-5 10`.

[[visual:gap-fix-dry-run]]

`1 5 6 100` ke liye west tent hilaane par `5 6 100` bachta hai, spread 95; east tent hilaane par `1 5 6` bachta hai, spread 5. Jawab 5 hai. `7 7 7` ke liye dono candidates 0 hain. `-5 10` ke liye `n = 2`, to jawab turant 0 hai.

Pehle 3 samples chalao. Wo "hamesha east tent hilao" wale program aur `int` wale program ke liye bhi pass hote hain, to hum haath ke tests jodte hain:

- `-1000 1 2 3 4` → 3. Outlier west me hai.
- `-2000000000 1000000000 2000000000` → 1000000000. 1 candidate 3 · 10^9 hai aur `int` me fit nahi hota.
- `-2000000000 -2000000000 2000000000 2000000000` → 4000000000. Yahan jawab khud `int` me fit nahi hota.
- `5` → 0. `n = 1`.
- `1 1 9 9` → 8. Har sire par 2 tents.

Phir stress test: bahut saare chhote camps par brute force vs hamara solution, positions -10 se 10 tak, aur kabhi kabhi 1 tent -2 · 10^9 ya 2 · 10^9 par.

```
for i in $(seq 1 300); do
  echo "$i 20 tiny" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamare liye saare 300 rounds match hue. "Hamesha east tent hilao" wala program round 1 me fail hota hai. Brute force bade camps ke liye bahut slow hai, par use chaalaak hone ki zaroorat nahi: wo har move try karta hai, to kaunsa tent hilaana hai uska har galat guess pakad leta hai.

Time ke liye sabse bada camp maayne rakhta hai: 2 · 10^5 tents. Unhe sort karne me C++ solution ko lagbhag 0.02 seconds lagte hain aur Python solution ko 0.1 seconds se kam.

> **Note:** Min/max problems me wo gine chune elements dhoondho jo jawab tay karte hain, aur prove karo ki baaki maayne nahi rakhte. Phir dono sire check karo, aur apne differences ka size check karo.

**Time complexity:** sorting ke saath har camp par O(n log n); 1-pass version ke saath O(n).

**Space complexity:** values ke liye O(n); 1-pass version me O(1) extra.

Dilchasp baatein:

- **Beech ki values kabhi maayne nahi rakhtin.** Jo value na sabse chhoti na sabse badi ho use hilaane se spread waisa hi rehta hai.
- **Hilaai hui value gaayab ho jaati hai.** Use baaki ke andar rakho, aur spread bachi hui `n - 1` values ka spread hai. To problem asal me "1 value delete karke spread sabse chhota karo" hai.
- **Sirf 4 values chahiye.** 2 sabse chhoti aur 2 sabse badi sab kuch tay karti hain.

Aam galtiyan:

- Hamesha sabse badi value hilaana.
- Differences 32-bit `int` me nikaalna.
- `n = 1` par `a[1]` use karna.
- Saare camps ke liye 1 array rakhna aur use saaf na karna, jisse pichhle camp ke tents agle me aa jaate hain.
- Bhoolna ki kuch na badalna bhi allowed hai (`n ≥ 3` par ye kabhi nahi jeet-ta, par proof ko ise cover karna chahiye).

Is chapter ke related problems: `two-smallest-cost` (ek aur problem jahan answer extremes se banta hai, aur sabse sasta item hamesha usme hota hai) aur `sort-and-pair-heights` (pehle sort karo, phir prove karo ki sorted order ke padosi sabse achha choice hain).

Interview follow-ups:

- **Agar `k` values tak badal sakein?** Tab hum siron se `k` values delete karte hain: west se `i` aur east se `k - i`, 0 se `k` tak har `i` ke liye. Jawab sabse chhota `a[n-1-(k-i)] - a[i]` hai. Ek baar sort karo, phir `O(k)` kaam. Agar `k ≥ n - 1`, jawab 0 hai.
- **Agar positions ek ek karke aayein aur hum sab store na kar sakein?** Ab tak dekhi 2 sabse chhoti aur 2 sabse badi values hi rakho, jaise hamara C solution karta hai. Ye `O(1)` memory hai, aur end me wahi formula chalta hai.
- **Agar print karna ho ki kaunsa tent hilaana hai?** Jab `a[n-1] - a[1]` chhota candidate ho to sabse chhoti value ka index print karo, warna sabse badi ka. Barabari par dono sahi hain, to checker ko dono accept karne padenge.

**Spread sirf 2 siron par nirbhar hai: sabse west ya sabse east wali value baaki ke andar le jao, dono compare karo, `n ≤ 2` ka jawab 0 do, aur differences 64 bits me rakho.**
