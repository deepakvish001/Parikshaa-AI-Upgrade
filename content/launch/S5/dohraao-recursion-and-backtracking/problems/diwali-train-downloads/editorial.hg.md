## Samasya

**`n ≤ 20` episodes unke sizes aur fun scores ke saath diye hain. Episodes ke wo sets gino jinka kul size zyada se zyada `W` aur kul fun kam se kam `F` hai.**

```text
Input    Output
3 5 3    2
6 2 3
9 1 3
```

Pehla episode 6 bytes ka hai, `W = 5` se zyada, to koi achha set use nahi rakhta. Baaki do episodes ke chaar sets me se sirf `{3rd}` (fun 3) aur `{2nd, 3rd}` (5 bytes, fun 4) fun 3 tak pahunchte hain.

## Samasya samjho

Turant code par mat koodo. Ye revision ki samasya hai, to pehle limits padho aur poochho ki wo kis tool ki taraf ishaara karti hain. `n ≤ 20` aur shabd "episodes ka koi bhi group" kehte hain **har subset**. `2^20` lagbhag das lakh hai, itna chhota ki sab dekhe ja sakein. To pehla tool hai **pick/skip**. Doosra tool bhi statement me hai: "jo set pehle se `W` se bada hai use chhoda ja sakta hai". Ye hai **pruning**.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "kya khaali set gina jaata hai?", "kya theek `W` chalega?" aur "ek total kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Har episode **liya ya chhoda** jaata hai. Set liye gaye episodes ki list hai.
- Set achha hai jab **kul size ≤ `W`** aur **kul fun ≥ `F`**. Dono limits **inclusive** hain.
- **Khaali set** ka size 0 aur fun 0 hai. Wo theek tab achha hai jab `F = 0`.
- Sizes **positive** hain, to episode jodne se set hamesha bada hota hai.
- Ek size **`10^9`** tak hai, aur aise 20 tak hain, to ek total **`2 · 10^10`** tak pahunch sakta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countSets(int i, long long size, long long fun) {
    // too big already? nothing below can fit
    // all episodes decided? is this set good?
    // pick episode i, count; skip episode i, count; add
}
```

Har line abhi nahi pata. Par ek call ka matlab pata hai: "episodes `0` se `i − 1` tak ka faisla ho chuka, in totals ke saath. Baaki ka faisla kitne tareekon se karun ki poora set achha ho?"

### Input ke baare me sawaal

- Kya `F` 0 ho sakta hai? **Haan.** Tab har set jo fit ho achha hai, khaali bhi.
- Kya `W` har episode se chhota ho sakta hai? **Haan.** Tab sirf khaali set fit hota hai.
- Kya fun score 0 ho sakta hai? **Haan.** Aisa episode sirf size jodta hai, aur kuch nahi.
- `n` kitna bada hai? **Zyada se zyada 20.**
- Kul size kitna bada ho sakta hai? **`2 · 10^10` tak.** Iske liye **64 bits** chahiye.

### Output ke baare me sawaal

- Jawab kitna bada hai? **Zyada se zyada `2^20 = 1048576`**, saare sets ki ginti. Ginti ke liye `int` kaafi hai.
- Kya sets print karne hain? **Nahi**, sirf kitne hain.

> **Note:** Ginti chhoti hai, par jod nahi. `10^9` bytes ke chaar episodes hi `4 · 10^9` bana dete hain, `2147483647` ke paar. 32 bits me ye ghoom kar negative number ban jaata hai, jo prune ko "kaafi chhota" lagta hai. Hamesha poochho ki tumhare code ki har value kitni badi hoti hai.

Kya koi chaalaak idea sets ko ek-ek karke dekhne se bacha sakta hai? Episodes ko size ya fun se sort karke kram se lena **ek** set deta hai, par hume saare achhe sets **ginne** hain, aur wo kisi kram me nahi chalte. `n ≤ 20` ke saath subsets ki ginti ke liye unhe dekhna hi imaandaar plan hai. Hamara kaam sirf unhe sasta dekhna aur bekaar wale jaldi chhodna hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
W = 5, F = 3, episodes (6, 9) (2, 1) (3, 3)   ->  2
```

