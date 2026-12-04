## Samasya

**`2n` parcels ke wazan diye hain. Batao ki kya unhe `n` pairs me aise baanta ja sakta hai ki har pair ka total same ho. `YES` aur wo total print karo, ya `NO`.**

```
Input:
5
4 11 7 9 2 13 6 8 5 10

Output:
YES 15
```

10 parcels aur 5 handcarts (thele) hain. Sort karne par wazan `2 4 5 6 7 8 9 10 11 13` hain. Sabse halke ko sabse bhaari ke saath rakho: `2 + 13 = 15`. Phir agle halke ko agle bhaari ke saath: `4 + 11 = 15`, `5 + 10 = 15`, `6 + 9 = 15`, `7 + 8 = 15`. Har cart 15 le jaata hai, to hum `YES 15` print karte hain.

## Samasya samjho

Chalo seedha solution par nahi koodte. Pehle theek se pakka karte hain ki poocha kya ja raha hai, kyunki pairing waale problem me bahut saari azaadi chhupi hoti hai.

> **Note:** Interview me code likhne se pehle sawaal poochho. Input ki size, numbers ki limits, aur jab koi answer na ho to kya print karna hai, ye sab poochho. Shuru ki 2 minute ki baat, aakhir ke 20 minute ke rewrite se bacha leti hai.

Chalo statement ko uske hisson me todte hain.

Hamare paas **`2n` numbers** hain. Ye parcels ke wazan hain. Hame unhe **theek 2 ke `n` groups** me kaatna hai. Har number **theek ek baar** use hota hai. Aisa karne ke saare tareekon me se hum poochte hain: **kya koi aisa tareeka hai jisme saare `n` groups ka sum same ho?** Agar hai, to wo sum bhi print karte hain.

Ye function ka shape hai jo hame chahiye. Body abhi nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

```
function solve(n, w) -> "YES T" or "NO"
    w is a list of 2n weights
    T is the total of 1 cart
```

Method abhi nahi pata. Par kaam ka andaaza ab bhi laga sakte hain: hame saare `2n` numbers padhne honge, aur saare pairs ke baare me kuch kehna hoga.

`2n` cheezon ko jodne ke kitne tareeke hain? Chhote cases gin kar dekhte hain.

- 4 cheezon ke 3 pairings hain.
- 6 cheezon ke 15 pairings hain.
- 10 cheezon ke 945 pairings hain.
- 20 cheezon ke 654729075 pairings hain, lagbhag `6.5 · 10^8`.

Ginti `(2n - 1) · (2n - 3) · ... · 3 · 1` hai. Ye bahut tez phatti hai. To `2 · 10^5` parcels ke liye "har pairing aazmao" chal hi nahi sakta. Hame ek wajah chahiye ki sirf **ek** pairing check karne laayak kyun hai.

Ab wo details jo output tay karti hain.

- **Agar jawab hai to cart ka total fixed hai.** Saare `n` carts same total `T` le jaate hain. To `n · T` saare wazan ke sum ke barabar hai. Matlab `T = (sum of all weights) / n`. Hame `T` kabhi chunna nahi padta.
- **`n = 1` par jawab hamesha `YES` hai.** 2 parcels akele cart ko share karte hain. Ek cart apne aap se hamesha barabar hai.

### Input ke baare me sawaal

Chhote sawaal, chhote jawab. Har jawab code badalta hai.

- Kya list khaali ho sakti hai? **Nahi.** `n ≥ 1`, to kam se kam 2 parcels hain.
- Kitne carts? **1 se `10^5` tak.** To `2 · 10^5` tak parcels.
- Kya list sorted hai? **Nahi.** Wazan kisi bhi order me aate hain.
- Kya wazan 0 ya negative ho sakta hai? **Nahi.** Har wazan 1 se `2 · 10^9` tak hai.
- Kya wazan dohra sakte hain? **Haan.** Kitne bhi parcels ka wazan same ho sakta hai.
- Kya numbers overflow kar sakte hain? **Haan, sums kar sakte hain.** Ek wazan 32-bit `int` me aa jaata hai, kyunki `2 · 10^9 < 2147483647`. Par 2 wazan jodne par `4 · 10^9` tak ja sakte hain, aur wo nahi aata.

### Output ke baare me sawaal

- Output kaisa dikhta hai? **Ek line.** `YES T` ya `NO`.
- `T` kitna bada ho sakta hai? **`4 · 10^9` tak.** To `T` ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Kya kai sahi output ho sakte hain? **Nahi.** Agar santulit pairing hai, to uska total sum bhaag `n` hai. Wo number unique hai.
- Kya hame pairs print karne padte hain? **Nahi.** Sirf `YES` aur total.

> **Note:** Sawaal chhote lagte hain, par ek badla hua jawab program badal deta hai. Agar wazan negative ho sakte, ya `n` 0 ho sakta, ya sums 32 bits me aa jaate, to hum thoda alag code likhte. Poochho, maan mat lo.

Ab task pata hai. Input pata hai, output pata hai, aur ek jaal bhi pata hai (64-bit sums). Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain. Humne har example reference solution par chalaya aur asli output copy kiya, to neeche ka har number sach hai.

**Example 1:** `n = 5`, wazan `4 11 7 9 2 13 6 8 5 10`. Output: `YES 15`.

