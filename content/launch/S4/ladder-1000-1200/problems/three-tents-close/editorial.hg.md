## Samasya

**Non-decreasing kram me `n` km marks, `x[1] ≤ ... ≤ x[n]`, aur ek doori `d` di gayi hai. 3 alag sites chunne ke wo tareeke gino jinme sabse bada mark minus sabse chhota mark zyada se zyada `d` ho. 3 sites ka kram maayne nahi rakhta.**

```
Input:
5 3
1 2 3 4 7

Output:
4
```

4 tareeke hain km `{1, 2, 3}`, `{1, 2, 4}`, `{1, 3, 4}` aur `{2, 3, 4}` wali sites. Har ek me 2 bahari tents zyada se zyada 3 km door hain. km 7 wali site km 4 se 3 km door hai, par ek tareeke ko 3 sites chahiye, aur km 7 ke 3 km ke andar koi aur site nahi.

## Samasya samjho

Ye ladder problem hai, aur statement tents ki ek kahani hai. Tareeke ka koi ishaara nahi, to pehle har vaakya ko ek pakke fact me badalte hain.

Ek **tareeka** 3 alag sites ka set `{i, j, k}` hai. Hum unhe hamesha aise naam de sakte hain ki `i < j < k`. Kyunki sadak par marks kabhi ghatte nahi, 3 me sabse chhota mark `x[i]` hai aur sabse bada `x[k]`. To condition "sabse door wale 2 tents zyada se zyada `d` km door hain" bas ye hai

```
x[k] - x[i] <= d        (with i < j < k)
```

Beech wali site `j` condition me aati hi nahi. Wo `i` aur `k` ke beech ki koi bhi site ho sakti hai. Ise yaad rakho; ye trick ka pehla aadha hai.

Wo details jo output tay karti hain:

- **Sites ka mark same ho sakta hai.** Sample 3 me km 5 par 3 sites hain. Wo 3 alag sites hain, to `{5, 5, 5}` 1 tareeka hai, aur unke beech ki doori 0 hai.
- **"Zyada se zyada `d`" me theek `d` shaamil hai.** Sample 1 me `{1, 2, 4}` km 1 aur km 4 use karta hai, jo theek 3 door hain, aur wo ginta hai.
- **`d` 0 ho sakta hai.** Tab teeno 3 tents 1 hi mark par hone chahiye.
- **Kram maayne nahi rakhta.** `{1, 2, 3}` aur `{3, 1, 2}` 1 tareeka hain. Sirf `i < j < k` ginna ise apne aap sambhaal leta hai.
- **3 se kam sites ke saath jawab 0 hai.**

Hal ka dhaancha, hal jaanne se pehle:

```
read x, d -> look at every set of 3 sites i < j < k -> keep those with x[k] - x[i] <= d -> print the count
```

### Input ke baare me sawaal

- Kitni sites? **1 se 2 · 10^5 tak.**
- Kya marks sorted hain? **Haan, non-decreasing.** Statement kehta hai ki sites sadak ke kram me di gayi hain. Ye trick ka doosra aadha hai.
- Marks aur `d` kitne bade? **0 se 10^9 tak.** Ek farq `x[r] - x[l]` `int` me samaata hai, par hum sab kuch 64 bits me rakhte hain; isme kuch kharch nahi.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **`C(2 · 10^5, 3) = 2 · 10^5 · (2 · 10^5 - 1) · (2 · 10^5 - 2) / 6` tak, lagbhag `1.33 · 10^15`,** jab har site har doosri site ke `d` ke andar ho. Iske liye `long long` / `long` chahiye.
- Kya kai output sahi ho sakte hain? **Nahi.** Ye ek ginti hai.

> **Note:** Jab condition kisi group ke "sabse door wale 2" ke baare me ho, aur input sorted ho, to group ko sorted kram me likho. Tab "sabse door wale 2" ban jaate hain "pehla aur aakhri", aur beech ka har element azaad hai. Kai counting problems isi pal aasaan ho jaati hain.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `d = 3`, marks `1 2 3 4 7` → `4`.

