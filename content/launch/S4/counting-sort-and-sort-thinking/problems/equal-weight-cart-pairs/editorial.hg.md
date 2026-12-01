## Samasya

**`2n` parcels ke wazan diye hain. Batao ki kya unhe `n` pairs me aise baanta ja sakta hai ki har pair ka total same ho. `YES` aur wo total print karo, ya `NO`.**

```
Input:
5
4 11 7 9 2 13 6 8 5 10

Output:
YES 15
```

10 parcels aur 5 thele hain. Sort karne par wazan `2 4 5 6 7 8 9 10 11 13` hain. Sabse halke ko sabse bhaari ke saath rakho: `2 + 13 = 15`. Phir agle halke ko agle bhaari ke saath: `4 + 11 = 15`, `5 + 10 = 15`, `6 + 9 = 15`, `7 + 8 = 15`. Har thela 15 le jaata hai, to hum `YES 15` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle theek se pakka karte hain ki poocha kya ja raha hai, kyunki pairing waale problem me bahut saari aazaadi chhupi hoti hai.

Hamare paas **`2n` numbers** hain. Unhe **theek 2 ke `n` groups** me kaatna hai. Har number ek baar use hota hai. Aisa karne ke saare tareekon me se hum poochte hain: **kya koi aisa tareeka hai jisme saare `n` groups ka jod same ho?** Agar hai, to wo jod bhi print karte hain.

`2n` cheezon ko jodne ke kitne tareeke hain? 4 cheezon ke 3 pairings hain. 6 cheezon ke 15. 10 cheezon ke 945. Aam taur par ye `(2n - 1) · (2n - 3) · ... · 3 · 1` hai, jo `2^n` se bhi tez badhta hai. To `2 · 10^5` parcels ke liye "har pairing aazmao" sawaal hi nahi. Hame ek wajah chahiye ki sirf **ek** pairing check karne laayak kyun hai.

Ab wo details jo output tay karti hain:

- **Agar jawab hai to thele ka total fixed hai.** Saare `n` thele same `T` le jaate hain, to `n · T` saare wazan ka jod hai. Matlab `T = (sum of all weights) / n`. `T` chunne ka kabhi koi option nahi.
- **`n = 1` par jawab hamesha `YES` hai.** 2 parcels akele thele ko share karte hain, aur 1 thela apne aap se hamesha "santulit" hai.
- **Wazan dohra sakte hain.** Sample 3 me 2 ke do parcels, 4 ke do aur 6 ke do hain.
- **Output ya to ek line par `YES T` hai, ya akela shabd `NO`.**

Hal ka dhaancha, hal jaanne se pehle:

```
read n and 2n weights -> decide if a balanced pairing exists -> print "YES T" or "NO"
```

> **Note:** Jab problem kahe "kya cheezon ko aise jodo / group karo ki ...", to pehle poochho: **kya pairing majboor hai?** Bahut baar, cheezein sort hone ke baad sirf ek hi pairing kaam kar sakti hai, aur poora problem ek check ban jaata hai.

### Input ke baare me sawaal

- Kitne thele? **1 se 10^5 tak**, yaani `2 · 10^5` tak parcels.
- Kya wazan 0 ya negative ho sakta hai? **Nahi.** Har wazan 1 se `2 · 10^9` tak hai.
- Kya wazan sorted hain? **Nahi.** Kisi bhi order me aate hain.
- Kya wazan dohra sakte hain? **Haan.** Kitne bhi parcels ka wazan same ho sakta hai.

### Output ke baare me sawaal

- `T` kitna bada ho sakta hai? **`2 · 10^9 + 2 · 10^9 = 4 · 10^9` tak.** Ye `2^31 - 1 = 2147483647` se zyada hai, jo sabse bada `int` hai. To `T` aur har pair ke jod ko **64 bits** chahiye: C++ me `long long`, Java me `long`. Ek akela wazan phir bhi `int` me aa jaata hai, aur yahi is bug ko chhootna aasaan banata hai.
- Kya kai sahi output ho sakte hain? **Nahi.** Agar santulit pairing hai, to uska total jod bhaag `n` hai, to `T` unique hai.

