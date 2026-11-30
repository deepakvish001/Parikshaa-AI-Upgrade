## Samasya

**`n` boxes par price tags hain, aur kuch prices repeat ho sakti hain. Ek row left se right prices ki list hai. Wo alag rows gino jinme har 2 padosi kam se kam `d` se alag hon, aur dictionary order me pehli aisi row print karo, ya `NONE`.**

```
Input:
3 2
4 1 3

Output:
2
3 1 4
```

Prices 4, 1 aur 3 hain, aur padosiyon ko kam se kam 2 se alag hona hai. Kul 6 rows hain. Dictionary order me ye `1 3 4`, `1 4 3`, `3 1 4`, `3 4 1`, `4 1 3` aur `4 3 1` hain. Row `1 3 4` fail hoti hai, kyunki 3 aur 4 me sirf 1 ka farak hai. Row `3 1 4` pass hoti hai: 3 aur 1 me 2 ka farak, aur 1 aur 4 me 3 ka. Sirf `3 1 4` aur `4 1 3` pass hoti hain, to count 2 hai, aur pehli achhi row `3 1 4` hai.

## Samasya samjho

Seedha code par mat kudo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Row prices ki list hai, boxes ki list nahi.** Same price wale 2 boxes me same design hai. Agar unhe swap karein, to prices ki row nahi badalti, to wo wahi row hai. Hum use ek baar ginte hain.
- **Row achhi hai jab har 2 padosi kam se kam `d` se alag hon.** "Kam se kam" ka matlab `d` ke barabar gap theek hai. `d - 1` ka gap nahi.
- **Dictionary order prices ko numbers ki tarah compare karta hai.** Pehli jagah dekho jahan 2 rows alag hain. Jis row me wahan chhoti price hai, wo pehle aati hai. To `9 10` pehle aata hai `10 9` se, kyunki number ke roop me 9 chhota hai 10 se.
- **Hum 2 lines print karte hain.** Achhi rows ki ginti, phir pehli achhi row ya shabd `NONE`.

Chhote cases se edges dikhte hain. `n = 1` par koi padosi hi nahi, to akeli row hamesha achhi hai, kisi bhi `d` ke liye. `d = 0` par har row achhi hai, kyunki har gap kam se kam 0 hai. Tab count bas alag rows ki ginti hai.

Solution ka shape, use jaanne se pehle:

```
read n, d and the prices -> visit every different row once -> test each row -> count the good ones, keep the first -> print
```

> **Note:** Pehli achhi row hamesha sorted row nahi hoti. Sample me sorted row `1 3 4` fail hoti hai, aur jawab 3 se shuru hota hai. Hume sach me search karna padta hai.

### Input ke baare me sawaal

- Kitne boxes? **1 se 9 tak.** Ye chhoti limit poori problem ka sabse bada hint hai. Ye kehti hai: har row try karna allowed hai.
- Prices kitni badi? **1 se 10^9 tak.** Har price 32-bit `int` me fit hoti hai, jo 2147483647 tak rakhta hai. 2 prices ka farak size me zyada se zyada 10^9 - 1 hai, to wo bhi fit hota hai.
- `d` kitna bada? **0 se 10^9 tak.** 0 ka `d` har row ko achha bana deta hai. Bahut bada `d` har row ko bura bana sakta hai.
- Kya prices repeat ho sakti hain? **Haan.** Yahi problem ka dil hai. Sirf 2 alag prices wale 9 boxes me alag rows 9! se bahut kam hain.

### Output ke baare me sawaal

- Count kitna bada ho sakta hai? **Zyada se zyada 9! = 362880**, jab saari prices alag hon aur har row achhi ho. Ye `int` me fit hota hai.
- Kya jawab unique hai? **Haan.** Count 1 number hai, aur dictionary order achhi rows ko 1 tay order me rakhta hai, to pehli row bhi tay hai.

Ab hum task jaante hain. Chalo solution dhoondte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab `2` aur `3 1 4`.