**Kyun ye example?** Isme theek `d` door ka ek pair hai (km 1 aur km 4), to ye strict `<` comparison pakadta hai. Isme ek site (km 7) bhi hai jo 1 doosri site ke paas hai par 3 ke tareeke me kabhi nahi aa sakti.

**Example 2:** `d = 2`, marks `1 10 20 30` → `0`.

**Kyun ye example?** Koi 2 sites paas hain hi nahi. Jawab 0 hai, aur paas wala block khaali hone par loop ko negative ya kachra ginti nahi deni chahiye.

**Example 3:** `d = 0`, marks `5 5 5 9 9 12` → `1`.

**Kyun ye example?** Barabar marks alag sites hain, aur `d = 0` allowed hai. km 5 ki 3 sites 1 tareeka deti hain; km 9 ki 2 koi nahi, kyunki tareeke ko 3 chahiye.

Example 1 par index 0 se shuru karte hain aur 3 sites ka har set likhte hain, unme se `C(5, 3) = 10`, km mark se:

```
{1,2,3} span 2 yes    {1,2,4} span 3 yes    {1,2,7} span 6 no
{1,3,4} span 3 yes    {1,3,7} span 6 no     {1,4,7} span 6 no
{2,3,4} span 2 yes    {2,3,7} span 5 no     {2,4,7} span 5 no
{3,4,7} span 4 no
```

4 sets ka span zyada se zyada 3 hai. Jawab 4 hai.

Ab "yes" wale sets ko unki **sabse badi** site se group karte hain, wo tent jo sadak par sabse aage hai:

- Sabse badi km 3 par: `{1, 2, 3}`. Baaki 2 tents km 3 se pehle ki un sites se aate hain jo 3 km ke andar hain: km 1 aur km 2. Un 2 me se 2 chuno: 1 tareeka.
- Sabse badi km 4 par: `{1, 2, 4}`, `{1, 3, 4}`, `{2, 3, 4}`. km 4 se pehle ki paas wali sites km 1, 2 aur 3 hain. Un 3 me se 2 chuno: 3 tareeke.
- Sabse badi km 7 par: koi nahi. Usse pehle ki ikalauti paas wali site km 4 hai. 1 me se 2 chuno: 0 tareeke.
- Sabse badi km 1 ya km 2 par: unse pehle 2 se kam sites hain. 0 tareeke.

Total `1 + 3 + 0 = 4`. Yahi idea hai. Agar hum **sabse badi site `r` fix karein**, to `r` se pehle ki har site `j` jisme `x[r] - x[j] ≤ d`, baaki 2 tents ke liye valid choice hai, aur unme se koi bhi 2 saath kaam karti hain, kyunki unke marks `x[j_min]` aur `x[r]` ke beech hain, `d` ke andar. To agar `r` ke peeche `m` sites paas hain, to site `r` `C(m, 2) = m · (m - 1) / 2` tareeke deti hai. Har tareeke ki theek 1 sabse badi site hai (sabse bade index wali), to koi tareeka do baar nahi gina jaata.

`r` ke peeche kaunsi sites paas hain? Kyunki marks sorted hain, wo ek **block** banaati hain: kisi `l` se `r - 1` tak ki saari sites, jahan `l` pehli site hai jisme `x[r] - x[l] ≤ d`. Aur jab `r` right khiskta hai, `x[r]` sirf badh sakta hai, to `l` bhi sirf right khisak sakta hai. Ye rahe clues aur wo tools jinki taraf wo ishaara karte hain:

- "**sadak ke kram me di gayi**, `x[1] ≤ ... ≤ x[n]`" plus "**zyada se zyada `d` door**" → sorted array par khiskta block: **ek hi direction me two pointers**, chapter "Two pointers: O(n) with two fingers" se.
- "**3 chunne ke tareeke gino**, kram maayne nahi rakhta" → 1 khaas element fix karo (sabse bada) aur baaki ke choices `C(m, 2)` se gino.