Chhote sawaal, par har ek code badalta hai: 64-bit type, `n = 1` ka case, aur ye baat ki hame `T` dhoondhna hi nahi padta.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 5`, wazan `4 11 7 9 2 13 6 8 5 10` → `YES 15`.

**Kyun ye example?** Ye ek saaf YES hai jisme saare wazan alag hain. Input shuffled hai, to dikhta hai ki parcels kis order me aaye isse kuch pata nahi chalta. Sort karte hi pattern dikh jaata hai.

**Example 2:** `n = 2`, wazan `1 2 3 6` → `NO`.

**Kyun ye example?** Total 12 hai, aur 12 ko 2 se bhaag ho jaata hai, to "total barabar bant jaata hai" sach hai. Phir bhi jawab NO hai: parcel 1 ko `6 - 1 = 5` ka saathi chahiye, aur koi 5 nahi hai. Ye example "bas `sum % n == 0` check karo" wale idea ko khatam kar deta hai.

**Example 3:** `n = 3`, wazan `6 2 6 4 4 2` → `YES 8`.

**Kyun ye example?** Isme dohraav hai. Sort karne par `2 2 4 4 6 6`. **Padosiyon** ko jodne se `2 + 2 = 4`, `4 + 4 = 8`, `6 + 6 = 12` milta hai, jo santulit nahi. **Halke ko bhaari** se jodne par `2 + 6`, `2 + 6`, `4 + 4`, sab 8. To "paas wale wazan jodo" wali soch galat hai.

Chalo Example 1 ko index 0 se haath se chalaate hain. Pehle sort:

```
index:  0  1  2  3  4  5  6  7  8  9
w:      2  4  5  6  7  8  9 10 11 13
```

Total `2 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 13 = 75` hai, aur `75 / 5 = 15`. To agar jawab hai, to har thela 15 ka hai.

- Index 0 par 2 hai. Iske saathi ka wazan `15 - 2 = 13` hona chahiye. Wo index 9 hai, sabse bhaari.
- Index 1 par 4 hai. Iske saathi ka wazan 11 hona chahiye. Wo index 8 hai.
- Index 2 par 5 hai, saathi 10 index 7 par.
- Index 3 par 6 hai, saathi 9 index 6 par.
- Index 4 par 7 hai, saathi 8 index 5 par.

Har saathi mil gaya, aur har saathi aaine wali position `9 - i` par tha. Pattern hai **`w[i]` ke saath `w[2n - 1 - i]`**.

Observations:

- **`T` pehle se pata hai:** ye total bhaag `n` hai.
- **Sabse halke parcel ko sabse bhaari saathi chahiye.** Kyunki `T - x` tab sabse bada hai jab `x` sabse chhota ho, sabse halka parcel sabse bada wazan maangta hai.
- **Pehla pair hatane ke baad wahi tasveer dohraati hai** bache hue `2n - 2` parcels par.
- **Paas wale wazan galat saathi hain.** Halka bhaari ke saath jaata hai, taaki jod barabar rahein.

### Brute force

Seedha idea sirf pehla observation use karta hai. `T = sum / n` nikaalo (agar `sum` ko `n` se bhaag nahi hota, to `NO` print karo). Phir dohraao: bacha hua sabse halka parcel `x` lo, aur baaki parcels me `T - x` wazan wala dhoondho. Agar mil gaya, dono hatao aur aage badho. Agar nahi mila, `NO` print karo.

```
if sum % n != 0: print NO
T = sum / n
left = all weights
while left is not empty:
    x = the smallest in left, remove it
    if T - x is in left: remove it
    else: print NO and stop