**Kyun ye example?** Ye ek saaf YES hai jisme saare wazan alag hain. Input shuffled hai, to dikhta hai ki aane ke order se kuch pata nahi chalta. Ye problem ka sample bhi hai, to learner ise statement se mila sakta hai. Ise sabse pehle aazmaana chahiye, kyunki ye pattern turant dikha deta hai.

**Example 2:** `n = 2`, wazan `1 2 3 6`. Output: `NO`.

**Kyun ye example?** Total 12 hai, aur 12 ko 2 se bhaag ho jaata hai. To aasaan filter "kya total barabar bantta hai?" kehta hai haan. Phir bhi jawab NO hai: `T = 6` ke saath parcel 1 ko wazan 5 ka saathi chahiye, aur koi 5 nahi hai. Ye example "bas `sum % n == 0` check karo" wale idea ko khatam kar deta hai. Ye bina jawab wala ek chhota case bhi hai, aur har problem ko aisa ek case chahiye.

**Example 3:** `n = 3`, wazan `6 2 6 4 4 2`. Output: `YES 8`.

**Kyun ye example?** Isme dohraaye hue wazan hain: do 2, do 4, do 6. Bugs dohraav me hi chhupte hain. Ye hamari sahaj soch ko bhi parakhta hai. Sort karne par list `2 2 4 4 6 6` hai. Dono 2 paas paas hain, aur dono 4 bhi. Padosiyon ko jodne ka mann karta hai. Isse `4`, `8`, `12` milta hai, jo santulit nahi. Asli jawab halke ko bhaari ke saath jodta hai.

**Example 4:** `n = 1`, wazan `5 9`. Output: `YES 14`.

**Kyun ye example?** Ye sabse chhota input hai, ek edge case. Yahan 1 cart hai, to compare karne ko kuch nahi. Jawab `YES` aur 2 parcels ka sum hona chahiye. Bade inputs par chalne waale kai solutions yahan fail hote hain, kyunki wo ek pair ko "pichhle pair" se compare karte hain, aur pichhla pair hota hi nahi.

**Example 5:** `n = 2`, wazan `2000000000 1000000000 1500000000 1500000000`. Output: `YES 3000000000`.

**Kyun ye example?** Yahan 1 cart ka total `3 · 10^9` hai, jo sabse bade 32-bit `int` se upar hai. Ye wo example hai jo input ke sawaalon me mile overflow ke jaal ko check karta hai.

Padhne ke liye kaunsa chunein? **Example 1.** Isme YES jawab hai, to poori pairing dikhti hai. Ye shuffled hai, to sorting ko kaam milta hai. Ye na bahut chhota hai (5 carts), na bahut bada (10 parcels), to poora ek saath dimaag me rakh sakte hain. Examples 2 aur 3 galat ideas ke liye hamare test cases hain. Examples 4 aur 5 edge cases hain jo code me phir milenge.

Chalo Example 1 ko index 0 se haath se chalaate hain. Pehle sort karte hain, kyunki aane ke order ka koi matlab nahi.

```
index:  0  1  2  3  4  5  6  7  8  9
w:      2  4  5  6  7  8  9 10 11 13
```

Total `2 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 13 = 75` hai, aur `75 / 5 = 15`. To agar jawab hai, to har cart 15 ka hai. Ab parcels par chalte hain.

- Index 0 par 2 hai. Iske saathi ka wazan `15 - 2 = 13` hona chahiye. Wo index 9 hai, sabse bhaari.
- Index 1 par 4 hai. Iske saathi ka wazan `15 - 4 = 11` hona chahiye. Wo index 8 hai.
- Index 2 par 5 hai. Iske saathi ka wazan 10 hona chahiye. Wo index 7 hai.
- Index 3 par 6 hai. Iske saathi ka wazan 9 hona chahiye. Wo index 6 hai.
- Index 4 par 7 hai. Iske saathi ka wazan 8 hona chahiye. Wo index 5 hai.

Har saathi mil gaya. Aur pattern dekho: index `i` ka saathi index `9 - i` par hai. Aam taur par ye **`w[i]` ke saath `w[2n - 1 - i]`** hai. Ise sorted list ke upar teeron se kheench sakte hain. Sabse bahar ka pair 2 aur 13 hai. Agla pair 4 aur 11 hai, ek kadam andar. Aakhri pair 7 aur 8 hai, beech me. Teer bracket ki tarah ek ke andar ek baithte hain.

Observations:

- **`T` pehle se pata hai.** Ye total bhaag `n` hai.
- **Kam se kam `O(n)` kaam chahiye.** Har parcel balance bigaad sakta hai, to har parcel ko ek baar dekhna hi padega.
- **Sabse halke parcel ko sabse bhaari saathi chahiye.** `x` ka saathi `T - x` wazan ka hai. Ye number tab sabse bada hai jab `x` sabse chhota ho.
- **Ek pair hatane ke baad wahi tasveer dohraati hai** bache hue `2n - 2` parcels par.
- **Paas wale wazan yahan galat saathi hain.** Halka bhaari ke saath jaata hai, taaki sums barabar rahein.

Ab ye bhi poochte hain ki kaunsi complexity ki ummeed kar sakte hain. `n ≤ 10^5` hai, to `2 · 10^5` tak parcels. Complexity box ko aise padhte hain.

- `O(n^2)` ka matlab lagbhag `4 · 10^10` kadam. 1 second ke liye ye bahut dheema hai.
- `O(n log n)` ka matlab lagbhag `3.5 · 10^6` kadam. Ye **sorting** ki taraf ishaara karta hai.
- `O(n)` ka matlab lagbhag `2 · 10^5` kadam. Ye **hash map ya counting array ke saath ek pass** ki taraf ishaara karta hai.