Observations:

- **Sorted kram set ke span ko `x[last] - x[first]` bana deta hai.**
- **Sabse badi site fix karna saare tareekon ko bina overlap ke groups me baant deta hai.**
- **Fixed sabse badi site `r` ke liye, baaki 2 ke candidates ek block `l..r - 1` banaate hain.**
- **Jaise `r` right khiskta hai, `l` kabhi left nahi jaata**, to poora sweep O(n) hai.
- **Ek hi `r` ke liye `C(m, 2)` lagbhag `2 · 10^10` ho sakta hai**, `2^31 - 1` se bahut upar.

### Brute force

Sabse seedha tareeka 3 ka har set aazmata hai.

```
ans = 0
for i = 1 to n:
    for k = i + 2 to n:
        if x[k] - x[i] > d: stop      // sorted: later k are even farther
        for j = i + 1 to k - 1:
            ans = ans + 1
print ans
```

Ye definition se sahi hai: ye har `i < j < k` ginta hai jisme `x[k] - x[i] ≤ d`. Andar wala `j` loop bas `k - i - 1` jodta hai, to pehla speed-up saaf hai:

```
ans = 0
for i = 1 to n:
    for k = i + 2 to n:
        if x[k] - x[i] > d: stop
        ans = ans + (k - i - 1)
print ans
```

Ye O(n^3) ki jagah O(n^2) hai, aur `stop` ise tab tez banata hai jab `d` chhota ho. Par sabse bure case ke baare me socho: har site har doosri ke `d` ke andar hai, jaise marks 0 se 999 par 2 · 10^5 sites `d = 999` ke saath. Tab `stop` kabhi nahi chalta, aur loops har pair `i < k` dekhte hain: lagbhag `n^2 / 2 = 2 · 10^10` pairs. Lagbhag 10^9 simple steps per second par ye kareeb 20 seconds hai; hamare tests par iska C++ version lagbhag 14 seconds chala, 1 second ki limit ke saamne. Yahi hamara TLE wrong solution hai. Triple loop hamara `brute.py` hai, sirf chhote tests par use hota hai.

> **Note:** Early `break` wala brute force random tests par tez dikh sakta hai aur phir bhi sabse bure case me O(n^2) ho sakta hai. Hamesha pucho: "Kaunsa input break ko chalne se rokta hai?" Yahan wo hai "sab kuch paas hai", aur tests me wo hona chahiye.

### Better

Block wala idea is stage ke ek tool se pehle hi O(n log n) hal deta hai. Har `r` ke liye, sorted array par binary search se `l` = pehla index jisme `x[l] ≥ x[r] - d` dhoondho (S4 ka closed template: `lo <= hi`, `mid = lo + (hi - lo) / 2`, answer variable), phir `C(r - l, 2)` jodo. Ye lagbhag `2 · 10^5 · 18 = 3.6 · 10^6` steps hain, aaram se kaafi tez. Par hum aur bhi simple kar sakte hain: kyunki `l` sirf right khiskta hai, hume use kabhi search karne ki zaroorat nahi; hum use bas aage dhakel sakte hain.

### Optimal

1 left pointer `l` rakho, 0 se shuru, aur right pointer `r` ko har site par chalao (0-based):

1. **Jab tak `x[r] - x[l] > d`**, site `l` `r` se bahut peeche hai, aur wo har baad wali site se bhi bahut peeche rahegi (unke marks aur bade hain). To `l++`.
2. Ab sites `l..r - 1` theek `r` ke peeche ki paas wali sites hain. Maan lo `m = r - l`.
3. 64-bit jawab me `m · (m - 1) / 2` jodo.

While loop hamesha rukta hai: jab `l = r`, `x[r] - x[l] = 0 ≤ d`. To `l` kabhi `r` ko paar nahi karta, aur `m` kabhi negative nahi hota.

