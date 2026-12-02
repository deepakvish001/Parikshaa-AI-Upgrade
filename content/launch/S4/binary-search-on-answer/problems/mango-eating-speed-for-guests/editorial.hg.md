## Samasya

**`n` crates diye hain jinme `a[1..n]` aam hain, aur `h` ghante (`h ≥ n`). Wo sabse chhoti poori speed `s` dhoondho jisse Golu har crate `h` ghante ke andar chheel de. 1 ghante me wo sirf 1 crate par kaam karta hai aur usme se zyada se zyada `s` aam chheelta hai, to `x` aam wala crate `ceil(x / s)` ghante leta hai.**

```
Input:
4 7
9 4 12 7

Output:
6
```

Speed 6 par crates `ceil(9/6) = 2`, `ceil(4/6) = 1`, `ceil(12/6) = 2` aur `ceil(7/6) = 2` ghante lete hain. Ye 7 ghante hain, theek utna jitna samay hamare paas hai. Speed 5 par wo 2, 1, 3 aur 2 ghante lete hain, yaani 8. To 5 bahut dheemi hai aur 6 jawab hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki ek chhota sawaal hum haath se hal kar sakte hain: **1 di hui speed par Golu ko kitne ghante lagte hain?**

`x` aam wala 1 crate aur speed `s` lo. Har poora ghanta `s` aam hata deta hai. Aakhri ghanta kam aam hata sakta hai, par fir bhi poora ghanta leta hai, kyunki Golu ek hi ghante me doosra crate kabhi shuru nahi karta. To is crate ke ghante `x / s` ko **upar** round karke milte hain: `ceil(x / s)`. Speed 4 par 9 aam ke liye ye 3 ghante hain: 4, 4, phir 1. Speed 4 par 8 aam theek 2 ghante hain, kuch nahi bachta.

Crates ghante share nahi karte, to speed `s` par kul samay seedha

```
hours(s) = ceil(a[1] / s) + ceil(a[2] / s) + ... + ceil(a[n] / s)
```

hai, aur speed `s` tab achhi hai jab `hours(s) ≤ h`.

Integer code me `ceil(x / s)` ko `(x + s - 1) / s` likhte hain. Hamare numbers par check karo: `(9 + 4 - 1) / 4 = 12 / 4 = 3`, aur `(8 + 4 - 1) / 4 = 11 / 4 = 2`. Dono sahi hain. Yahan floating point kabhi use mat karo: `ceil(9.0 / 4)` chal jaata hai, par 10^9 ke paas ke numbers par `double` galat taraf round kar sakta hai, aur wo dheema bhi hai.

Ab wo details jo output tay karti hain:

- **Hume kaam karne wali sabse chhoti speed chahiye.** Badi speeds bhi kaam karti hain; wo jawab nahi hain.
- **Speed ek poora number hai,** kam se kam 1.
- **`h ≥ n` ka vaada hai.** Isi se jawab hamesha maujood hota hai: speed `max(a)` par har crate theek 1 ghanta leta hai, to kul `n ≤ h` hai.

Solution ka dhaancha, use jaanne se pehle:

```
for a speed s: hours(s) = sum of ceil(a[i] / s) -> compare with h -> find the smallest s that passes
```

### Input ke baare me sawaal