> **Note:** Abhi mat tay karo ki kaunsa box sahi hai. Pehle likho ki har box ka matlab kya ho sakta hai. Observations baad me batayenge ki kaunsa fit baithta hai.

### Brute force

Seedha idea sirf pehla observation use karta hai. `T = sum / n` nikaalo. Agar `sum` ko `n` se bhaag nahi hota, to `NO` print karo. Phir dohraao: bacha hua sabse halka parcel `x` lo, aur baaki parcels me wazan `T - x` wala dhoondho. Agar mil gaya, to dono hatao aur aage badho. Agar nahi mila, to `NO` print karo.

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

Ise Example 3, `6 2 6 4 4 2`, par chalaate hain. Sum 24 hai, aur `24 / 3 = 8`, to `T = 8`.

- `x = 2`. Hame 6 chahiye. 6 hai, to ek 2 aur ek 6 hatate hain. Bacha: `6 4 4 2`.
- `x = 2`. Hame 6 chahiye. 6 hai. Bacha: `4 4`.
- `x = 4`. Hame 4 chahiye. 4 hai. Bacha: khaali.
- `YES 8` print karo.

Ye reference jaisa hi jawab deta hai. Ab Example 2, `1 2 3 6`. Sum 12 hai, to `T = 6`. `x = 1` ko 5 chahiye. 5 nahi hai. `NO` print karo. Phir sahi.

Brute force sahi kyun hai? Parcel `x` ko kisi cart par jaana hi hai, aur us cart ka total `T` hona chahiye, to uska saathi **zaroor** `T - x` wazan ka hoga. Agar us wazan ke do parcels bache hain, to farak nahi padta kaunsa lein, kyunki dono ek jaise hain. To search kabhi galat chunaav nahi karta. Ye bada fayda hai: humne saari `(2n - 1) · (2n - 3) · ... · 1` pairings nahi aazmaayi. Humne is baat ka istemaal kiya ki saathi **wazan se** majboor hai.

Ye kitna dheema hai? Sabse chhota dhoondhne me list scan hoti hai, jo `2n` kadam tak hai. Saathi dhoondhne me phir scan. Aur list ke beech se hataane par baaki khisakte hain. To har round me lagbhag `2n` kadam lagte hain, aur `n` rounds hain. Kul milakar lagbhag `2n^2` kadam. `n = 10^5` ke liye ye lagbhag `2 · 10^10` kadam hain. Computer lagbhag `10^8` simple kadam per second chalata hai, to ye lagbhag 200 seconds hue. Limit 1 second hai.

- **Brute force ki time complexity:** O(n^2).
- **Brute force ki space complexity:** list ke liye O(n).

Chhote tests par ye ek perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Yahan brute force "har pairing aazmao" nahi hai. Dheema version bhi ek samajh use karta hai: `x` ka saathi majboori me `T - x` hai. Accha brute force sabse simple **sahi** idea hai, sabse bewakoof nahi. Tez solution ke saath ek sahi dheema solution rakho: bugs dhoondhne ka ye sabse accha tareeka hai.

Brute force apna samay dhoondhne me barbaad karta hai. Har round sabse halka parcel aur uska saathi dhoondhne ke liye idhar-udhar dekhta hai. Kya hum bina dekhe jaan sakte hain ki wo **kahan** hain? Sorting bata sakti hai.

### Optimal

Sorting dhoondhna hata deti hai, kyunki sorted order me hame pata hota hai ki saathi **kahan** baitha hai.

**Mukhya daava:** sorted list me, agar santulit pairing hai, to `w[0]` (sabse halka) `w[2n - 1]` (sabse bhaari) ke saath juda hai.

Chalo ise kadam dar kadam dekhte hain.

Maan lo total `T` wali santulit pairing hai. Sabse halka wazan `a = w[0]` aur sabse bhaari wazan `b = w[2n - 1]` ho. Sabse halke parcel ke saathi ka wazan `p` ho, yaani `p = T - a`. Kyunki `p` ek asli parcel ka wazan hai, `p ≤ b`.

Ab maan lo `p < b`, strictly. Sabse bhaari parcel ko dekho. Uske saathi ka wazan `q = T - b` hai. Kyunki `p < b`, hame `q = T - b < T - p = a` milta hai. To sabse bhaari parcel ka saathi **sabse halke parcel se bhi halka** hai. Ye namumkin hai, kyunki `a` se halka koi parcel nahi.

To `p = b`. Sabse halke parcel ke saathi ka wazan sabse bhaari parcel ke wazan jitna hai. Agar kai parcels ka wazan `b` hai, to wo ek jaise hain, to hum sabse bhaari wala hi le sakte hain.

Ab ye 2 parcels hatao. Bache `2n - 2` parcels ab bhi sorted hain, aur unhe ab bhi total `T` ke saath judna hai. Wahi tark kehta hai ki `w[1]` ke saath `w[2n - 2]` jaata hai. Aur aise hi aage. Ye `n` par induction se proof hai: daava 1 cart ke liye sach hai (2 parcels ko saath jaana hi hai), aur agar `n - 1` carts ke liye sach hai, to upar ka kadam `n` carts ko `n - 1` par laa deta hai. To **agar koi bhi santulit pairing hai, to `w[i]` ke saath `w[2n - 1 - i]` wali pairing santulit hai.**