Example 1 ko 0-based indices me chalte hain, marks `1 2 3 4 7`, `d = 3`:

- `r = 0` (km 1): `l = 0`, `m = 0`, 0 jodo. `ans = 0`.
- `r = 1` (km 2): `2 - 1 = 1 ≤ 3`, `l = 0`, `m = 1`, 0 jodo. `ans = 0`.
- `r = 2` (km 3): `3 - 1 = 2 ≤ 3`, `m = 2`, 1 jodo. `ans = 1`.
- `r = 3` (km 4): `4 - 1 = 3 ≤ 3`, theek `d`, to `l` wahin rehta hai. `m = 3`, 3 jodo. `ans = 4`.
- `r = 4` (km 7): `7 - 1 = 6 > 3`, `l = 1`; `7 - 2 = 5 > 3`, `l = 2`; `7 - 3 = 4 > 3`, `l = 3`; `7 - 4 = 3 ≤ 3`, ruko. `m = 1`, 0 jodo. `ans = 4`.

Hum 4 print karte hain. Jod 1, 3, 0 theek wahi 3 groups hain jo humne haath se dhoondhe.

Example 3, marks `5 5 5 9 9 12`, `d = 0`:

- `r = 0, 1, 2` (km 5): `l` 0 par rehta hai. `m = 0, 1, 2`, jod `0, 0, 1`. `ans = 1`.
- `r = 3` (km 9): `9 - 5 > 0` teen baar, `l = 3`. `m = 0`.
- `r = 4` (km 9): `l = 3`, `m = 1`, 0 jodo.
- `r = 5` (km 12): `l` 5 tak khiskta hai. `m = 0`.

Hum 1 print karte hain. Barabar marks ko koi special case nahi chahiye: 0 ka farq har `d ≥ 0` ke liye zyada se zyada `d` hai.

Example 2, marks `1 10 20 30`, `d = 2`: har `r` ke liye `l` poora `r` tak khiskta hai, to har baar `m = 0` aur jawab 0 hai. Formula `m · (m - 1) / 2` `m = 0` aur `m = 1` dono ke liye 0 deta hai, to chhote blocks ko bhi koi special code nahi chahiye.

Yahan ek aur self-check hai jise kisi example ki zaroorat nahi. Maan lo har site har doosri ke `d` ke andar hai. Tab `l` kabhi nahi khiskta, har step par `m = r`, aur program `C(0, 2) + C(1, 2) + C(2, 2) + ... + C(n - 1, 2)` jodta hai. Jawab `C(n, 3)` hona chahiye, kyunki 3 sites ka har set valid hai. Aur sach me `C(0, 2) + C(1, 2) + ... + C(n - 1, 2) = C(n, 3)`: 3 sites chunne ke liye, sabse badi chuno, index `r` par, aur phir usse pehle ki `r` sites me se 2. Ye wahi "sabse bada fix karo" wala argument hai, ek identity ki tarah padha gaya (ise hockey-stick identity kehte hain). `n = 5` ke liye ye kehta hai `0 + 0 + 1 + 3 + 6 = 10 = C(5, 3)`. `n = 2 · 10^5` ke liye ye sabse bada possible jawab deta hai, `C(2 · 10^5, 3) = 1333313333400000`, jo hamare sabse bade tests print karte hain. Jab counting formula extreme case me kisi jaane-maane total se mel khaata hai, to tum uske dhaanche par kahin zyada bharosa kar sakte ho.