- Kitne crates? **1 se 5 · 10^4 tak.**
- Ek crate kitna bada? **1 se 10^9 aam tak.**
- Kitne ghante? **`n` se 10^9 tak.**
- `hours(s)` kitna bada ho sakta hai? **Speed 1 par ye kul aamon ki ginti hai, 5 · 10^4 · 10^9 = 5 · 10^13 tak.** Ye 32-bit `int` me fit nahi hota. C++ me `long long` aur Java me `long` use karo, ya total `h` paar hote hi jodna band karo.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** `max(a)` hamesha kaam karta hai kyunki `h ≥ n`.
- Kya jawab 1 ho sakta hai? **Haan,** jab `h` kam se kam kul aamon ki ginti ho.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Hum kaam karne wali sabse chhoti speed print karte hain, aur sabse chhoti sirf 1 hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 4, h = 7`, crates `9 4 12 7` → `6`.

**Kyun ye example?** Jawab 1 se 12 ki range ke beech me hai, aur usse theek neeche wali speed, 5, sirf 1 ghante se fail hoti hai. Ye dikhata hai ki upar round karna sach me maayne rakhta hai: speed 6 par 7 wala crate ab bhi 2 ghante leta hai.

**Example 2:** `n = 3, h = 3`, crates `5 3 8` → `8`.

**Kyun ye example?** Yahan `h = n` hai, to har crate 1 ghante me hona chahiye. Jawab khud sabse bada crate hai. Jo search `max(a)` kabhi nahi aazmata, wo yahan galat hota hai.

**Example 3:** `n = 2, h = 10^9`, crates `10^9` aur `10^9 - 1` → `2`.

**Kyun ye example?** Numbers bahut bade hain. Speed 1 par Golu ko 1999999999 ghante chahiye, lagbhag 2 · 10^9. Is size ke aur crates ke saath ginti `int` ki limit paar kar jaati. Ye ye bhi dikhata hai ki crates bade hon tab bhi jawab bahut chhota ho sakta hai.

Example 1 par speed 1 se shuru karte hain aur har speed ke ghante haath se ginte hain:

| speed `s` | hours per crate | `hours(s)` | fits in 7? |
|---|---|---|---|
| 1 | 9, 4, 12, 7 | 32 | no |
| 2 | 5, 2, 6, 4 | 17 | no |
| 3 | 3, 2, 4, 3 | 12 | no |
| 4 | 3, 1, 3, 2 | 9 | no |
| 5 | 2, 1, 3, 2 | 8 | no |
| 6 | 2, 1, 2, 2 | 7 | **yes** |
| 7 | 2, 1, 2, 1 | 6 | yes |
| 12 | 1, 1, 1, 1 | 4 | yes |

Aakhri column dekho: **no, no, no, no, no, yes, yes, ..., yes**. Ek baar koi speed kaam kar gayi, to har tez speed bhi kaam karti hai. Yahi pattern is problem ki poori chaabi hai.

Observations:

- **`s` badhne par `hours(s)` kabhi nahi badhta.** Har term `ceil(a[i] / s)` ya to waisa hi rehta hai ya chhota hota hai.
- **To "yes" jawab end me 1 block banate hain.** Kaam karne wali sabse chhoti speed pehla "yes" hai.
- **Search range batana aasaan hai:** 1 se `max(a)` tak. `max(a)` se upar ki speeds utne hi ghante deti hain jitne `max(a)`: har crate ab bhi 1 ghanta leta hai.
- **1 speed check karne me `n` steps lagte hain.** Kisi speed ke liye har crate dekhe bina kaam nahi chalta.

### Brute force

Seedha tareeka speeds ko order me aazmata hai:

```
s = 1
while hours(s) > h:
    s = s + 1
print s
```

Ye saaf sahi hai: ye pehli kaam karne wali speed par rukta hai, aur wahi sabse chhoti hai. Ye hamesha rukta hai, zyada se zyada `max(a)` par.

Ye kitna dheema hai? Jawab `max(a) = 10^9` jitna bada ho sakta hai (bade crates ke saath Example 2). Har speed `n` jod leti hai, to worst case `10^9 · 5 · 10^4 = 5 · 10^13` jod hai. 10^9 simple steps per second par bhi ye lagbhag 14 ghante hai. Hamara `brute.py` yahi program hai, aur hum use sirf chhote tests par chalaate hain.

### Optimal

Hum poochh rahe hain "sabse chhoti speed kya hai?". Iske bajaay ek aasaan sawaal poochhte hain: **"Kya Golu speed `s` par `h` ghante me khatam kar sakta hai?"** Ye **decision question** hai. 1 speed ke liye hum iska jawab crates par 1 pass se dete hain: `ceil(a[i] / s)` jodo aur `h` se compare karo.

Ab zaroori hissa. **Jawab monotone kyun hai?** Maan lo speed `s` kaam karti hai. Speed `s + 1` lo. Har crate ke liye, ghante me zyada chheelne se kabhi zyada ghante nahi lag sakte: `ceil(x / (s + 1)) ≤ ceil(x / s)`. Ise saare crates par jodo aur `hours(s + 1) ≤ hours(s) ≤ h`. To `s + 1` bhi kaam karti hai. Seedhe shabdon me: **agar dheema Golu samay par hai, to tez Golu bhi samay par hai.** Aur ulta: agar `s` fail hoti hai, to har dheemi speed bhi fail hoti hai.

To jab `s` 1 se `max(a)` tak jaata hai, jawab aise dikhte hain `false, false, ..., false, true, true, ..., true`. Hume **first true** chahiye. Binary search theek yahi dhoondhta hai, har speed aazmaaye bina.

**`lo` aur `hi` chunna.** `lo = 1`, kyunki 1 se neeche ki speed ka koi matlab nahi, aur 1 jawab ho bhi sakta hai. `hi = max(a)`, kyunki us speed par har crate 1 ghanta leta hai, to ghante `n ≤ h` hain: hum jaante hain ki `hi` kaam karta hai. Isi wajah se hum `ans = hi` se shuru karte hain. Isse bada `hi` nahi chahiye: `max(a)` se upar ki har speed wahi `n` ghante deti hai, to wo kabhi sabse chhoti nahi hoti.

Chapter ka template use karte hain, closed range `lo..hi`:

```
lo = 1, hi = max(a), ans = max(a)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if hours(mid) <= h:      // mid works: remember it, look for a smaller one
        ans = mid
        hi = mid - 1
    else:                    // mid is too slow: the answer is bigger
        lo = mid + 1