**Kyun ye example?** Isme 1 gap theek `d` ke barabar hai: 3 aur 1 me 2 ka farak, aur `d = 2`. Jo program "kam se kam `d`" ko "`d` se zyada" padhta hai, wo dono achhi rows phenk deta hai aur 0 print karta hai. Sample ye bhi dikhata hai ki sorted row jawab nahi hai, aur input order `4 1 3` dictionary order ki shuruaat nahi hai.

**Example 2:**

```
4 3
5 2 5 2
```

Jawab `2` aur `2 5 2 5` hai.

**Kyun ye example?** 4 boxes me sirf 2 alag prices hain, har ek do baar. Alag rows `2 2 5 5`, `2 5 2 5`, `2 5 5 2`, `5 2 2 5`, `5 2 5 2` aur `5 5 2 2` hain: sirf 6, 4! = 24 nahi. Saath khadi 2 barabar prices me 0 ka farak hai, to achhi row ko har kadam par 2 aur 5 ke beech badalna padta hai. Sirf `2 5 2 5` aur `5 2 5 2` aisa karti hain. Jo program boxes ke saare 24 orders try karta hai, wo har achhi row 4 baar paata hai aur 8 print karta hai.

**Example 3:**

```
3 5
7 7 9
```

Jawab `0` aur `NONE` hai.

**Kyun ye example?** Koi row kaam nahi karti. 7 price wale 2 boxes saath nahi khade ho sakte, aur 7 aur 9 me sirf 2 ka farak hai. Har row me 3 boxes aur padosiyon ke 2 pairs hain, aur har pair bahut paas hai. To program ko "koi achhi row nahi" handle karke `NONE` print karna hoga.

Hum kya notice karte hain?

- **Search space chhota hai.** 9 boxes ke saath zyada se zyada 9! = 362880 rows hain. Har row me padosiyon ke 8 pairs hain. Sab test karna lagbhag 362880 · 8 ≈ 2.9 · 10^6 comparisons hai. Computer ye kuch milliseconds me kar deta hai.
- **Copies hi trap hain.** Hum jo rows ginte hain wo prices ki rows hain. Agar hum box positions se rows banayein, to prices ki wahi row har us tareeke ke liye aati hai jisse barabar boxes swap hote hain.
- **2nd line ke liye order maayne rakhta hai.** Agar hum rows ko dictionary order me dekhein, to pehli achhi row jo milti hai wahi jawab hai. Tab rows ko compare karne ki zaroorat hi nahi.

To plan ye hai: har alag row theek ek baar dekho, dictionary order me. C++ library me iske liye bana hua tool hai, `next_permutation`. Par pehle ek dheema solution banate hain jis par poora bharosa ho.

### Brute force

Boxes ka har order banao, har order ko prices ki row me badlo, aur rows ko ek set me daalo. Set har alag row ek baar rakhta hai, to copies ek baar gini jaati hain. Phir set ki har row test karo.

```
rows = empty set
for each order of the n boxes:
    add the row of prices for this order to rows
good = the rows in which every 2 neighbours differ by at least d
print the size of good
print the smallest row in good, or NONE
```

Ye sahi kyun hai? Prices ki har possible row boxes ke kisi order se aati hai, to set me har row hai. Set repeats hata deta hai, to har row ek baar gini jaati hai. Test theek statement wala rule hai. Lists ke set ki sabse chhoti row dictionary order me pehli hai.

Ye kitna tez hai? 9 boxes ke 9! = 362880 orders hain. Set me 9 numbers ki 362880 rows tak ho sakti hain, yaani memory me lagbhag 3.3 · 10^6 numbers. Python me ye lagbhag 1 second aur kai megabytes leta hai. `n = 9` par chal jaata hai, par memory barbaad karta hai: hum har row sirf isliye rakhte hain taaki zyaadatar ko phenk dein. Is method ko hum chhote tests ke checker ke roop me rakhte hain.

### Optimal