**Ye sahi kyun hai?** Koi bhi valid tareeka `i < j < k` lo. `r = k` naam do, uska sabse bada index. Step `r` par pointer `l` wo pehla index hai jisme `x[r] - x[l] ≤ d`: `l` se pehle ka har index sirf isliye chhoda gaya ki wo kisi pehle wale `r'` se bahut door tha, aur `x[r] ≥ x[r']`, to wo `r` se bhi bahut door hai; aur while loop pehle paas wale index par rukta hai. Kyunki `x[r] - x[i] ≤ d`, hamare paas `i ≥ l` hai, aur zaahir hai `j < r`. To `{i, j}` step `r` par gine gaye `C(r - l, 2)` pairs me se 1 hai. Ulta, `l..r - 1` ke andar ka har pair `{i, j}` `k = r` ke saath ek valid tareeka deta hai, kyunki `x[i] ≥ x[l]` se `x[r] - x[i] ≤ x[r] - x[l] ≤ d` banta hai. Aur har tareeka sirf apne sabse bade index par gina jaata hai. To jod theek tareekon ki ginti hai.

Ab lalchaane wale galat mod.

Pehla hai `m` me off-by-one. "`l` se `r` tak" wali window me `r - l + 1` sites hain, aur `m = r - l + 1` likhna natural hai. Example 1 par blocks tab `{1}`, `{1, 2}`, `{1, 2, 3}`, `{1, 2, 3, 4}` aur `{4, 7}` ban jaate hain, aur program `C(1, 2) + C(2, 2) + C(3, 2) + C(4, 2) + C(2, 2) = 0 + 1 + 3 + 6 + 1 = 11` jodta hai. **Par ye galat jawab deta hai!** Asli jawab 4 hai. Galti ye hai ki site `r` pehle se 3 tents me se 1 hai; baaki 2 usse **pehle** ki sites se aane chahiye. `m = r - l + 1` ke saath, `r = 4` par block `{4, 7}` km 4 aur km 7 ke pair ko km 7 ke partners ki tarah "dhoondhta" hai, yaani km 7 do baar gina gaya. Seekh: jab tum 1 element fix karke uske partners gino, to fixed element apna khud ka partner nahi hona chahiye. Partners block `l..r - 1` hain, to `m = r - l`.

Doosra galat mod while loop ka comparison hai. "Zyada se zyada `d`" ka matlab theek `d` ki doori theek hai, to hum `l` ko sirf tab khiskate hain jab `x[r] - x[l] > d`. Agar tum `>= d` likho, to Example 1 trace karte hain. `r = 2` (km 3) par `3 - 1 = 2` `≥ 3` nahi hai, to block `{1, 2}` rehta hai aur 1 judta hai. `r = 3` (km 4) par `4 - 1 = 3 ≥ 3`, to km 1 bahar phenka jaata hai jabki wo theek 3 km door hai; block `{2, 3}` hai aur 3 ki jagah sirf 1 judta hai. `r = 4` (km 7) par loop `l` ko km 4 se bhi aage le jaata hai (`7 - 4 = 3 ≥ 3`), to block khaali hai. Total 2 hai, 4 nahi. `d = 0` wale sample 3 par haalat aur buri hai: `0 ≥ 0` sach hai, to `l` hamesha `r` tak daudta hai, aur program 1 ki jagah 0 print karta hai. Seekh: operator specification ka hissa hai. "Zyada se zyada" ka matlab valid case `<=` hai, to "bahut door" wala test `>` hai.

Teesra jaal product me overflow hai. Jawab `long long` hai, to tum safe mehsoos kar sakte ho. Par `ans += m * (m - 1) / 2` me, agar `m` `int` hai, to product `m * (m - 1)` 64-bit jawab me judne se **pehle** `int` me nikalta hai. `m = 10^5` par wo product lagbhag `10^10` hai, jo wrap ho jaata hai. Ye is stage ki 10 aam galtiyon ka "`(long) a * b` placement" item hai: cast multiplication se pehle hona chahiye. `m` ko `long long` / `long` declare karo, ya `(long long) m * (m - 1) / 2` likho. Dhyaan do ki `(long long)(m * (m - 1)) / 2` abhi bhi galat hai: cast bahut der se aata hai.

> **Note:** Overflow expression ke beech me chhupta hai, sirf us variable me nahi jo result rakhta hai. Counting formula ke har `*` ke liye pucho: "2 operands kis type ke hain, aur unka product kitna bada ho sakta hai?" Agar jawab lagbhag 2 · 10^9 se zyada hai, to kam se kam 1 operand pehle se 64-bit hona chahiye.