**Kyun ye example?** Ye pehla sample hai, aur isme ek episode hai jo kabhi fit nahi hota. Pehle episode wala har set bahut bada hai, to pehle hi faisle par aadhe sets mar jaate hain.

```text
W = 4, F = 0, episodes (2, 5) (2, 5)   ->  4
```

**Kyun ye example?** `F = 0` ke saath har fit hone wala set achha hai. Dono episodes milkar theek `4 = W` hain. Sizes `0`, `2`, `2` aur `4` sab fit hote hain, to jawab saare 4 sets hain, khaali aur poora set bhi. Ye dono "inclusive" niyam ek saath jaanchta hai.

```text
W = 10, F = 6, episodes (1, 6) (1, 0) (1, 0)   ->  4
```

**Kyun ye example?** Pehle episode me akele hi kaafi fun hai. Par sets `{1st, 2nd}`, `{1st, 3rd}` aur `{1st, 2nd, 3rd}` bhi achhe hain: ye **alag sets** hain. To "fun kaafi ho gaya, ruk jao" galat hoga. Code ko baaki episodes ka faisla karte rehna chahiye.

Kuch observations:

- Har set `n` faislon ka ek raasta hai: har episode ke liye kram se lo ya chhodo. To sets `n` gehre **binary tree ki leaves** hain.
- Raaste par sizes sirf badhte hain. Jab kisi node par `size > W`, to **uske neeche ki har leaf** bahut badi hai.
- Raaste par fun abhi bhi badh sakta hai, to "fun bahut kam hai" jaldi rukne ki wajah **nahi** hai, aur "fun kaafi hai" bhi rukne ki wajah nahi.

### Brute force

Sabse seedha idea: saare `2^n` sets par jao, har ek ko jodo, aur dono limits jaancho. Bitmask ye bina recursion ke karta hai: mask ka bit `i` batata hai ki episode `i` set me hai ya nahi.

```python
count = 0
for mask in range(1 << n):
    size = sum(s[i] for i in range(n) if mask >> i & 1)
    fun = sum(f[i] for i in range(n) if mask >> i & 1)
    if size <= cap and fun >= need:
        count += 1
```

Ye sahi hai. Ye `2^n · n` steps karta hai, `n = 20` ke liye lagbhag `2 · 10^7`. C++ me theek hai, par Python me dheema, aur ye hamesha poora kaam karta hai: jab pehla episode akela hi bahut bada ho, tab bhi ye use rakhne wale lagbhag paanch lakh sets jodta hai.

### Optimal

Chalo **pick/skip** ko **leap of faith** ke saath use karte hain. `countSets(i, size, fun)` un sets me se achhe sets ki ginti lautata hai jo episodes `0` se `i − 1` ke liye ho chuke faislon se mel khaate hain. `i + 1` ke liye us par bharosa karo:

- **Prune:** agar `size > W`, to **0** lautao. Is node ke neeche koi set fit nahi ho sakta.
- **Base case:** agar `i == n`, saare episodes ka faisla ho gaya. **1** lautao agar `fun ≥ F`, warna **0**.
- **Pick:** `countSets(i + 1, size + s[i], fun + f[i])`.
- **Skip:** `countSets(i + 1, size, fun)`.
- **Combine:** **pick + skip** lautao.

```python
def count_sets(i, size, fun):
    if size > cap:
        return 0
    if i == n:
        return 1 if fun >= need else 0
    pick = count_sets(i + 1, size + s[i], fun + f[i])
    skip = count_sets(i + 1, size, fun)
    return pick + skip
```

Jod sahi kyun hai? Is node ke neeche ka har set ya to episode `i` rakhta hai ya nahi rakhta. Ye do group overlap nahi karte aur milkar sab kuch hain. Pick call pehla group ginti hai aur skip call doosra, dono bharose se. To jod har achhe set ko theek ek baar ginta hai.