Doosri disha aasaan hai. Agar wo pairing santulit hai, to santulit pairing maujood hai, yahi wali. To **ek hi check poore problem ko tay kar deta hai**: agar aaine wali pairing santulit hai to jawab YES hai, aur agar nahi hai to koi bhi pairing santulit nahi ho sakti. Ye proof ka khaaka hai. Doosra, chhota proof hum baad me Testing / Reflection me dekhenge.

Algorithm:

```
sort w
T = w[0] + w[2n - 1]
for i = 0 to n - 1:
    if w[i] + w[2n - 1 - i] != T: print NO and stop
print YES T
```

Hame `sum / n` nikaalna bhi nahi padta. Pehla pair `T` deta hai, aur loop baaki sab ko usse milaata hai.

Example 3 ko is algorithm se phir chalaate hain. Sorted: `2 2 4 4 6 6`, to `2n - 1 = 5`.

- `i = 0`: `w[0] + w[5] = 2 + 6 = 8`. Ye `T = 8` set karta hai.
- `i = 1`: `w[1] + w[4] = 2 + 6 = 8`. `T` ke barabar.
- `i = 2`: `w[2] + w[3] = 4 + 4 = 8`. `T` ke barabar.

`YES 8` print karo. Brute force se match karta hai.

Ab Example 2: sorted `1 2 3 6`. `i = 0`: `1 + 6 = 7`, to `T = 7`. `i = 1`: `2 + 3 = 5`, jo 7 nahi hai. `NO` print karo. Haath ke tark ne bhi yahi kaha tha: 1 ka wazan 5 wala saathi nahi tha.

Aur Example 4: `5 9` pehle se sorted hai. `i = 0`: `5 + 9 = 14`, to `T = 14`. Loop sirf `i = 0` ke liye chalta hai, kyunki `n = 1`. `YES 14` print karo. Koi special case nahi chahiye, kyunki pehla pair hamesha `T` set karta hai.

Ek aur NO, jahan jaldi wala filter `sum % n == 0` pass ho jaata hai. `n = 3` aur wazan `1 2 5 7 7 8` lo. Sum 30 hai aur `30 / 3 = 10`, to filter pass hota hai. List pehle se sorted hai. Aaine wale sums `1 + 8 = 9`, `2 + 7 = 9`, `5 + 7 = 12` hain. Pehla pair `T = 9` set karta hai, jo `sum / n = 10` bhi nahi hai, aur loop `i = 2` par fail hota hai. Reference `NO` print karta hai. Brute force bhi `NO` print karta hai. Sirf-total wala check `YES 10` print karta hai.

Optimal solution ka kharcha ye hai.

- `2n` numbers sort karne me `O(n log n)`.
- Check loop me `O(n)`.
- Kul: **O(n log n)** time aur **O(n)** space.

`2 · 10^5` parcels ke liye `log2(2 · 10^5)` lagbhag 17.6 hai, to sort me lagbhag `2 · 10^5 · 17.6 ≈ 3.5 · 10^6` kadam lagte hain. Isse brute force ke lagbhag `2 · 10^10` se milao. Ye lagbhag 5,700 guna kam hai.

### Doosre ideas kyun fail hote hain

Ab lubhaavne galat modh. Har ek asli galti hai jo learners karte hain. Har ek ke liye humne asli program chalaya aur output copy kiya.

**Galat modh 1: sort ke baad padosiyon ko jodna.**

Sorting pehla sahi kadam hai, aur kai problems me padosi hi matter karte hain, jaise sabse paas wala pair ya sabse chhota gap. To `w[0]` ko `w[1]` se, `w[2]` ko `w[3]` se, aur aise hi jodna swabhavik lagta hai.

Ise Example 1 par aazmaate hain. Sorted list `2 4 5 6 7 8 9 10 11 13` hai. Padosiyon ke sums `6, 11, 15, 19, 24` hain. Ye barabar nahi hain, to ye program `NO` print karta hai. **Par ye galat jawab hai!** Sahi output `YES 15` hai.

Ye Example 3 par bhi fail hota hai. Sorted `2 2 4 4 6 6` padosi sums `4, 8, 12` deta hai, aur program `NO` print karta hai, jabki jawab `YES 8` hai.

Ye fail kyun hota hai? Padosiyon ke wazan **paas paas** hote hain, to unhe jodne se har pair ke andar ka **farak** chhota hota hai. Par hame **sums** barabar chahiye. Ek halke parcel ko bhaari parcel se santulit karna padta hai. Saathi chunne se pehle poochho ki kaunsi quantity barabar chahiye.

**Galat modh 2: pehle ko aakhri se jodna, par sort chhod dena.**

Aaine wala idea sahi hai, par sirf sorted list par. Agar hum `w[i]` ko `w[2n - 1 - i]` se input order me jodein, to pairs aane ke order par depend karte hain, jo random hai.

`n = 2` aur wazan `4 1 3 2` lo. Input order me program `4 + 2 = 6` aur `1 + 3 = 4` nikaalta hai. Ye alag hain, to `NO` print karta hai. **Par ye galat jawab hai!** Sorted list `1 2 3 4` hai, aur `1 + 4 = 5`, `2 + 3 = 5`. Sahi output `YES 5` hai.