print YES T
```

Ye sahi kyun hai? Parcel `x` ko kisi thele par jaana hi hai, aur us thele ka total `T` hona chahiye, to uska saathi **zaroor** `T - x` ka hoga. Agar us wazan ke do parcels bache hain, to farak nahi padta kaunsa lein, kyunki dono ek jaise hain. To search kabhi galat chunaav nahi karta.

Ye kitna dheema hai? Har round sabse chhota aur saathi dhoondhne ke liye list scan karta hai, aur list ke beech se hataane par baaki khisakte hain. Har round me lagbhag `2n` kadam aur `n` rounds, to lagbhag `2n^2` kadam. `n = 10^5` ke liye ye `2 · 10^10` kadam hain. 1 second ke liye bahut zyada. Par chhote tests par ye ek perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Yahan brute force "har pairing aazmao" nahi hai. Dheema version bhi ek samajh use karta hai: `x` ka saathi majboori me `T - x` hai. Accha brute force sabse simple **sahi** idea hai, sabse bewakoof nahi.

### Optimal

Brute force apna samay dhoondhne me lagata hai. Sorting dhoondhna hata deti hai, kyunki sorted order me hame pata hai saathi **kahan** baitha hai.

**Mukhya daava:** sorted list me, agar santulit pairing hai, to `w[0]` (sabse halka) `w[2n - 1]` (sabse bhaari) ke saath juda hai.

**Kyun?** Maan lo total `T` wali santulit pairing hai. Sabse bhaari parcel `w[2n - 1]` ko dekho. Uska saathi koi `y = T - w[2n - 1]` hai. Sabse halke parcel `w[0]` ko dekho. Uska saathi koi `x = T - w[0]` hai.

- Kyunki `w[0] ≤` har wazan, `x = T - w[0] ≥ T - (any weight)`. To `x` kisi ko bhi chahiye hone wale har saathi jitna bada hai. Aur `x` ek asli parcel ka wazan hai, to `x ≤ w[2n - 1]`.
- Ab maan lo `x < w[2n - 1]`, strictly. Tab `y = T - w[2n - 1] < T - x = w[0]`. Yaani sabse bhaari parcel ka saathi **sabse halke parcel se bhi halka** hai. Ye namumkin hai: koi parcel `w[0]` se halka nahi.
- To wazan ke hisaab se `x = w[2n - 1]`. Sabse halke parcel ke saathi ka wazan sabse bhaari parcel jitna hai, aur hum seedha sabse bhaari parcel hi le sakte hain.

Ye 2 parcels hatao. Bache `2n - 2` parcels ab bhi sorted hain, aur unhe ab bhi total `T` ke saath judna hai. Wahi tark kehta hai ki `w[1]` `w[2n - 2]` ke saath jaata hai. Aur aise hi. To **agar koi bhi santulit pairing hai, to `w[i]` ke saath `w[2n - 1 - i]` wali pairing santulit hai.** Hame sirf wahi ek pairing check karni hai.

Doosri disha aasaan hai: agar wo pairing santulit hai, to santulit pairing maujood hai, yahi wali. To check bilkul sahi hai.

Algorithm:

```
sort w
T = w[0] + w[2n - 1]
for i = 0 to n - 1:
    if w[i] + w[2n - 1 - i] != T: print NO and stop