print ans
```

Example 1 ko shuru se chalate hain, `lo = 1, hi = 12`:

- `mid = 1 + (12 - 1) / 2 = 6`. Ghante 2 + 1 + 2 + 2 = 7, aur 7 ≤ 7. Kaam karti hai: `ans = 6`, `hi = 5`.
- `mid = 1 + (5 - 1) / 2 = 3`. Ghante 3 + 2 + 4 + 3 = 12 > 7. Bahut dheemi: `lo = 4`.
- `mid = 4 + (5 - 4) / 2 = 4`. Ghante 3 + 1 + 3 + 2 = 9 > 7. Bahut dheemi: `lo = 5`.
- `mid = 5`. Ghante 2 + 1 + 3 + 2 = 8 > 7. Bahut dheemi: `lo = 6`.
- Ab `lo = 6 > hi = 5`, to loop khatam. Hum `ans = 6` print karte hain.

6 ki jagah 4 checks. 10^9 speeds ki range ke liye binary search ko sirf lagbhag 30 checks chahiye, kyunki har check range ko aadha karta hai.

**Ye sahi kyun hai?** Har pal, `lo` se neeche ki har speed fail hoti hai ye pata hai, `hi` se upar ki har speed kaam karti hai ye pata hai, aur `ans` ab tak dekhi gayi kaam karne wali sabse chhoti speed hai. Jab loop khatam hota hai, `lo = hi + 1`, to koi anjaan speed nahi bachti. Pehli kaam karne wali speed `hi + 1 = lo` hai, aur wahi aakhri speed hai jo humne `ans` me rakhi. Agar range me koi speed kaam nahi karti, to `ans` ab bhi `max(a)` hota, jo hum jaante hain ki kaam karta hai.

Ab lalchaane wale galat mod.

Pehla rounding hai. Ghante ko `x / s` likhna natural lagta hai, seedha integer division. Example 1 par speed 5 par ye 1 + 0 + 2 + 1 = 4 ghante deta hai, jo theek lagta hai. **Par ye galat jawab deta hai!** Speed 5 par 4 aam wale crate ko ab bhi poora ghanta chahiye; wo free nahi hai. Neeche round karne se dheemi speeds tez lagti hain, aur program bahut chhoti speed print karta hai. Seekh: jab bacha hua hissa bhi poori unit leta hai (ek ghanta, ek trip, ek packet), to `(x + s - 1) / s` se **upar** round karo.

Doosra galat mod type hai. Java me `int hours = 0` likh kar jodna theek lagta hai. 10^9 ke 5 crates ke saath speed 2 par sach me total 2.5 · 10^9 hai. `int` use nahi rakh sakta; wo ghoom kar negative number ban jaata hai. Phir `hours <= h` true hota hai, aur program sochta hai ki speed 2 kaam karti hai. Fix hai ginti ke liye `long`, aur usse bhi behtar, ginti `h` paar hote hi ruk jaana. Jaldi rukna samay bhi bachaata hai: bekaar speed kuch crates ke baad hi reject ho jaati hai.

Teesra galat mod upar wala sira hai. Koi sochta hai "speed `max(a)` par to pakka kaam karega, to jawab chhota hi hoga" aur `hi = max(a) - 1` rakh deta hai. Example 2 par sirf speed 8 kaam karti hai, aur search use kabhi nahi dekhta. Hamesha poochho: **kya `hi` aisi value hai jo jawab ho sakti hai?** Yahan hai.

> **Note:** Answer par binary search karne se pehle 3 cheezein likho: decision question, "`x` ke liye yes" ka matlab "`x + 1` ke liye yes" kyun hai, aur ek `lo` aur `hi` jinka tum bachaav kar sako. Agar tum nahi bata sakte ki `hi` kyun kaam karta hai, to tumhari range jawab chhod sakti hai.

**C++: check ghante `long long` me lautata hai, aur jaldi rukta hai.**

```cpp
long long hoursAt(const vector<long long>& a, long long s, long long h) {
    long long total = 0;
    for (long long x : a) {
        total += (x + s - 1) / s;
        if (total > h) return total;
    }
    return total;
}