Chalo rows ko store karne ki jagah ek ek karke chalte hain. `next_permutation` ek sequence ko dictionary order ki agli sequence me badal deta hai, usi jagah. Jab sequence pehle se aakhri thi, to ye `false` return karta hai. To walk ye hai:

```cpp
sort(a.begin(), a.end());
do {
    // test the row a
} while (next_permutation(a.begin(), a.end()));
```

In 4 lines me 3 cheezon par dhyan chahiye: hum sort kyun karte hain, `do`/`while` kyun use karte hain, aur copies ek baar kyun gini jaati hain. Inhe dekhne ke liye chalo `next_permutation` ko kholkar andar dekhte hain.

**`next_permutation` agli row kaise dhoondta hai.** Row `1 4 3` lo. Dictionary order me iske baad agli row kya hai? Hum ise jitna kam ho sake badalna chahte hain, aur jitna right me ho sake.

1. **Pivot dhoondo.** Right end se chalo aur aakhri jagah `i` dhoondo jahan `a[i] < a[i + 1]`. `1 4 3` me pair `4 3` neeche jaata hai, par `1 4` upar jaata hai, to `i = 0` aur pivot 1 hai. Pivot ke baad sab kuch, yahan `4 3`, kabhi upar nahi jaata. Aisi tail apni values ka sabse bada order pehle se hai, to tail ke andar koi badlav badi row nahi de sakta. Pivot ko badhna hoga.
2. **Swap partner dhoondo.** Right end se phir chalo aur aakhri jagah `j` dhoondo jahan `a[j] > a[i]`. Kyunki tail kabhi upar nahi jaati, ye tail ki sabse chhoti value hai jo pivot se ab bhi badi hai. `1 4 3` me wo `j = 2` par 3 hai.
3. **Unhe swap karo.** `1 4 3` ban jaata hai `3 4 1`. Nayi pehli price, 3, sabse chhoti price hai jo us jagah 1 ke baad aa sakti hai.
4. **Tail ulto.** Swap ke baad tail `4 1` ab bhi kabhi upar nahi jaati. Use ulatne se `1 4` milta hai, uska sabse chhota order. Row ab `3 1 4` hai.

`3 1 4` sach me sample ki hamari list me `1 4 3` ke baad wali row hai. Agar koi pivot nahi hai, to poori row kabhi upar nahi jaati. Wo sabse badi row hai, dictionary order me aakhri, aur `next_permutation` use wapas sabse chhote order me sort karke `false` return karta hai.

**Pehle sort kyun zaroori hai.** Walk sirf aage badhta hai. Agar hum input order `4 1 3` se shuru karein, to hum `4 1 3` aur `4 3 1` dekhte hain aur ruk jaate hain. `4 1 3` se pehle ki 4 rows kabhi nahi dikhti. Sort karne se row dictionary order ki bilkul shuruaat par aa jaati hai, to walk har row dekhta hai.

**`while` nahi, `do`/`while` kyun.** Sorted row bhi ek row hai. `do`/`while` loop me body pehle chalti hai, to sorted row pehli call se pehle test hoti hai. Saada `while (next_permutation(...))` pehle function call karta hai aur sorted row ko bina test kiye aage nikal jaata hai.

**Copies ek baar kyun gini jaati hain.** 2 tests phir dekho: `a[i] < a[i + 1]` aur `a[j] > a[i]`. Dono strict hain. To pivot hamesha aisi value se swap hota hai jo sach me badi hai. 2 barabar prices kabhi aapas me swap nahi hoti, aur har kadam row ko strictly bada banata hai. Sabse chhoti row se sabse badi row tak ka walk, jisme har kadam bilkul agli row par jaata hai, har alag row theek ek baar dekhta hai. Example 2 me walk `2 2 5 5`, `2 5 2 5`, `2 5 5 2`, `5 2 2 5`, `5 2 5 2`, `5 5 2 2` jaata hai: theek 6 alag rows. Alag rows ki ginti `n!` ko har price ki copies ki ginti ke factorial se divide karke milti hai. Example 2 ke liye wo 4! / (2! · 2!) = 24 / 4 = 6 hai.