Example 3 (`6 2 6 4 4 2`) par bhi ye `NO` print karta hai: pehla pair `6 + 2 = 8` hai, par doosra `2 + 4 = 6` hai. Sahi output `YES 8` hai.

Sort ke bina wala solution us test par kismat se pass ho sakta hai jo pehle se sorted ho. Isi liye tests me shuffled inputs hain.

**Galat modh 3: bas check karna ki total `n` se bhaag hota hai.**

Humne saabit kiya ki `T = sum / n`. To kehna lubhaavna hai: agar `sum % n == 0` hai, to `YES` aur `sum / n` print karo.

Example 2 (`1 2 3 6`) par sum 12 hai aur `12 % 2 = 0`. Ye program `YES 6` print karta hai. **Par ye galat jawab hai!** Sahi output `NO` hai. Wazan `1 2 3 6` se do carts 6 ke nahi ban sakte, kyunki 1 ko 5 chahiye.

`1 1 1 1 1 7` par ye `YES 4` print karta hai. Sahi output `NO` hai.

Shart `sum % n == 0` **zaroori** hai, par **kaafi** nahi. Zaroori shart ek accha jaldi wala filter hai. Ye kabhi poora jawab nahi hoti.

**Galat modh 4: sums ko `int` me rakhna.**

Har wazan `int` me aata hai, to `int w[]` theek lagta hai. Par 2 wazan jodne par hamesha nahi aate.

Example 5 (`2000000000 1000000000 1500000000 1500000000`) ko Java me `int` version se chalao. Sum `1000000000 + 2000000000 = 3000000000`, `2147483647` se bada hai, to wo ghoom jaata hai. Program `YES -1294967296` print karta hai. **Par ye galat jawab hai!** Sahi output `YES 3000000000` hai. Sab positive wazan ke liye negative total overflow ki pakki nishaani hai.

Dhyaan do ki ye number random nahi hai. `3000000000 - 2^32 = 3000000000 - 4294967296 = -1294967296`. C++ me signed overflow aur bura hai: ye undefined behaviour hai, to program kuch bhi print kar sakta hai.

> **Note:** Jahan sirf positive numbers aa sakte hain, wahan wrong answer me negative number dikhe, to wo lagbhag hamesha overflow hota hai. Fix ye hai ki wazan ko `long long` (C++) ya `long` (Java) me rakho, sirf sums ko nahi. Agar sirf sum 64-bit ho aur wazan 32-bit rahein, to `w[i] + w[j]` jaisa expression phir bhi pehle 32 bits me compute hota hai.

**In 4 modhon se hum kya seekhte hain.** Pairing chunne se pehle kaho ki kaunsi quantity barabar chahiye. Chhote check par bharosa karne se pehle poochho ki wo sirf zaroori hai ya kaafi bhi. Sum likhne se pehle bits gino.

**Saaransh.**

1. Cart ka total `T` hai, aur saare carts ke liye wahi hai.
2. Sort karo, taaki pata ho ki sabse halke ka saathi kahan hai.
3. Sabse halka sabse bhaari ke saath, doosra sabse halka doosre sabse bhaari ke saath, aur aise hi.
4. Saare `n` aaine wale sums barabar hone chahiye. Agar hain, to `YES T` print karo. Nahi, to `NO`.
5. Har sum 64 bits me rakho.

## Code likho

Agar proof saaf hai, to code chhota hai. Pehle sanity checks:

- Kya pairing se pehle sort karte hain?
- Kya index `i` ka saathi index `2n - 1 - i` hai, `i + 1` nahi?
- Kya loop theek `n` baar chalta hai, 0 se `n - 1` tak?
- Kya wazan, sums aur `T` sab 64-bit hain?
- Kya output ek line par `YES T` hai, ya theek `NO`?
- `n = 1` par kya ye `YES` aur 2 parcels ka sum print karta hai?
- Kya input `2 · 10^5` numbers ke liye kaafi tez padha ja raha hai?

### Input padhna

Pairing loop se pehle input tez padhna hoga. `2 · 10^5 + 1` tak numbers hain.