long long lo = 1, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (hoursAt(a, mid, h) <= h) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << "\n";
```

**Java: wahi `long` ke saath.**

```java
static long hoursAt(long[] a, long s, long h) {
    long total = 0;
    for (long x : a) {
        total += (x + s - 1) / s;
        if (total > h) return total;
    }
    return total;
}

long lo = 1, hi = top;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (hoursAt(a, mid, h) <= h) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans);
```

Yahan `top` `max(a)` hai, jo padhte samay mila. `mid = lo + (hi - lo) / 2` kabhi overflow nahi hota, kyunki `hi - lo` zyada se zyada 10^9 hai. Itne chhote `lo` aur `hi` ke saath `(lo + hi) / 2` bhi safe hota, par template wala roop ek aadat hai jo range 10^18 tak pahunchne par tumhe bachaati hai.

## Code likho

Ye blank-file problem hai: tum poora program likhte ho, input padhna bhi. Pehle sanity checks:

- Kya tum `n`, `h` aur `n` crates padhte ho, aur `max(a)` nikaalte ho?
- Kya ghanton ki ginti 64-bit type me hai, ya wo `h` paar hote hi rukti hai?
- Kya tum `(x + s - 1) / s` se upar round karte ho?
- Kya range `lo = 1`, `hi = max(a)` hai, aur kya `ans` kaam karne wali speed se shuru hota hai?
- "Kaam karti hai" par kya tum `ans = mid` rakhte ho aur `hi = mid - 1` karte ho; "bahut dheemi" par `lo = mid + 1`?
- Kya tum `ans` print karte ho, kisi bhi pal ka `lo` ya `mid` nahi?

[[code-tabs]]

Saare 5 programs crates padhte hain, `hi = max(a)` lete hain, aur us pehli speed ke liye binary search karte hain jiske ghante `h` me fit hon. Check `ceil(a[i] / s)` ko 64 bits me jodta hai aur total `h` paar hote hi jaldi lautata hai. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 5 · 10^13 ke paas ka total wahan bhi safe hai. Java `In` reader (`BufferedReader` aur `StringTokenizer`) se padhta hai, jo 5 · 10^4 numbers ke liye `Scanner` se kaafi tez hai.

## Jaancho aur seekho

Code ko Example 1 par chalaate hain aur range ko sikudte dekhte hain.

[[visual:peeling-speed-dry-run]]

Search speeds 1 se 12 ke saath shuru hota hai. Speed 6 kaam karti hai, to jawab zyada se zyada 6 hai. Speeds 3, 4 aur 5 fail hoti hain, to wo kam se kam 6 hai. Range 6 par band hoti hai.

**Time complexity:** O(n · log(max(a))). Is chapter ka general niyam yahi hai: **log(range) × 1 check ki keemat**. Range `max(a) ≤ 10^9` hai, to lagbhag 30 baar aadha karna; har check `n ≤ 5 · 10^4` crates par 1 pass hai. Ye lagbhag 1.5 · 10^6 steps hain, brute force ke 5 · 10^13 ke muqaable.

**Space complexity:** crates ke liye O(n).

Dilchasp observations:

- **Ek "optimise" sawaal "haan ya na" sawaal ban gaya.** "Sabse chhoti speed" mushkil hai; "kya speed `s` kaam karti hai?" ek simple loop hai.
- **Monotone ka matlab saaf kaat.** Saari "no" speeds saari "yes" speeds se pehle aati hain, to pehla "yes" aadha kar karke mil jaata hai.
- **Bounds kahani se aate hain.** `hi = max(a)` vaade `h ≥ n` ki wajah se kaam karta hai. Us vaade ke bina shayad koi jawab hi na ho.
- **Upar round karna check ka dil hai.** Aadha ghanta bhi poora ghanta hai.
- **Badi gintiyon ko 64 bits ya jaldi rukna chahiye.** Jaldi rukna speed bhi badhata hai.

Humne kaise test kiya:

- Brute force ne, har speed aazma kar, har chhota test check kiya.
- `h = n` wale tests jawab ko `max(a)` banate hain aur `hi = max(a) - 1` pakadte hain.
- Jin tests me neeche round karna dheemi speed accept karta hai, wo `x / s` pakadte hain.
- Bade crates aur chhote jawab wale tests sach ke ghante 2^31 ke paar le jaate hain aur `int` ginti pakadte hain.
- Generated tests `h` ko kisi speed ke theek ghanton par, aur usse 1 kam par, set karte hain, to jawab theek boundary par baithta hai.
- `n = 5 · 10^4` aur 10^9 tak ke crates wale tests binary search ki speed check karte hain.

Aam galtiyan:

- Ghante neeche round karna.
- Ghante 32-bit `int` me ginna.
- `hi` ko `max(a)` se neeche rakhna, ya `lo` ko 0 par (tab `mid` 0 ho sakta hai aur tum zero se divide karte ho).
- Loop ke baad rakha hua `ans` nahi, balki `mid` print karna.
- `while (lo <= hi)` ke saath `hi = mid` ya `lo = mid` likhna: range sikudna band kar deti hai aur loop kabhi khatam nahi hota.

Is chapter ke related problems: `tempo-capacity-in-d-days` (check ek greedy hai jo parcels din-ba-din load karta hai), `ration-packet-size` (wahi upar round ki hui ginti, ek case ke saath jahan jawab nahi hota) aur `chapter-split-for-k-readers` (sabse bada block chhota karo, split print karke).

Interview follow-ups:

- **Agar `h < n` allowed hota to?** Tab koi speed kaam nahi karti, kyunki har crate ko kam se kam 1 ghanta chahiye. Pehle `h < n` check karo aur -1 print karo.
- **Agar Golu usi ghante me agle crate par ja sakta to?** Tab ghante `ceil(total / s)` hain, ek hi division, aur jawab `ceil(total / h)` hai: koi search nahi.
- **Agar 2 chheelne wale hote to?** Check badalta hai (crates unke beech kaise baante), par search nahi: tez speed ab bhi kabhi nuksaan nahi karti.
- **Kya check ko tez kar sakte ho?** Crates sort karo aur barabar values ko group karo, ya dekho ki `ceil(x / s)` kam alag values leta hai. Par O(n) ke 30 checks ke saath ye pehle se kaafi tez hai.
- **Agar speed fraction ho sakti to?** Real numbers par fixed steps, jaise 100, ke liye binary search karo aur maangi gayi precision ke saath print karo.

**Revision card:** decision question "kya speed `s` `h` ghante me khatam kar sakti hai?"; `hours(s) = Σ (a[i] + s - 1) / s`; monotone kyunki tez speed ko kabhi zyada ghante nahi lagte; `lo = 1`, `hi = max(a)`; first true `ans = mid; hi = mid - 1` ke saath; O(n · log(max a)); 64-bit ginti ya jaldi rukna.

**Jab jawab ek number ho aur "`x` ke liye yes" ka matlab "`x + 1` ke liye yes" ho, to number dhoondhna chhodo: us par binary search karo, aur ek simple check ko kaam karne do.**