print YES T
```

Hame `sum / n` nikaalne ki bhi zaroorat nahi. Pehla pair hi `T` bata deta hai, aur loop baaki ko usse milaata hai.

Chalo Example 3 chalaate hain. Sorted: `2 2 4 4 6 6`, to `2n - 1 = 5`.

- `i = 0`: `w[0] + w[5] = 2 + 6 = 8`. Isse `T = 8` tay hota hai.
- `i = 1`: `w[1] + w[4] = 2 + 6 = 8`. Barabar.
- `i = 2`: `w[2] + w[3] = 4 + 4 = 8`. Barabar.

`YES 8` print karo. Aur Example 2: sorted `1 2 3 6`. `i = 0`: `1 + 6 = 7`, to `T = 7`. `i = 1`: `2 + 3 = 5`, 7 nahi. `NO` print karo. Ye haath wale tark se milta hai: 1 ko 5 ka saathi nahi mila.

Ab lalchaane wale galat mod.

Pehla galat mod hai sort ke baad **padosiyon** ko jodna. Sorting sahi pehla kadam hai, aur kai problems me padosi hi maayne rakhte hain (sabse paas ka pair, sabse chhota gap). To `w[0]` ko `w[1]` se, `w[2]` ko `w[3]` se jodna natural lagta hai. Example 1 par padosiyon ke jod `6, 11, 15, 19, 24` hain: NO. **Par ye galat jawab deta hai!** Asli jawab YES 15 hai. Seekh: padosi **farak** ko chhota banate hain. **Jod** ko barabar karne ke liye halke parcel ko bhaari se santulit karna padta hai. Saathi chunne se pehle poochho ki kaunsi cheez barabar chahiye.

Doosra galat mod hai sort chhod kar input order me `w[0]` ko `w[2n - 1]` se jodna. Aaine wala idea sahi hai, par sirf sorted list par. `4 1 3 2` par ye `4 + 2 = 6` aur `1 + 3 = 4` nikaal kar NO kehta hai, jabki sort karne par `1 + 4 = 5` aur `2 + 3 = 5` milta hai.

Teesra galat mod hai sirf `sum % n == 0` check karna. Ye shart **zaroori** hai (humne `T = sum / n` saabit kiya), par **kaafi** nahi, jaise Example 2 dikhata hai. Zaroori shart ek accha tez filter hai, poora jawab kabhi nahi.

Chautha overflow hai. Har wazan `int` me aata hai, to `int w[]` theek lagta hai. Par `2000000000 + 2000000000 = 4000000000` nahi aata. Java me jod chupchaap `-294967296` par wrap ho jaata hai, aur program `YES -294967296` print karta hai. C++ me signed overflow undefined behaviour hai. Wazan `long long` / `long` me rakho, ya kam se kam 64 bits me jodo.

**C++: sort, phir aaine wale pairs check karo.**

```cpp
int m = 2 * n;
vector<long long> w(m);
for (auto& x : w) cin >> x;
sort(w.begin(), w.end());
long long target = w[0] + w[m - 1];
bool ok = true;
for (int i = 0; i < n; i++) {
    if (w[i] + w[m - 1 - i] != target) { ok = false; break; }
}
if (ok) cout << "YES " << target << "\n";
else cout << "NO\n";
```

Loop `i` ko 0 se `n - 1` tak chalata hai, aur `m - 1 - i` `m - 1` se neeche `n` tak chalta hai. 2 indices beech me milte hain, aur har parcel ek baar use hota hai.

**Java: wahi `long[]` aur `Arrays.sort` ke saath.**

```java
int m = 2 * n;
long[] w = new long[m];
for (int i = 0; i < m; i++) w[i] = in.nextLong();
Arrays.sort(w);
long target = w[0] + w[m - 1];
boolean ok = true;
for (int i = 0; i < n; i++) {
    if (w[i] + w[m - 1 - i] != target) { ok = false; break; }
}
System.out.println(ok ? "YES " + target : "NO");
```

Primitive `long[]` par `Arrays.sort` tez hai (dual-pivot quicksort). Comparator ke saath `Long[]` sort karna har value ko box karega aur kai guna dheema hoga.

## Code likho

Agar proof saaf hai, to code chhota hai. Pehle sanity checks:

- Kya pairing se pehle sort karte hain?
- Kya index `i` ka saathi index `2n - 1 - i` hai, `i + 1` nahi?
- Kya loop theek `n` baar chalta hai, 0 se `n - 1` tak?
- Kya wazan, jod aur `T` sab 64-bit hain?
- Kya output ek line par `YES T` hai, ya theek `NO`?
- `n = 1` par kya ye `YES` aur 2 parcels ka jod print karta hai?

[[code-tabs]]

Saare 5 programs sort karte hain, sabse halke aur sabse bhaari parcel se `T` lete hain, aur har aaine wale pair ko usse milaate hain. C++, Java aur C 64-bit integers use karte hain. JavaScript wazan ko `Float64Array` me rakhta hai, jo numbers ki tarah sort hota hai (saadhe array ka `sort()` unhe text ki tarah compare karta, to 10 9 se pehle aata), aur `4 · 10^9` tak ke jod JavaScript number me exact hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain har thele ko uske 2 parcels kaise milte hain.

[[visual:cart-pairs-dry-run]]

Sort ke baad pehla thela 2 aur 13 leta hai aur target 15 tay karta hai. Phir 4 + 11, 5 + 10, 6 + 9 aur 7 + 8 sab usse milte hain, aur program `YES 15` print karta hai.

**Time complexity:** sort ke liye O(n log n), plus check ke liye O(n). `2 · 10^5` parcels ke liye ye lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons hain, brute force ke lagbhag `2 · 10^10` kadmon ke muqable.

**Space complexity:** wazan ke liye O(n).

Kya sort se bach sakte hain? Haan, counts ke hash map se: `T = sum / n` nikaalo, phir har wazan `x` ke liye check karo ki `count[x] = count[T - x]` (aur jab `T` even ho to `count[T / 2]` even ho). Ye O(n) expected time hai. Accha follow-up hai, par sorted version chhota hai aur isme hashing ke jaal nahi.

Dilchasp observations:

- **Sorting dhoondhne ko ek position me badal deti hai.** Sorted order me sabse halke ka saathi "kahin" nahi, wo doosre sire par hai.
- **Proof ek exchange argument hai.** Agar sabse halka sabse bhaari se halke kisi ke saath juda hota, to sabse bhaari ko sabse halke se bhi halka saathi chahiye hota. Virodh.
- **Barabar jod ke liye halka bhaari ke saath; chhote farak ke liye padosi.** Do alag lakshya, ek hi sort ke baad do alag pairings.
- **Zaroori shart jawab nahi hai.** `sum % n == 0` filter karta hai, par Example 2 use paar karke bhi NO hai.

Humne kaise test kiya:

- Brute force, jo har saathi `T - x` dhoondhta hai, ne har chhota test check kiya.
- Shuffled YES tests us hal ko pakadte hain jo sort karna bhool jaata hai.
- Jin YES tests me padosiyon ke jod alag hain, wo padosi pairing pakadte hain.
- Jin tests me 1 parcel 1 se badhta hai aur doosra 1 se ghatta hai, wo `sum % n == 0` rakhte hain par pairing tod dete hain, jo sirf-total check ko pakadta hai.
- `2^31 - 1` se upar total wale tests 32-bit jod pakadte hain.
- `n = 10^5` wale tests speed check karte hain, aur bahut dohraaye wazan wale tests check karte hain ki duplicates se dikkat nahi.

Aam galtiyan:

- Sort ke baad padosiyon ko jodna.
- Bina sort kiye pehle ko aakhri se jodna.
- Sirf check karna ki total `n` se bhaag hota hai.
- Do wazan `int` me jodna.
- Loop ko `n` ki jagah `2n` tak chalana, jo har pair do baar check karta hai (nuksaan nahi) ya, galat index ke saath, range ke bahar padhta hai.

Is chapter ke related problems: `gaps-in-ticket-series` (sorting gaayab numbers ko padosiyon ke beech rakhti hai), `widest-gap-between-posts` (yahan padosi hi chahiye), aur `meeting-point-on-road` (sorting beech ka element dhoondhti hai).

Interview follow-ups:

- **Agar parcels ko teen-teen ke groups me same jod ke saath rakhna ho?** Majboor pairing wala proof toot jaata hai, aur problem aam taur par bahut mushkil ho jaata hai. Sort ka vaada karne se pehle constraints poochho.
- **Agar sirf sabse bhaari thele ko kam se kam karna ho?** Wahi pairing, halka bhaari ke saath, optimal hai: ye har jod ko jitna ho sake barabar rakhti hai. Ye classic "sabse bade pair sum ko kam karo" greedy hai.
- **Agar wazan ek ek karke aayein aur har even ginti ke baad jawab dena ho?** Count map aur chalta jod rakho; pair `(x, T - x)` counts me santulit hona chahiye.
- **Kya O(n) me kar sakte ho?** Haan, upar wale counting idea se, ya chhote wazan ho to counting sort se.

**Revision card:** sort; `T = w[0] + w[2n - 1]`; `i < n` ke liye `w[i] + w[2n - 1 - i] == T` check karo; YES T ya NO; 64-bit jod; O(n log n).

**Jab pairing se jod barabar karne hon, to sort karo aur sabse halke ko sabse bhaari se milne do: exchange argument saabit karta hai ki sirf yahi pairing check karne laayak hai.**