Prune surakshit kyun hai? Ye 0 sirf tab lautata hai jab `size > W`. Neeche ke har set me `size` plus aur positive sizes hain, to wo bhi `W` se bada hai. Hum sirf wo sets phenkte hain jo kabhi gine nahi ja sakte the.

Dono checks ka kram dekho. Prune base case se **pehle** aata hai. Agar aakhri episode set ko bahut bada bana de, to `i == n` wali call ko bhi 0 kehna chahiye. Base case pehle ho to leaf sirf fun jaanchegi aur aisa set gin legi jo fit nahi hota.

Ab pehle sample ka recursion tree banate hain. `W = 5`, `F = 3`, sizes `6 2 3`, fun `9 1 3`. Har node `(i, size, fun)` dikhata hai:

```text
(0, 0, 0)
  pick 1st: (1, 6, 9)        6 > 5: cut, returns 0
  skip 1st: (1, 0, 0)
    pick 2nd: (2, 2, 1)
      pick 3rd: (3, 5, 4)    leaf: fun 4 >= 3, returns 1
      skip 3rd: (3, 2, 1)    leaf: fun 1 <  3, returns 0
    (2, 2, 1) returns 1 + 0 = 1
    skip 2nd: (2, 0, 0)
      pick 3rd: (3, 3, 3)    leaf: fun 3 >= 3, returns 1
      skip 3rd: (3, 0, 0)    leaf: fun 0 <  3, returns 0
    (2, 0, 0) returns 1 + 0 = 1
  (1, 0, 0) returns 1 + 1 = 2
(0, 0, 0) returns 0 + 2 = 2
```

Poore tree me 15 nodes hote. `(1, 6, 9)` par cut uska poora subtree, 6 aur nodes, hata deta hai, to hum 9 calls karte hain. Ye raha stack, neeche wale frame se upar wale tak, jab search pehli achhi leaf tak neeche jaati hai:

```text
step 1  [cs(0,0,0)]                                     pick 1st
step 2  [cs(0,0,0), cs(1,6,9)]                          6 > 5: returns 0
step 3  [cs(0,0,0)]                                     skip 1st
step 4  [cs(0,0,0), cs(1,0,0)]                          pick 2nd
step 5  [cs(0,0,0), cs(1,0,0), cs(2,2,1)]               pick 3rd
step 6  [cs(0,0,0), cs(1,0,0), cs(2,2,1), cs(3,5,4)]    leaf: returns 1
```

Stack kabhi `n + 1` frames se gehra nahi hota: har faisle ka ek, plus leaf.

> **Note:** time = calls × har call ka kaam. Prune ke bina hamesha `2^(n + 1) − 1` calls hoti hain. Iske saath, branch tabhi mar jaati hai jab wo bahut badi ho, aur faayda sabse zyada tab hai jab `W` chhota ho ya koi episode bahut bada. Prune jawab kabhi nahi badalta, sirf kaam.

Prune asal me kitna bachata hai? Chalo `n = 20` ke saath teen tarah ke input ke liye calls ginte hain:

```text
input                                   calls without prune   calls with prune
W is bigger than all sizes together     2097151               2097151
the 1st episode alone is bigger than W  2097151               1048577
every episode alone is bigger than W    2097151               41
```

Pehli row me kuch bhi kabhi bahut bada nahi hota, to prune kabhi nahi chalta, aur hum poora tree dekhte hain. Ye worst case hai, aur ye bhi sirf lagbhag bees lakh calls hain, har language ke liye theek. Doosri row me root ki pick branch turant marti hai, to aadha tree gaya. Aakhri row me har pick turant marti hai: search skip raaste par neeche chalti hai, aur uske 20 nodes me se har ek ek cut call karta hai, to `1 + 20 · 2 = 41` calls. Isiliye cut likhna faayde ka hai tab bhi jab limits kehti hain ki poora tree chal jaayega: asli inputs shaayad hi worst case hote hain, aur yahi aadat un samasyaon me bachati hai jahan poora tree bahut bada hai.