**Early stop wala test.** Har row ke liye hum pairs ko left se right check karte hain aur pehle us pair par ruk jaate hain jiska gap `d` se kam hai. Zyaadatar buri rows kisi shuruaati pair par fail hoti hain, to average test 8 comparisons se bahut chhota hai. Achhi row ko saare `n - 1` comparisons chahiye.

**Pehli achhi row hi jawab hai.** Walk dictionary order me chalta hai. To pehli achhi row jo milti hai, wo har doosri achhi row se pehle aati hai. Hum use ek baar copy karte hain, pehli baar, aur phir kabhi nahi chhoote.

Chalo Example 1 chalate hain. Sorted row `1 3 4` hai, aur `d = 2`.

- `1 3 4`: 1 aur 3 me 2 ka farak, theek. 3 aur 4 me 1 ka farak, 2 se kam. Buri.
- `1 4 3`: 1 aur 4 me 3 ka farak, theek. 4 aur 3 me 1 ka farak. Buri.
- `3 1 4`: gaps 2 aur 3. Achhi. Count 1 hai, aur ye pehli achhi row hai, to hum ise rakh lete hain.
- `3 4 1`: 3 aur 4 me 1 ka farak. Buri.
- `4 1 3`: gaps 3 aur 2. Achhi. Count 2 hai.
- `4 3 1`: 4 aur 3 me 1 ka farak. Buri. `next_permutation` `false` return karta hai, aur walk khatam.

Jawab `2` aur `3 1 4` hai. Sahi.

**Ye sahi kyun hai?** Walk sabse chhoti row se shuru hota hai aur har baar agli row par jaata hai, sabse badi row tak. To ye prices ki har alag row theek ek baar dekhta hai, aur dictionary order me. Test statement wala rule hai. To count achhi rows ki ginti hai, aur pehli mili achhi row dictionary order me pehli hai. Agar koi row pass nahi hoti, to kuch nahi rakha jaata, aur hum `NONE` print karte hain.

**Ye kitna tez hai?** Worst case ginte hain: 9 alag prices aur `d = 0`, to har row achhi hai. 9! = 362880 rows hain. Har test 8 comparisons karta hai, kul lagbhag 2.9 · 10^6. Har `next_permutation` call zyada se zyada 9 values scan aur reverse karti hai, aur average me 3 se kam chhooti hai. To poora walk kuch million saade steps hai. C++ kuch milliseconds me khatam karta hai, aur Python version bhi 1 second se kam me chalta hai.

**`n = 12` par kya badlega?** 12! = 479001600 rows. Har ek par 11 comparisons ke saath ye lagbhag 5.3 · 10^9 steps hai, C++ me bhi bahut dheema. Walk ab fit nahi hoga. Alag idea chahiye: rows ko box dar box banao aur sirf wahi yaad rakho jo maayne rakhta hai, ab tak use hue boxes ka set aur aakhri price. Isse 2^12 · 12 = 49152 states milte hain, agle box ke liye zyada se zyada 12 choices ke saath, lagbhag 6 · 10^5 steps. Is idea ko bitmask DP kehte hain, aur ye aage ke chapter me aata hai. Ye boxes ke orders ginta hai, to aakhir me copies ke factorials se divide karna padta hai. `n ≤ 9` ke liye walk zyada simple aur kaafi tez hai, to hum wahi use karte hain.

**Java: `nextPermutation` nahi hai, to hum likhte hain.** Java ki library me aisa koi method nahi. Upar ke 4 steps kuch lines me aa jaate hain:

```java
static boolean nextPerm(int[] a) {
    int n = a.length, i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;   // 1. the pivot
    if (i < 0) return false;                   // the last row
    int j = n - 1;
    while (a[j] <= a[i]) j--;                  // 2. the swap partner
    int t = a[i]; a[i] = a[j]; a[j] = t;       // 3. swap
    for (int l = i + 1, r = n - 1; l < r; l++, r--) {
        t = a[l]; a[l] = a[r]; a[r] = t;       // 4. reverse the tail
    }
    return true;
}
```