Aakhir me, ek design wala galat mod jo ek baar dekhne laayak hai: sabse chhoti **aur** sabse badi dono sites fix karna aur multiply karna. `x[k] - x[i] ≤ d` wale pair `(i, k)` ke `k - i - 1` beech wale hain, aur saare pairs par use jodna sahi hai, par wo phir se O(n^2) brute force hai. Sirf sabse badi site fix karna aur pairs ko `C(m, 2)` se ginna hi 1 loop hatata hai.

**C++: ek direction ke pointers, 64-bit ginti.**

```cpp
int l = 0;
long long ans = 0;
for (int r = 0; r < n; r++) {
    while (x[r] - x[l] > d) l++;
    long long m = r - l;
    ans += m * (m - 1) / 2;
}
cout << ans << "\n";
```

`m` `long long` declare hai, to `m * (m - 1)` 64-bit product hai. While loop ko `l < r` guard nahi chahiye: jab `l` `r` tak pahunchta hai, farq 0 hai aur loop ruk jaata hai.

**Java: yahi `long` ke saath.**

```java
int l = 0;
long ans = 0;
for (int r = 0; r < n; r++) {
    while (x[r] - x[l] > d) l++;
    long m = r - l;
    ans += m * (m - 1) / 2;
}
System.out.println(ans);
```

`r - l` `int` me nikalta hai (ye zyada se zyada 2 · 10^5 hai, safe) aur phir multiplication se pehle `long` me badalta hai. Marks ko `in.nextLong()` se `long[]` me padho.

## Code likho

Agar counting wala idea saaf hai, to code bahut chhota hai. Pehle sanity checks:

- Kya "bahut door" wala test `x[r] - x[l] > d` hai, taaki theek `d` allowed ho?
- Kya `m = r - l` hai, `r` se pehle ki sites, `r - l + 1` nahi?
- Kya multiplication se pehle `m` 64-bit hai, aur jawab 64-bit?
- Kya `l` sirf aage hi khiskta hai (loop ke andar koi reset nahi)?
- Kya code bina special cases ke `n = 1` aur `n = 2` ke liye 0 deta hai?

[[code-tabs]]