Chalo doosre sample ka bhi man me hand run karte hain. `W = 3 · 10^9`, aur chaar episodes `10^9` bytes ke hain. Chaaron lene par `4 · 10^9` banta hai, to wo branch chauthe pick par kat jaati hai. 32 bits me `4 · 10^9` ghoom kar `−294967296` ban jaata. Ye `W` se kam hai, to prune branch ko zinda rehne deta, aur bahut bade sets gin liye jaate. 64-bit totals ke saath jawab 22 hai.

Ab galat mod. Chaar hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat mod 1: size 32 bits me.** Sizes `int` me aa jaate hain, aur bahut se tests me `W` bhi, to `int size` theek lagta hai. Par kai episodes ka total nahi aata. Ghooma hua total negative ho jaata hai aur `size > W` se nikal jaata hai. **Seekh: jod ka type sabse bade jod se tay hota hai, sabse bade item se nahi.**

**Galat mod 2: limit par hi kaatna.** Koi `size >= W` likhta hai kyunki "pack bhar gaya". Par bhara hua chalta hai: statement kehta hai **zyada se zyada** `W`. Jo set pack ko theek bharta hai wo kho jaata hai. Hamara doosra example ise pakadta hai: `{1st, 2nd}` theek 4 ka hai. **Seekh: limit ko statement se shabd-dar-shabd utaaro: "zyada se zyada" matlab `<=`, to cut `>` hai.**

**Galat mod 3: fun kaafi hote hi rukna.** Ye prune jaisa lagta hai: "fun pehle se `≥ F` hai, to ye set achha hai, 1 lautao". Par call se ek set ke baare me nahi poochha gaya. Usse is set ko **poora karne ke saare tareekon** ke baare me poochha gaya hai, aur fit hone wale aur episodes jodne se aur achhe sets bante hain. Hamara teesra example dikhata hai: jawab 4 hai, aur ye code 1 kehta hai. **Seekh: prune sirf wahi branches phenk sakta hai jinme ginne ko kuch nahi. Jaldi return karne se pehle poochho "is node ke neeche kitne sets hain?"**

**Galat mod 4: strict fun.** `fun >= F` ki jagah `fun > F`. Ye har wo set chhod deta hai jiska fun theek kaafi hai, aur `F = 0` par khaali set chhod deta hai. Pehla sample hi ise pakad leta hai: `{3rd}` ka fun theek 3 hai. **Seekh: "kam se kam" matlab `>=`. Aisa case jaancho jahan koi set limit ko theek chhoota ho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `size` aur `fun` **64-bit** hain? Haan, `long long` / `long`.
- Kya prune **`size > W`** hai, `>=` nahi? Haan.
- Kya prune base case se **pehle** aata hai? Haan.
- Kya leaf **`fun >= F`** jaanchti hai? Haan.
- Kya code fun kaafi hone par bhi **chalta rehta** hai? Haan, sirf size prune karta hai.
- Kya depth surakshit hai? Zyada se zyada 21 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Pehle pick par cut dekho, phir doosri branch ki chaar leaves, aur wapas aate waqt ginti kaise judti hai.

[[visual:diwali-downloads-dry-run]]

### Time complexity kya hai?

Har call `O(1)` kaam karti hai aur zyada se zyada do calls karti hai. Tree me zyada se zyada `2^(n + 1) − 1` nodes hain, to Time complexity `O(2^n)` hai: `n = 20` ke liye zyada se zyada lagbhag `2 · 10^6` calls. Prune ise asal me chhota karta hai, kabhi bada nahi. Bitmask brute force `O(2^n · n)` hai.

### Space complexity kya hai?

Stack me zyada se zyada `n + 1` frames hote hain, to `O(n)`. Hum sets khud kabhi nahi rakhte, sirf do chalte totals.