2 loop tests dekho: `a[i] >= a[i + 1]` aur `a[j] <= a[i]`. Ye strict tests `a[i] < a[i + 1]` aur `a[j] > a[i]` ke ulte hain. Agar 1st loop me `>=` ki jagah `>` likho, to barabar prices ka pair pivot ban sakta hai, aur copies walk tod deti hain. Phir hum `Arrays.sort(a)` se sort karte hain aur C++ jaisa hi `do`/`while` use karte hain.

> **Note:** Upar wale `nextPerm` ke ulat, C++ ka `next_permutation` `false` return karte waqt row ko wapas sabse chhote order me sort bhi kar deta hai. Hamara haath se likha version aakhri row ko waise hi chhod deta hai. Yahan isse farak nahi padta, kyunki us pal hum ruk jaate hain.

**Python, C aur JavaScript.** C me bhi aisa function nahi, to C reference me wahi haath se likha function hai. Python me `itertools.permutations` hai, par wo positions par kaam karta hai: copies ke saath wo wahi row kai baar deta hai, bilkul neeche wale galat mod ki tarah. To Python reference bhi 4 steps haath se likhta hai. JavaScript me aisa function nahi, aur uska default `sort` numbers ko text ki tarah compare karta hai, to `[10, 9]` `10 9` hi rehta hai. Hume `(x, y) => x - y` se sort karna padta hai.

> **Note:** Saari prices zyada se zyada 10^9 hain, to `abs(a[i] - a[i + 1])` C++ aur Java me `int` me fit hota hai. Dono prices positive hain, aur 2 positive `int` values ka farak kabhi overflow nahi hota. Agar prices negative ho sakti, -2 · 10^9 tak neeche, to farak 2^31 paar kar sakta tha aur `long long` ya `long` chahiye hota.

### Lalchaane wale galat mod

**Galat mod 1: boxes ke orders par chalo.** Ye safe lagta hai ki boxes ko 0 se `n - 1` tak number do, `next_permutation` se in numbers ke saare `n!` orders par chalo, aur har order ke liye prices ki row test karo:

```cpp
iota(idx.begin(), idx.end(), 0);
do {
    for (int i = 0; i < n; i++) row[i] = a[idx[i]];
    if (good(row)) count++;
} while (next_permutation(idx.begin(), idx.end()));
```

**Lekin ye galat jawab deta hai!** Indices saare alag hain, to walk saare `n!` orders dekhta hai, aur 2 orders jo sirf barabar price ke 2 boxes swap karte hain, wahi row dete hain. Example 2 me har achhi row 2! · 2! = 4 orders se banti hai, to ye 2 ki jagah 8 print karta hai. Fix ye hai ki khud prices par chalo, sorted, taaki `next_permutation` copies dekhe aur unhe skip kare.

**Galat mod 2: sort bhool jaana.** `sort` ke bina walk input order se shuru hota hai. Example 1 me ye `4 1 3` se shuru hota hai, sirf `4 1 3` aur `4 3 1` dekhta hai, aur `1` aur `4 1 3` print karta hai. Jis test me prices ghatte order me aati hain, wahan ye sirf 1 row dekhta hai.

**Galat mod 3: `do`/`while` ki jagah `while`.** `5 10` aur prices `10 20 30 40 50` lo. In prices me se kinhi 2 ka har gap 10 ka multiple hai, to 5! = 120 rows me se har ek achhi hai, aur pehli `10 20 30 40 50` hai. `while (next_permutation(...))` loop sorted row kabhi test nahi karta. Ye `119` aur `10 20 30 50 40` print karta hai.

**Galat mod 4: reverse ke bina haath se likha next permutation.** Java me steps 1 se 3 likhna aur step 4 bhool jaana aasaan hai. Har kadam ab bhi row ko bada banata hai, to loop khatam hota hai, par kai rows ke upar se kood jaata hai. `1 3 4` se ye `1 4 3` par jaata hai, phir `3 4 1` par, aur `3 1 4` chhoot jaata hai. Example 1 me ye 0 aur `NONE` print karta hai.