Saare 5 programs right pointer ke saath 1 pass karte hain, site bahut door hone par left pointer aage dhakelte hain, aur `C(r - l, 2)` jodte hain. C, C++ aur Java multiplication 64 bits me karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, aur sabse bada jawab lagbhag 1.33 · 10^15 hai, to saade numbers safe hain; har `m · (m - 1)` zyada se zyada lagbhag 4 · 10^10 hai, wo bhi exact. Java input `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers slow honge.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dekhte hain ki left pointer kaise peeche se aata hai.

[[visual:tents-dry-run]]

km 1, 2, 3 aur 4 ke liye left pointer pehli site par rehta hai, aur jod 0, 0, 1 aur 3 hain. km 7 ke liye wo 3 baar khiskta hai, peeche sirf km 4 chhodta hai, to kuch nahi judta. Total 4 hai.

**Time complexity:** O(n). Right pointer `n` steps leta hai, aur left pointer poore run me kul zyada se zyada `n` baar aage khiskta hai, to saare while loops milkar zyada se zyada `n` moves karte hain. `n = 2 · 10^5` par ye lagbhag 4 · 10^5 steps hain, saari sites paas hone par O(n^2) brute force ke 2 · 10^10 pair checks ke saamne.

**Space complexity:** marks ke liye O(n); pointers aur ginti O(1) hain.

Dilchasp observations:

- **Sort karna "max minus min" ko "last minus first" bana deta hai**, to set ke sirf 2 sire maayne rakhte hain.
- **Sabse bada element fix karna har set ko theek 1 maalik deta hai**, isi tarah hum bina double counting ke ginte hain.
- **Baaki ke candidates ek khiskta block banaate hain**, aur uska left sira sirf aage jaata hai: ek hi direction ke two pointers.
- **`C(m, 2)` beech ke elements par ek poore loop ki jagah le leta hai.**
- **Barabar values ko koi special case nahi chahiye**: condition farqon ke baare me hai, aur 0 ek theek farq hai.

Humne kaise test kiya:

- Triple-loop brute force ne har chhota test check kiya.
- Wo tests jinme saari 2 · 10^5 sites `d` ke andar hain (marks 0 se 999, `d = 999`) pair loop se lagbhag 2 · 10^10 steps karwaate hain (C++ me lagbhag 14 seconds, 1 second ki limit ke saamne), aur `m` ko 2 · 10^5 tak le jaate hain, to `int` product wrap hota hai.
- Theek `d / 2` ke step par marks wale tests me bahut saare pairs theek `d` door hain; wo while loop ka `>=` pakadte hain. Repeat marks wale `d = 0` tests bhi use pakadte hain.
- Sample 1 aur chhote edge cases `m = r - l + 1` pakadte hain.
- `n = 1`, `n = 2`, saari sites door, aur ek doosre se door 2 tight groups wale tests zero aur block cases check karte hain.

Aam galtiyan (tool S4 ke chapter "Two pointers: O(n) with two fingers" se hai):

- Site `r` ko uska khud ka partner ginna: `m = r - l + 1` (window me off-by-one).
- Jab tak `x[r] - x[l] >= d`, `l` khiskana, jo theek `d` ki doori ko reject karta hai.
- `long long` jawab ke saath `int m`: product jodne se pehle wrap ho jaata hai (`(long) a * b` placement, is stage ki 10 aam galtiyon ki list se).
- Har `r` ke liye `l` ko 0 par reset karna, jo sweep ko phir se O(n^2) bana deta hai.
- Barabar marks ko "same site" samajhna aur pehle duplicates hata dena.

Is chapter ke related problems: `equal-ends-donation-boxes` (2 pointers jo dono siron se ek doosre ki taraf chalte hain), `staircase-gift-sets` (ek window jo budget ke andar badhti aur sikudti hai) aur `calm-tomato-runs` (fixed length ki windows ginna).

Interview follow-ups:

- **Agar marks sorted na hon to?** Pehle sort karo. Jawab sirf marks ke multiset par nirbhar hai, to sort karne se kuch nahi badalta, aur kul O(n log n) ho jaata hai.
- **Agar 3 ki jagah `k` tents chunein to?** Wahi sweep har `r` ke liye `C(m, k - 1)` ke saath chalta hai. Bade `k` ke liye, agar jawab bahut bada ho sakta hai, to kisi prime ke modulo me factorials pehle se nikaal lo.
- **Agar ordered triples chahiye (kise kaunsi site milti hai)?** Jawab ko `3! = 6` se multiply karo.
- **Agar condition bahari 2 ki jagah "har 2 padosi tents zyada se zyada `d` door" ho to?** Tab beech wali site maayne rakhti hai, aur ginti badal jaati hai: har beech wale `j` ke liye dono taraf ki paas wali sites gino aur multiply karo.
- **Agar bahut saare sawaal hon, har ek ka apna `d`, to?** Har sawaal 1 O(n) sweep hai; ya, bahut saare sawaalon ke liye, unhe `d` se sort karo aur dekho ki har site ka block `d` badhne ke saath sirf badhta hai.

**Revision card:** sabse badi site `r` fix karo; jab tak `x[r] - x[l] > d`, `l` khiskao; 64-bit `m` ke saath `C(r - l, 2)` jodo; `l` kabhi peeche nahi jaata; O(n).

**Jab sorted array aur "sabse door wala pair" condition milte hain, to group ka aakhri element fix karo, ek doosre pointer ko uske peeche chalne do, aur group ke baaki hisse ko loop ki jagah formula se gino.**