C++ me `cin` by default dheema hai, kyunki ye C ke input functions aur `cout` se bandha hota hai. Do lines ise theek kar deti hain: `ios::sync_with_stdio(false); cin.tie(nullptr);`. Wazan `vector<long long>` me jaate hain, phir hum sort karte hain.

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
int n;
cin >> n;
vector<long long> w(2 * n);
for (auto& x : w) cin >> x;
sort(w.begin(), w.end());
```

Java me hum starter wala `In` helper use karte hain (andar `BufferedReader` ke saath `StringTokenizer`). Wazan `long[]` me jaate hain. Primitive `long[]` par `Arrays.sort` tez dual-pivot quicksort hai; comparator ke saath `Long[]` sort karna har value ko box karega aur kai guna dheema hoga.

```java
In in = new In();
int n = in.nextInt();
long[] w = new long[2 * n];
for (int i = 0; i < w.length; i++) w[i] = in.nextLong();
Arrays.sort(w);
```

> **Note:** Do chhoti aadatein dono languages me input ko safe banati hain. Pehli: saare `2n` numbers ek array me padho, phir kaam karo. Doosri: poora output banao aur ek hi baar print karo. C++ me hum `endl` ki jagah `"\n"` print karte hain, kyunki `endl` har baar flush karta hai.

[[code-tabs]]

Saare 5 programs sort karte hain, sabse halke aur sabse bhaari parcel se `T` lete hain, aur har aaine wale pair ko usse milaate hain. C++, Java aur C 64-bit integers use karte hain. JavaScript wazan ko `Float64Array` me rakhta hai, jo numbers ki tarah sort hota hai (saadhe array ka `sort()` unhe text ki tarah compare karta, to 10 9 se pehle aata), aur `4 · 10^9` tak ke sums JavaScript number me exact hain. Python integers kabhi overflow nahi karte, to Python ko khaas dhyaan nahi chahiye.

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: ye dekhna ki pairing majboor hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain har cart ko uske 2 parcels kaise milte hain.

[[visual:cart-pairs-dry-run]]

Sort ke baad pehla cart 2 aur 13 leta hai aur target 15 tay karta hai. Phir `4 + 11`, `5 + 10`, `6 + 9` aur `7 + 8` sab usse milte hain, aur program `YES 15` print karta hai.

Ab overflow wale example ko bhi haath se chalaate hain, taaki dikhe 64 bits kahan matter karte hain. Example 5 hai `2000000000 1000000000 1500000000 1500000000`. Sorted: `1000000000 1500000000 1500000000 2000000000`.

- `target = w[0] + w[3] = 1000000000 + 2000000000 = 3000000000`. 64-bit type me ye exact hai. `int` me ye `-1294967296` ho jaata hai.
- `i = 0`: `w[0] + w[3] = 3000000000`. `target` ke barabar.
- `i = 1`: `w[1] + w[2] = 1500000000 + 1500000000 = 3000000000`. Barabar.

Program `YES 3000000000` print karta hai.

Aur ek NO par dry run, taaki loop jaldi rukta dikhe. Example 2, sorted `1 2 3 6`: `i = 0` `7` deta hai aur `target` set karta hai. `i = 1` `2 + 3 = 5` deta hai, jo alag hai. Flag `ok` false ho jaata hai aur loop break ho jaata hai. Program `NO` print karta hai.

**Time complexity.** Sort ke liye O(n log n), plus check ke liye O(n). Sort bhaari padta hai. `2 · 10^5` parcels ke liye ye lagbhag `3.5 · 10^6` kadam hain, brute force ke lagbhag `2 · 10^10` ke muqable.

**Space complexity.** Wazan ke array ke liye O(n). `2 · 10^5` values ke liye, 8 bytes each, ye lagbhag 1.6 MB hai. Jagah par sort karne se kuch bada nahi judta.

### Proof ka doosra nazariya

Pehle proof ne sabse halke aur sabse bhaari parcel ko compare kiya. Ek chhota nazariya bhi hai, aur wo jaanne laayak hai.

Maan lo total `T` wali santulit pairing hai. Wazan `x` wale har parcel ka saathi `T - x` wazan ka hai. Parcel se saathi ka map ek bijection hai, yaani har parcel theek ek baar kisi ka saathi hai. To wazan ki list `w` aur numbers ki list `T - w` me **wahi values** hain (wahi multiset).

Ab dono lists sort karo. Sorted `w` hai `w[0] ≤ w[1] ≤ ... ≤ w[2n - 1]`. List `T - w`, chhote se bade ke order me, `T - w[2n - 1], T - w[2n - 2], ..., T - w[0]` hai, kyunki `T` me se ghatane se order ulat jaata hai. Do barabar multisets ki sorted list same hoti hai. To har index `i` par `w[i] = T - w[2n - 1 - i]` milta hai, yaani `w[i] + w[2n - 1 - i] = T`.

Ye poora daava 3 lines me hai. Idea ye hai: **map `x -> T - x` order ulat deta hai, to sorted list apni hi aaine ki tasveer honi chahiye.** Agar sirf ek proof yaad rakhna ho, to ye yaad rakho.

Daave ko Example 1 par `T = 15` ke saath aazmaate hain. List `T - w` hai `13 11 10 9 8 7 6 5 4 2`. Sorted ye `2 4 5 6 7 8 9 10 11 13` hai, `w` jaisi hi. Example 2 par `T = 6` ke saath list `T - w` hai `5 4 3 0`. Sorted ye `0 3 4 5` hai, jo `1 2 3 6` nahi hai. To multisets alag hain, aur jawab NO hai. Isse ye bhi dikhta hai ki "majboor" ka matlab kya hai: galat `T` ya galat list aaine ko turant tod deti hai.

### Hal kiye hue variants

**Variant A: sabse bhaari cart ko kam se kam karo.** Ab carts ka barabar hona zaroori nahi. Hame wo pairing chahiye jo sabse bhaari cart ko jitna ho sake halka banaye. Sabse achhi pairing kaunsi hai?

Jawab wahi pairing hai: sabse halka sabse bhaari ke saath, aur aise hi. Tark bhi ek exchange hai. Maan lo sabse bhaari parcel `b` kisi `y` ke saath juda hai jo sabse halka parcel `a` nahi hai. `z` ko `a` ka saathi maano. Saathi badal do: `b` ko `a` ke saath rakho, aur `y` ko `z` ke saath. Naya sum `a + b`, `b + y` se zyada nahi hai, kyunki `a ≤ y`. Doosra naya sum `y + z`, `b + y` se zyada nahi hai, kyunki `z ≤ b`. To sabse bada sum kabhi upar nahi jaata. Ise agle sabse bhaari parcel ke liye dohraao, aur aise hi.

Asli numbers se check karte hain. `1 2 3 6` ke liye aaine wali pairing ke sums `7` aur `5` hain, maximum `7`. Padosi pairing ke sums `3` aur `9` hain, maximum `9`. To halka-bhaari ke saath behtar hai: 9 ki jagah 7. Example 1 ke liye aaine ka maximum 15 hai aur padosi ka 24. Example 3 ke liye ye 8 aur 12 hai.

Yahan dhyaan rakho. `1 1 1 1 1 7` ke liye dono pairings ka maximum 8 hai, to barabari hai. Aaine wali pairing kabhi buri nahi hoti, par hamesha strictly behtar nahi hoti.

Ye classic "sabse bade pair sum ko kam karo" wala idea hai. Code wahi sort hai, phir `!=` check ki jagah aaine wale sums ka `max`.

**Variant B: counts ke saath O(n) me karo.** Agar wazan chhote hon, jaise `10^6` tak, aur hum sort se bachna chahein, to? Hum counting array use kar sakte hain, jo counting sort ka idea hai.

1. `sum` aur `T = sum / n` nikaalo. Agar `sum % n != 0`, to `NO` print karo.
2. Ginti karo ki har wazan ke kitne parcels hain: `cnt[x]`.
3. Har aise wazan `x` ke liye jo aata hai, hame `cnt[x] == cnt[T - x]` chahiye. Agar `2x == T`, to wazan apne aap se jodta hai, to `cnt[x]` even hona chahiye.
4. Agar saare wazan pass hon, to `YES T` print karo. Nahi to `NO`.

Ise `3 9 5 7 3 9 5 7` par chalaate hain (yahan `n = 4`). Sum 48 hai, to `T = 12`. Counts hain `cnt[3] = 2`, `cnt[5] = 2`, `cnt[7] = 2`, `cnt[9] = 2`. Check: `cnt[3] = cnt[9] = 2`. `cnt[5] = cnt[7] = 2`. Sab pass, to jawab `YES 12` hai. Reference bhi `YES 12` print karta hai. Sorting bhi yahi dikhati hai: `3 3 5 5 7 7 9 9` ke aaine wale sums `12, 12, 12, 12` hain. Padosi pairing `6, 10, 14, 18` deti hai, jo `NO` hai, to ye input padosi wali galti bhi pakadta hai.

Aur `1 2 3 6` par: `T = 6`, `cnt[1] = 1` par `cnt[5] = 0`. Ye alag hain, to `NO` print hota hai.

Time `O(n + maxW)` hai, jahan `maxW` sabse bada wazan hai. `2 · 10^9` tak ke wazan ke saath counting array bahut bada ho jaata hai, to hash map use karte hain: `O(n)` expected time. Par sorted version chhota hai, usme hash ke jaal nahi, aur kaafi tez chalta hai. Isliye use hum apna main jawab rakhte hain.

**Variant C: pairs print karo.** Maan lo hame ye bhi print karna hai ki kaunse wazan kis cart par jaate hain. Sort ke baad pairs seedhe `(w[i], w[2n - 1 - i])` hain, `i = 0 ... n - 1` ke liye. Example 3 ke liye ye `(2, 6)`, `(2, 6)`, `(4, 4)` hain. Example 1 ke liye `(2, 13)`, `(4, 11)`, `(5, 10)`, `(6, 9)`, `(7, 8)`. Aur kuch nahi badalta. Agar asli parcel numbers print karne hon, to `(weight, original index)` ke pairs sort karenge.

### Dilchasp observations

- **Sorting dhoondhne ko ek position me badal deti hai.** Sorted order me sabse halke ka saathi "kahin" nahi, wo door ke sire par hai.
- **Proof ek exchange argument hai.** Agar sabse halka sabse bhaari se halke kisi ke saath juda hota, to sabse bhaari ko sabse halke se bhi halka saathi chahiye hota. Virodh.
- **Barabar sums ke liye halka bhaari ke saath; chhote farak ke liye padosi.** Do alag lakshya, ek hi sort ke baad do alag pairings.
- **Zaroori shart jawab nahi hai.** `sum % n == 0` filter karta hai, par Example 2 use paar karke bhi NO hai.
- **Brute force me hi chaabi hai.** Dheema aur tez, dono solution is baat par tikte hain ki `T - x` majboor hai. Sorting bas batati hai ki use kahan dhoondhna hai.

### Humne kaise test kiya

- Brute force, jo har saathi `T - x` dhoondhta hai, ne har chhota test check kiya.
- Shuffled YES tests us hal ko pakadte hain jo sort karna bhool jaata hai.
- Jin YES tests me padosiyon ke sums alag hain, wo padosi pairing pakadte hain.
- Jin tests me 1 parcel 1 se badhta hai aur doosra 1 se ghatta hai, wo `sum % n == 0` rakhte hain par pairing tod dete hain. Wo sirf-total check ko pakadte hain.
- `2^31 - 1` se upar totals wale tests 32-bit sum pakadte hain.
- `n = 10^5` wale tests speed check karte hain, aur bahut dohraaye wazan wale tests check karte hain ki duplicates se dikkat nahi.
- Sabse chhota test, `n = 1`, edge case check karta hai.

### Aam galtiyan

Neeche ki har galti ka apna verdict hai.

- **Sort ke baad padosiyon ko jodna.** Example 1 par ye `YES 15` ki jagah `NO` print karta hai. Verdict: wrong answer.
- **Bina sort kiye pehle ko aakhri se jodna.** `4 1 3 2` par ye `YES 5` ki jagah `NO` print karta hai. Verdict: wrong answer.
- **Sirf check karna ki total `n` se bhaag hota hai.** `1 2 3 6` par ye `NO` ki jagah `YES 6` print karta hai. Verdict: wrong answer.
- **Do wazan `int` me jodna.** Example 5 par ye `YES 3000000000` ki jagah `YES -1294967296` print karta hai. Verdict: wrong answer. C++ me wahi code undefined behaviour hai.
- **Bade tests par quadratic brute force use karna.** Ye sahi hai, par `n = 10^5` ke liye lagbhag `2 · 10^10` kadam maangta hai. Verdict: time limit exceeded.
- **Loop ko `n` ki jagah `2n` tak chalana.** Sahi index ke saath ye har pair do baar check karta hai, jo nuksaan nahi par bekaar hai. Galat index ke saath ye array ke bahar padhta hai. Verdict: `i < 2n` aur saathi `2n - 1 - i` ke saath accepted (sirf double kaam); `i <= 2n - 1` aur saathi `2n - i`, ya `i <= 2n` ke saath ye array ke bahar padhta hai: Java me runtime error, C++ me undefined behaviour.
- **Java me `Scanner`, ya C++ me fast-input lines ke bina `cin` use karna.** Chhote tests par sahi, sabse bade par dheema. Yahan ka verdict: accepted (Java ke 2 s limit me lagbhag 0.7 s), par aisi aadat jo bade inputs par time limit exceeded deti hai.
- **JavaScript array ko default `sort()` se sort karna.** Ye text ki tarah compare karta hai, to `10` `9` se pehle aata hai. Verdict: wrong answer. `Float64Array` numbers ki tarah sort hota hai.

### Related problems

Is chapter ke related problems: `gaps-in-ticket-series` (sorting gaayab numbers ko padosiyon ke beech rakhti hai), `widest-gap-between-posts` (yahan padosi hi bilkul wahi hain jo chahiye), aur `meeting-point-on-road` (sorting beech ka element dhoondhti hai). Inhe saath rakh kar dekho: wahi sort position ke 3 alag istemaal deti hai. Ek me jawab sirdon par hai, doosre me padosiyon ke beech, aur teesre me beech me.

### Interview follow-ups

- **Agar parcels ko teen-teen ke groups me, sab ka same sum rakh kar, baantna ho?** Majboor pairing wala proof toot jaata hai, aur problem aam taur par bahut mushkil ho jaata hai. Map `x -> T - x` pairs ke liye bijection tha. Triples ke liye aisa koi map nahi. Sort ka vaada karne se pehle constraints poochho.
- **Har cart me zyada se zyada 2 parcels aur zyada se zyada `K` kg aa sakte hain. Kam se kam kitne carts?** Sort karo, phir do pointers. Sabse halka sabse bhaari ke saath jaata hai agar `K` ke andar fit ho. Agar fit na ho, to sabse bhaari akela jaata hai. Wahi sort, wahi sire, par ab sire greedy choice tay karte hain, majboor pair nahi.
- **Agar wazan ek ek karke aayein aur har even ginti ke baad jawab dena ho?** Count map aur chalta sum rakho. Har even ginti ke baad `T` sum bhaag carts ki ginti hai, aur ye har naye pair ke saath badalta hai. Saare counts dobara check karna har arrival par O(n) padta hai. Tez check doosre proof se banta hai: multiset `w` ko multiset `T - w` ke barabar hona chahiye. `H1 = sum of r^w` aur `H2 = sum of r^(-w)` ek prime ke modulo rakho. Jawab tab hi YES hai jab ginti even ho, `sum % carts == 0` ho aur `H1 == r^T · H2` ho. Har arrival O(log) me hota hai (ye hash hai, to galti ka chhota sa chance rehta hai).
- **`T` diya hai aur parcels chhode ja sakte hain. Sum theek `T` wale zyada se zyada kitne carts?** Count map lo: har wazan `x < T - x` ke liye `min(cnt[x], cnt[T - x])` carts lo, aur `x = T / 2` ke liye (agar `T` even ho) `cnt[x] / 2` lo. Ya sort karke do pointers use karo.
- **Agar sums ki jagah barabar differences chahiye hon to?** Majboor-saathi wala tark badal jaata hai. Sums me `x` ka saathi theek `T - x` hai, to ek value majboor hai. Differences `|a - b| = D` me `x` ka saathi `x + D` ya `x - D` ho sakta hai, 2 vikalp, to sorting ek hi pairing majboor nahi karti aur problem ko alag idea chahiye.
- **Agar wazan negative ho sakte hain?** Proof phir bhi chalta hai, kyunki usne sirf order aur ghatana use kiya. Tab sums negative ho sakte hain, aur 64 bits phir bhi sahi hain.
- **Kaise pata chale ki kaafi test kar liya?** Tez solution ko dheeme se hazaaron chhote random inputs par milao, aur inputs aise banao ki YES aur NO dono aayein.

**Revision card:** sort; `T = w[0] + w[2n - 1]`; `i < n` ke liye `w[i] + w[2n - 1 - i] == T` check karo; `YES T` ya `NO`; 64-bit sums; O(n log n).

**Jab pairing se sums barabar karne hon, to sort karo aur sabse halke ko sabse bhaari se milne do: exchange argument saabit karta hai ki sirf yahi pairing check karne laayak hai.**