**Galat mod 5: "kam se kam `d`" ki jagah "`d` se zyada".** Bure pair ke liye test `abs(a[i] - a[i + 1]) <= d` `d` ke barabar gap ko phenk deta hai. Example 1 ki dono achhi rows me aisa gap hai, to ye 0 print karta hai. Hamare kai tests me prices ek grid par hain, jahan `d` ke barabar gaps aam hain.

**Galat mod 6: har recursive call me nayi list se rows banana.** Python me ek recursive function jo har kadam par `prefix + [x]` aur `rest[:i] + rest[i + 1:]` banata hai, aur saari rows ek set me rakhta hai, ab bhi sahi hai. `n = 9` par ye hamare walk se lagbhag 3 guna dheema chalta hai aur bahut memory leta hai, par pass ho jaata hai. Ye achha checker hai. Ye behtar solution nahi hai, aur `n = 11` ya `n = 12` par time aur memory sabse pehle isi ki khatam hogi.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya walk se pehle prices sort hui hain, numbers ki tarah?
- Kya loop `do`/`while` hai, taaki sorted row test ho?
- Kya walk prices par chalta hai, box positions par nahi?
- Kya test bure pair ke liye `< d` use karta hai, taaki `d` ke barabar gap theek ho?
- Kya pehli achhi row sirf ek baar copy hoti hai?
- Kya count 0 hone par `NONE` print hota hai?
- Kya poora output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: `n`, `d` aur prices padho, sort karo, `do`/`while` se chalo, har row ko early stop ke saath test karo, gino, pehli achhi row rakho, print karo. C++ library se `sort` aur `next_permutation` use karta hai. Java `Arrays.sort` aur wahi 4 steps wala hamara `nextPerm` use karta hai. Java numbers `StreamTokenizer` se padhta hai, jo 10^9 tak ke poore numbers ke liye tez aur exact hai. Python aur C bhi 4 steps haath se likhte hain. JavaScript number comparator se sort karta hai.

> **Note:** C++ me `best = a` vector copy karta hai, aur Java me `best = a.clone()` array copy karta hai. Java me `best = a` sirf reference copy karta, to `best` walk ke saath badalta rehta aur aakhri row ban jaata. Python me `a[:]` copy banata hai.

## Jaancho aur seekho

Chalo Example 1 par Python reference chalate hain aur row `a`, bure pair ki jagah `i`, aur count dekhte hain.

[[visual:arrangement-dry-run]]

Sorted row `1 3 4` sabse pehle test hoti hai aur apne 2nd pair par fail hoti hai. `1 4 3` bhi fail hoti hai. `3 1 4` pehli achhi row hai, to wo gini jaati hai aur save hoti hai. `3 4 1` turant fail hoti hai, `4 1 3` 2nd achhi row hai, aur `4 3 1` fail hoti hai. Aakhri row ke baad walk rukta hai, aur program 2 aur `3 1 4` print karta hai.

**Time complexity:** worst case me O(n! · n). Zyada se zyada n! alag rows hain, har test zyada se zyada `n - 1` comparisons karta hai, aur har `next_permutation` kadam zyada se zyada `n` values chhoota hai. `n = 9` ke liye ye kuch million steps hai. Copies ke saath rows kam hain: `n!` ko har price ki copies ki ginti ke factorial se divide karo.

**Space complexity:** O(n). Hum abhi ki row aur 1 saved row rakhte hain. Brute force ko apne rows ke set ke liye O(n! · n) chahiye.

Dilchasp baatein:

- **Chhota `n` ek hint hai.** `n ≤ 9` ka matlab "har row try karo". `n ≤ 20` ka matlab hota "har subset try karo". `n ≤ 10^5` ka matlab hota O(n log n) ke aaspaas kuch.
- **Sorting hi walk ko poora banata hai.** `next_permutation` sirf aage badhta hai, to use sabse chhoti row se shuru karna padta hai.
- **Strict comparisons copies ko muft me sambhaal lete hain.** Library kabhi 2 barabar values swap nahi karti, to wahi row kabhi do baar nahi banti.
- **Dictionary order 2nd jawab muft me deta hai.** Kyunki walk order me hai, "pehli achhi row" bas "pehli mili achhi row" hai.