### Dilchasp observations

- Prune size ko pick ke **baad**, child me jaanchta hai. Tum ise call se **pehle** bhi jaanch sakte ho: "pick tabhi karo jab `size + s[i] ≤ W`". Dono sahi hain. Child wala check likhne me chhota hai, aur parent wala har cut par ek call bachata hai.
- Episodes ko bade se chhote sort karne par cuts tree me upar hote hain, jahan wo zyada hataate hain. Jawab nahi badalta, kyunki set ko kram ki parwaah nahi.
- Ek doosra surakshit prune bhi hai: agar baaki **saare** episodes lekar bhi `F` tak nahi pahunch sakte, to 0 lautao. Iske liye episodes `i` se `n − 1` ke fun ka jod chahiye, ek baar nikaala hua. Ye surakshit hai kyunki fun sirf badhta hai, to jo branch sab kuch lekar bhi `F` tak nahi pahunchti usme ginne ko kuch nahi.
- Size ki limit ke bina (`W` bahut bada), jawab bas fun `≥ F` wale sets ki ginti hai, aur `F = 0` ke saath `2^n`. Hamare output edge test me theek yahi hai: 1048576.

### Khud kaise test karein

Upar wala bitmask brute force likho aur random chhote cases par milao: `n` 12 tak, chhote sizes aur fun, aur `W`, `F` totals ka ek hissa. Phir aise cases jodo jahan `W` kisi set ka **theek** size ho aur `F` kisi set ka **theek** fun, kyunki dono "inclusive" bugs baaki har jagah chhup jaate hain. 32-bit bug ke liye `10^9` ke paas ke sizes aur `2 · 10^9` se thoda upar `W` lo: chhote random tests kabhi `2^31` tak nahi pahunchte.

### Aam galtiyan

- `int` totals: jod `2^31` paar karke ghoom jaata hai.
- Cut ke roop me `size >= W`, ya leaf par `fun > F`.
- Fun kaafi hote hi 1 lautana.
- Prune se pehle base case, to bahut bada poora set gin liya jaata hai.
- `F = 0` par khaali set bhoolna.

### Hamare tests kaun se edge cases jaanchte hain

Ek episode jo fit hota hai aur ek jo nahi; `F = 0`, jahan khaali set gina jaata hai; `F` saare fun ke jod se bada, jawab 0; `W` har episode se chhota; sets jo pack ko theek bharte hain; sets jinka fun theek `F` hai; fun 0 wale episodes; `10^9` ke paas ke sizes jahan 32-bit totals ghoomte hain; aur 20 episodes jahan `2^20` me se har set achha hai.

### Interview follow-ups

- "Achhe sets print karo, sirf ginti nahi." Liye gaye episodes ki list rakho: pick call se pehle push, uske baad pop, aur achhi leaf par print.
- "`W` me fit hone wala sabse zyada fun dhoondho." Wahi tree, par ginti ki jagah sabse achha fun lautao. Ye lesson ka "best under budget" idea hai.
- "Agar size 0 ya negative ho sakta to?" Tab sizes sirf nahi badhte, aur cut `size > W` **surakshit nahi** hai: baad ka negative size total ko wapas `W` ke neeche la sakta hai. Tumhe prune hatana padega, ya baaki ke sabse chhote sambhav total se prune karna hoga. Prune dobara use karne se pehle hamesha uske surakshit hone ki wajah jaancho.
- "`n` 40 hai." `2^40` bahut zyada hain. Episodes ko 20 ke do aadhon me baanto, har aadhe ke sets ki list banao, aur sorting se jodo. Ye meet in the middle hai, chapter 2 se.

**Seekh: pick/skip se gino, do chhoti calls par bharosa karke aur unhe jod kar. Branch sirf tab kaato jab uske neeche kabhi kuch gina na ja sake, aur us niyam ko har limit ke theek shabdon se milao.**