Humne kaise test kiya:

- Brute force, jo har row ek set me rakhta hai, ne har chhota test check kiya.
- Sirf 2 ya 3 alag prices wale tests kai copies banate hain, to boxes ke orders par chalna wahi row kai baar ginta hai.
- Ghatte order me prices wale tests `sort` ke bina walk ko sirf 1 row dikhate hain.
- Grid wale tests, jahan kai gaps `d` ke barabar hain, strict check pakadte hain.
- Ek test jisme sorted row khud achhi hai, saada `while` pakadta hai.
- Prices 3, 9, 10 aur 100 wala test JavaScript ka text sort pakadta hai.
- `d = 0` aur 9 alag prices wale tests sabse bada count, 362880, aur sabse lamba running time dete hain.

Aam galtiyan:

- Box positions ke orders par chalna aur har row ko har order ke liye ek baar ginna.
- Bina sort kiye walk shuru karna.
- `do`/`while` ki jagah `while` use karna, to sorted row chhoot jaati hai.
- Haath se likhe next permutation me tail ulatna bhool jaana.
- Uske 1st loop me jahan `>=` chahiye wahan `>` likhna, to barabar values pivot ban jaati hain.
- "Kam se kam `d`" ko "`d` se zyada" padhna.
- Java me pehli achhi row ko reference se save karna, to wo baad me badal jaati hai.

Is chapter ke related problems: `all-seating-orders` (`next_permutation` se har alag row print karo) aur `next-arrangement` (sirf wo row print karo jo di gayi row ke theek baad aati hai).

Interview follow-ups:

- **Agar `n` 12 ho to?** Walk ko lagbhag 5.3 · 10^9 steps chahiye. Use hue boxes ke set aur aakhri price par bitmask DP use karo, lagbhag 6 · 10^5 steps, aur copies ke factorials se divide karo.
- **Kya walk buri rows ko tezi se skip kar sakta hai?** Haan. Agar pehla bura pair jagah `i` aur `i + 1` par hai, to har row jo wahi `i + 2` prices se shuru hoti hai, wo bhi fail hoti hai. Jagah `i + 1` ke baad wala hissa ghatte order me sort karo, aur agli `next_permutation` call un sab rows ke upar se ek saath kood jaati hai.
- **Agar pehli ki jagah aakhri achhi row chahiye to?** Poori list par chalo aur saved copy ko overwrite karte raho, ya sabse badi row se `prev_permutation` ke saath peeche chalo.
- **Agar rule "kam se kam `d`" ki jagah "zyada se zyada `d`" ho to?** Walk wahi rehta hai; sirf test badalta hai. "Zyada se zyada `d`" ke saath sorted row tab achhi hoti hai jab koi bhi row achhi ho, kyunki sorting sabse bade gap ko jitna ho sake utna chhota bana deti hai.
- **Copies ke saath `next_permutation` kitni rows dekhta hai?** `n!` ko copy counts ke factorials ke product se divide karo. 3 prices wale 9 boxes, har ek ki 3 copies, ke liye ye 362880 / 216 = 1680 hai.

**Revision card:** sort karo, phir `do { test } while (next_permutation(...))`; walk har alag row ek baar dekhta hai, dictionary order me; pehli achhi row sabse chhoti hai; Java, C, Python aur JavaScript 4 steps haath se likhte hain (pivot, partner, swap, reverse); 9! · 8 ≈ 2.9 · 10^6 checks aaram se fit hote hain, 12! nahi.

**Prices sort karo, next permutation se har alag row ek baar dekho, har row ko early stop ke saath test karo, aur pehli achhi row rakho: 9! itna chhota hai ki sab try kar sakte ho.**
