## Samasya

**`n` rozana badlaav `a[1..n]` (kuch negative) aur truck ka size `k` diya hai. Lagaatar dinon ke wo stretches gino jinka total `k` ka multiple hai. 0 ka total, ya `-2k` jaisa negative multiple, bhi ginta hai.**

```
Input:
6 3
-2 5 -4 3 1 -6

Output:
7
```

7 truck-exact stretches ye hain: din 1 se 2 (total 3), din 1 se 5 (total 3), din 1 se 6 (total -3), din 3 se 5 (total 0), din 3 se 6 (total -6), akela din 4 (total 3) aur akela din 6 (total -6). Baaki har stretch kuch boriyan chhod deta hai jo truck nahi bhartin.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki yahan "`k` ka multiple" ka matlab kya hai, kyunki negative numbers ise jitna dikhta hai usse kam saaf bana dete hain.

Ek **stretch** din `l` se `r` tak hai, `l ≤ r` ke saath, aur uska total `a[l] + ... + a[r]` hai. Stretch tab ginta hai jab total kisi poore number `t` ke liye `k · t` ho. `k = 3` ke saath totals 3, 6, 0, -3 aur -6 sab ginte hain. Totals 1, -2 aur 5 nahi.

Do cheezein logon ko chaunkaati hain:

- **0 ginta hai.** `0 = 3 · 0`. Jis stretch me aayi boriyan jaane wali boriyon ko theek kaat deti hain wo truck-exact hai: koi truck nahi chalta, aur kuch nahi bachta.
- **Negative totals ginte hain.** `-6 = 3 · (-2)`: 2 poore trucks bahar gaye. Sign maayne nahi rakhta, sirf ye ki remainder bacha ya nahi.

Negative numbers ke liye "remainder" ka ek matlab abhi pakka kar lena achha hai, kyunki poora hal isi par tikega. Maths me `x` ka `k` se remainder wo number `m` hai jisme `0 ≤ m ≤ k - 1` aur `x - m` `k` ka multiple hai. To 7 ka 3 se remainder 1 hai (`7 = 3 · 2 + 1`), -7 ka 3 se remainder 2 hai (`-7 = 3 · (-3) + 2`), aur -6 ka 3 se remainder 0 hai. Total theek tab truck-exact hai jab uska remainder 0 ho. Ise aise socho: poore trucks chadhaane ya utaarne ke baad platform par bachi boriyan: kabhi negative ginti me nahi.

Kul kitne stretches hain? Stretch apne jode `(l, r)` se tay hota hai, `l ≤ r` ke saath. `l = r` ke `n` choices hain, `r = l + 1` ke `n - 1`, aur aise hi aage, to **`n(n + 1) / 2` stretches**. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** hai. Jawab itna bada ho sakta hai, jaise jab har value 0 ho. Ye 2^31 - 1 se, jo lagbhag 2.1 · 10^9 hai, bahut upar hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a -> for every stretch (l, r): is total(l..r) a multiple of k? -> count the yes answers -> print the count
```

> **Note:** Jab bhi output "kitne stretches" ho, pehle sabse badi mumkin ginti nikaalo: `n(n + 1) / 2`. Agar wo 2^31 - 1 paar kar sakti hai, to counter 64-bit hona chahiye, chahe har akela total chhota ho.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek badlaav kitna bada? **-10^9 se 10^9 tak.** Negative, zero aur positive.
- `k` kitna bada? **1 se 10^9 tak.** Kabhi 0 nahi, to `% k` hamesha surakshit hai. Par `k` itna bada hai ki size `k` ka array nahi ban sakta.
- Prefix total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak,** positive ya negative. Isko 64 bits chahiye.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** ek ginti. Ye 0 ho sakti hai.
- Ye kitni badi ho sakti hai? **`n(n + 1) / 2` tak, lagbhag 2 · 10^10.** Phir se 64-bit.
- Kya ginti unique hai? **Haan.**

Chhote sawaal, par ye code me teen cheezein pehle hi tay kar dete hain: 64-bit prefix, 64-bit counter, aur size `k` ke array ki jagah map.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 6, k = 3`, badlaav `-2 5 -4 3 1 -6` → `7`.

**Kyun ye example?** Isme positive aur negative values mili hain, aur running total kai baar 0 ko paar karta hai. Isme total 3, 0, -3 aur -6 wale stretches hain, to har tarah ka multiple dikhta hai.

**Example 2:** `n = 4, k = 1`, badlaav `7 -3 0 2` → `10`.

**Kyun ye example?** Har poora number 1 ka multiple hai, to jawab saare stretches ki ginti hai, `4 · 5 / 2 = 10`. Ye apne size ke liye sabse bada mumkin jawab hai, aur achha check hai ki hum sach me har stretch ek baar ginte hain.

**Example 3:** `n = 4, k = 10`, badlaav `0 5 -5 7` → `3`.

**Kyun ye example?** `k` har akeli value se bada hai, to stretch tabhi ginta hai jab uska total 0 ho. Ye dikhata hai ki 0 ek multiple hai: akela din 1, din 2 se 3, aur din 1 se 3.

Chalo Example 3 par index 0 se shuru karte hain aur har stretch ko list karte hain, uske start ke hisaab se:

- `l = 1`: totals `0`, `0 + 5 = 5`, `5 - 5 = 0`, `0 + 7 = 7`. 10 ke multiples: 0 aur 0. **Ab tak 2.**
- `l = 2`: totals `5`, `5 - 5 = 0`, `0 + 7 = 7`. Ek aur 0. **Ab tak 3.**
- `l = 3`: totals `-5`, `-5 + 7 = 2`. Koi nahi.
- `l = 4`: total `7`. Koi nahi.

Ginti 3 hai. Dhyaan do humne kaise kiya: har start ke liye, end ke daayein chalte hue, ek running total rakha. Yahi brute force hai.

Observations:

- **Hum size ke hisaab se stretches chhod nahi sakte.** Negative values ke saath lamba stretch chhote se kam total de sakta hai. Koi "bahut bada, ruko" niyam nahi hai, to sliding window yahan nahi lagta.
- **Stretch ka total prefixes ka fark hai.** `pre[0] = 0` aur `pre[i] = a[1] + ... + a[i]` ke saath, `l..r` ka total `pre[r] - pre[l - 1]` hai.
- **"Divisible" ko sirf remainders se matlab hai.** Poore trucks jodne ya hataane se ye nahi badalta ki kuch bacha ya nahi.
- **Jawab jodon ki ginti hai,** to ye lagbhag `n^2 / 2` ho sakta hai. Hume jodon ko list kiye bina ginne ka tareeka chahiye.

### Brute force

Har start aazmao, end ko running total ke saath badhao, aur remainder jaancho.

```
ans = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + a[r]
        if total % k == 0: ans = ans + 1
print ans
```

Ye sahi hai: har stretch `(l, r)` theek ek baar dekha jaata hai, aur `total % k == 0` theek `k` ke multiples par sach hai, negative totals par bhi, kyunki `-6 % 3` har language me 0 hai.

Ye kitna dheema hai? Ye saare `n(n + 1) / 2` stretches dekhta hai. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** jod aur remainders hain. Remainder CPU ke dheeme operations me se ek hai, aur kisi bhi cheez ke 2 · 10^10 me dasiyon second lagte hain. Limit 1 second hai. Chhote tests par ye hamara checker hai, `brute.py`.

Kya prefix array brute force ki madad karega? Wo har stretch ka total running sum ki jagah ek ghataav, `pre[r] - pre[l - 1]`, bana deta hai. Par brute force apne running total ke saath pehle se har stretch par sirf O(1) deta hai. Kharcha total nikaalne me nahi, **stretches ki ginti** me hai, lagbhag 2 · 10^10. Jo bhi tareeka stretches ko ek-ek karke dekhta hai, wo isi number par atak jaata hai. Tez chalne ke liye hume ek operation se kai stretches ginne honge. Agle kadam ka asli lakshya yahi hai: "ye 5 stretches sab chalte hain" kehne ka tareeka, unhe dekhe bina.

Ye dekhna bhi madad karta hai ki hum kaunse jode gin rahe hain. Har stretch prefix positions ka ek joda `(l - 1, r)` hai, `l - 1 < r` ke saath, jo `n + 1` positions `0..n` me se chuna gaya. To brute force asal me "prefix positions ke saare jode jaancho" hai. Jode ginne ka ek standard speed-up hai: agar jode ki shart ko "pehle ki key = doosre ki key" likha ja sake, to hum key ke hisaab se group karke har group ek saath gin sakte hain.

### Optimal

Barbaadi ye hai ki hum har joda `(l, r)` ek-ek karke jaanchte hain, jabki jawab ko sirf ye jaanna hai ki kitne jode chalte hain. Chalo shart ko akele prefixes ki baat me badalte hain.

`l..r` ka total `pre[r] - pre[l - 1]` hai. Fark `k` ka multiple kab hota hai?

Har prefix ko "poore trucks plus remainder" likho: `pre[i] = k · q_i + m_i`, jahan `m_i` 0 aur `k - 1` ke beech hai. Tab

```
pre[r] - pre[l - 1] = k · (q_r - q_(l-1)) + (m_r - m_(l-1))
```

Pehla hissa hamesha `k` ka multiple hai. Doosra hissa, `m_r - m_(l-1)`, `-k` aur `k` ke theek beech hai. Us range me `k` ka akela multiple 0 hai. To:

**`pre[r] - pre[l - 1]` theek tab `k` ka multiple hai jab `pre[r]` aur `pre[l - 1]` ka remainder same ho.**

Poori trick yahi hai. Sawaal "kitne stretches truck-exact hain?" ban jaata hai "prefixes `pre[d]`, `pre[r]` ke, `d < r` ke saath, kitne jode remainder share karte hain?" Yahan `d = l - 1` `0..n - 1` par chalta hai, to `pre[0] = 0` baaki prefixes ki tarah hissa leta hai.

Barabar jode ginna map ka classic kaam hai. `r` ko 1 se `n` tak chalao. Ek map `cnt` rakho jo remainder se le jaaye **kitne pehle ke prefixes** (`pre[0..r - 1]`) ka wo remainder hai. Jab hum remainder `m` ke saath `r` par pahunchte hain, to remainder `m` wala har pehle ka prefix `r` par khatam hone wala ek truck-exact stretch banata hai. To hum jawab me `cnt[m]` jodte hain, aur phir `cnt[m] = cnt[m] + 1` karte hain taaki `pre[r]` uske baad ke dinon ke liye gina jaaye.

Map **`{0: 1}`** se shuru hota hai: kisi bhi din se pehle prefix `pre[0] = 0` maujood hai, remainder 0 ke saath. Ye din 1 se shuru hone wale stretches ke liye hai.

Chalo Example 1 ko `k = 3` ke saath chalate hain. Map `{0: 1}` aur `ans = 0` se shuru hota hai.

- Din 1: `pre = -2`, remainder 1. `cnt[1] = 0`, `ans = 0`. Ab `cnt[1] = 1`.
- Din 2: `pre = 3`, remainder 0. `cnt[0] = 1` (shuruaati prefix), `ans = 1`: din 1 se 2. Ab `cnt[0] = 2`.
- Din 3: `pre = -1`, remainder 2. `cnt[2] = 0`, `ans = 1`. Ab `cnt[2] = 1`.
- Din 4: `pre = 2`, remainder 2. `cnt[2] = 1`, `ans = 2`: akela din 4, `pre[3] = -1` se `pre[4] = 2` tak. Ab `cnt[2] = 2`.
- Din 5: `pre = 3`, remainder 0. `cnt[0] = 2`, `ans = 4`: din 1 se 5 aur din 3 se 5. Ab `cnt[0] = 3`.
- Din 6: `pre = -3`, remainder 0. `cnt[0] = 3`, `ans = 7`: din 1 se 6, din 3 se 6 aur akela din 6. Ab `cnt[0] = 4`.

Jawab 7 hai, upar ki list wale wahi 7 stretches. Har stretch theek ek baar gina gaya, apne aakhri din par.

Chalo Example 3 bhi isi tarah chalate hain, `k = 10` ke saath. Shuruaati 0 ke baad prefixes `0, 5, 0, 7` hain, aur unke remainders wahi numbers hain, kyunki har prefix 0 aur 9 ke beech hai.

- Din 1: remainder 0, `cnt[0] = 1`, `ans = 1` (akela din 1). Ab `cnt[0] = 2`.
- Din 2: remainder 5, `cnt[5] = 0`, `ans = 1`. Ab `cnt[5] = 1`.
- Din 3: remainder 0, `cnt[0] = 2`, `ans = 3` (din 1 se 3 aur din 2 se 3). Ab `cnt[0] = 3`.
- Din 4: remainder 7, `cnt[7] = 0`, `ans = 3`.

Jawab 3 hai, jaise haath se. Aur Example 2, `k = 1` ke saath, extreme case hai: har remainder 0 hai, to din `1, 2, 3, 4` jodte hain aur jawab `10 = 4 · 5 / 2` hai. Aam taur par, agar saare `n + 1` prefixes ek remainder share karein, to loop `1 + 2 + ... + n` jodta hai, jo theek saare stretches ki ginti hai. Ye achha check hai ki loop har stretch ek baar aur sirf ek baar ginta hai.

Doosra check kisi bhi input par chalta hai: din `r` ke baad `cnt` ki values jod kar `r + 1` banti hain, kyunki har prefix `pre[0..r]` theek ek dabbe me baitha hai. Agar tumhare map ki values aise nahi judtin, to koi prefix chhoot gaya ya do baar gina gaya.

Din 3 aur 4 dekho. Prefixes -1 aur 2 hain. Unka fark 3 hai, ek poora truck, aur sach me akele din 4 ka total 3 hai. Ye remainder 2 tabhi share karte hain jab hum -1 ka remainder sahi nikaalein: `-1 = 3 · (-1) + 2`, to remainder 2 hai.

**Is problem ka jaal yahi hai.** C++, Java, C aur JavaScript me `-1 % 3` **-1** hai, 2 nahi. Ye languages quotient ko 0 ki taraf round karti hain, to remainder baayein number ka sign le leta hai. Python minus infinity ki taraf round karta hai, to wahan `-1 % 3` 2 hai. Agar hum C++ me raw `pre % k` ko key banayein, to -1 dabba -1 me jaata hai aur 2 dabba 2 me. Do prefixes jinka fark theek ek truck hai alag dabbon me hain, aur unke beech ka stretch kabhi nahi ginta. Example 1 par raw remainders `0, -2, 0, -1, 2, 0, 0` hain, jo 7 ki jagah 6 dete hain. **Lekin ye galat jawab hai!** Aur ye chupa hua bug hai: ye har us test ko paas karta hai jahan saare prefixes ka sign same ho. Humne Example 1 jaan-boojh kar 0 ke dono taraf wale prefixes ke saath chuna; sirf positive values wala sample bug ko chhupa deta.

Ilaaj hai remainder ko `0..k - 1` me khiskaana:

```
rem = ((pre % k) + k) % k
```

`pre % k` `-(k - 1)` aur `k - 1` ke beech hai. `k` jodne se ye 1 aur `2k - 1` ke beech ho jaata hai, kabhi negative nahi. Aakhri `% k` ise wapas `0..k - 1` me le aata hai. Java me `Math.floorMod(pre, k)` ek call me yahi karta hai.

> **Note:** C++, Java, C aur JavaScript me `a % k` ka sign `a` ke peeche chalta hai. Jab bhi baayan hissa negative ho sakta hai aur tum remainder ko key, index ya comparison me use karte ho, to `((a % k) + k) % k` ya `Math.floorMod` likho. Python ka `%` `k > 0` ke liye pehle se non-negative hai.

Ab baaki galat raaste.

Doosra galat raasta hai shuruaati entry bhool kar khaali map se shuru karna. Tab `pre[0] = 0` kabhi nahi ginta, aur din 1 se shuru hone wala har stretch kho jaata hai. Example 1 par isse din 1 se 2, 1 se 5 aur 1 se 6 hat jaate hain, aur program 4 print karta hai. Seekh: `pre[0]` ek asli prefix hai. Har "prefix map se stretches gino" loop `{0: 1}` se shuru hota hai.

Teesra galat raasta hai `int` counter. Example 2 chhota hai, par `n = 2 · 10^5` aur `k = 1` ke saath wahi idea saare 20,000,100,000 stretches ginta hai. `int` 2,147,483,647 ke baad ghoom jaata hai aur kachra print karta hai, aksar negative number. Hamare map me prefix ko remainder ke roop me chhota rakha ja sakta hai, par jawab ko nahi.

Chautha idea lalchaata hai kyunki `k` array size jaisa dikhta hai: "`cnt` ko length `k` ka array banao". `k` 10^9 tak hone par us array ko 4 GB ya zyada chahiye. Map sirf wahi remainders rakhta hai jo sach me aate hain, zyada se zyada `n + 1`.

**Ye sahi kyun hai?** Jab hum din `r` par pahunchte hain, `cnt[m]` `0..r - 1` me un `d` ki ginti hai jinke liye `pre[d] ≡ m (mod k)`. Remainder wale tark se, ye theek wo starts `l = d + 1` hain jinke liye `l..r` truck-exact hai. To `cnt[m]` jodna theek din `r` par khatam hone wale truck-exact stretches ginta hai. Har stretch ka theek ek aakhri din hai, to `r = 1..n` par jodne se har stretch theek ek baar ginta hai.

**C++: 64-bit prefix aur count, key ke roop me khiskaaya hua remainder.**

```cpp
unordered_map<long long, long long> cnt;
cnt[0] = 1;
long long pre = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long long rem = ((pre % k) + k) % k;
    long long c = cnt[rem];
    ans += c;
    cnt[rem] = c + 1;
}
cout << ans << "\n";
```

Gayab key ke saath `cnt[rem]` 0 insert karke lautata hai, jo naye remainder ke liye theek wahi ginti hai jo hume chahiye. `pre` khud size me 2 · 10^14 se neeche rehta hai, to hum asli prefix rakh kar har din uska remainder le sakte hain.

**Java: `HashMap<Long, Integer>` aur `Math.floorMod`.**

```java
HashMap<Long, Integer> cnt = new HashMap<>();
cnt.put(0L, 1);
long pre = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long rem = Math.floorMod(pre, k);
    int c = cnt.getOrDefault(rem, 0);
    ans += c;
    cnt.put(rem, c + 1);
}
System.out.println(ans);
```

Map ki value `Integer` reh sakti hai, kyunki ek remainder zyada se zyada `n + 1` baar dikhta hai. Sirf `ans` ka `long` hona zaroori hai. Key `Long` hai, to shuruaati entry `0L` hai.

Bina kisi map ke bhi ek tareeka hai: saare `n + 1` remainders nikaalo, unhe **sort** karo, aur `c` barabar remainders ka har group `c(c - 1) / 2` jode deta hai. Ye O(n log n) hai, yahan kaafi tez, aur hamara C solution yahi karta hai, kyunki C me built-in hash map nahi hai. Map wala version O(n) hai aur chalte-chalte stretches ginta hai, jo tab chahiye jab sawaal thoda badle, jaise "sirf kam se kam 2 din ke stretches gino".

## Code likho

Agar remainder wala tark saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya prefix 64-bit hai?
- Kya C++, Java, C aur JavaScript me remainder `0..k - 1` me khiskaaya gaya?
- Kya map `{0: 1}` se shuru hota hai?
- Kya current remainder ki ginti badhaane se pehle jodi gayi?
- Kya jawab 64-bit hai?
- Kya size `k` ka koi array nahi hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs remainder se count tak ke map ke saath dinon par ek baar chalte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, aur prefix (2 · 10^14) aur jawab (lagbhag 2 · 10^10) dono usse kaafi neeche hain. C program `n + 1` remainders sort karke barabar groups ginta hai. Java input `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur ginti ko badhte dekhte hain.

[[visual:truck-dry-run]]

Shuruaati 0 ke baad prefixes ke remainders 1, 0, 2, 2, 0, 0 hain. Har din usi dabbe ke pehle ke prefixes ki ginti jodta hai: 0, 1, 0, 1, 2 aur 3. Kul 7.

**Time complexity:** average me O(n). Har din ek jod, ek remainder, ek map lookup aur ek map update karta hai. `n = 2 · 10^5` ke liye ye lagbhag 10^6 saade steps hain, brute force ke 2 · 10^10 ke muqable. Sorting wala version O(n log n) hai, lagbhag 4 · 10^6 steps.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` alag remainders rakhta hai, `k` chahe jo ho.

Dilchasp observations:

- **Fark ka divisible hona remainders ki barabari hai.** `x - y` theek tab `k` ka multiple hai jab `x mod k = y mod k`. Ye jode ki shart ko key me badal deta hai.
- **Stretches ginna barabar jode ginna ban jaata hai,** aur running map ek pass me barabar jode ginta hai: ginti jodo, phir badhao.
- **`%` ka sign language ka niyam hai, maths nahi.** Python aur maths non-negative remainder par sehmat hain; C++, Java, C aur JavaScript nahi.
- **Jab key ki range bahut badi ho par keys kam aayein, to map array se behtar hai.** `k` 10^9 ho sakta hai, map zyada se zyada `n + 1` keys rakhta hai.
- **`{0: 1}` khaali prefix hai,** is chapter ke har doosre counting problem jaisi wahi shuruaati entry.

Humne kaise test kiya:

- Brute force ne, har stretch jaanch kar, har chhota test jaancha.
- 0 ke dono taraf prefixes wale tests raw negative remainder ko pakadte hain. Sample bhi yahi karta hai.
- Jin tests me poora prefix `k` ka multiple hai, wo khaali shuruaati map ko pakadte hain.
- Saare zero wale tests aur jin tests me har value `k` ka multiple hai, wo jawab ko lagbhag 2 · 10^10 tak le jaate hain aur `int` counter ko pakadte hain.
- 10^9 ke paas ki values ke saath `k = 10^9` seemaayein jaanchta hai, aur `k = 1` jaanchta hai ki har stretch ginta hai.
- `n = 2 · 10^5` wale tests brute force se 20 second se zyada lagwaate hain.

Ek hidden edge test haath se chalaane laayak hai, kyunki wo remainder ke jaal ke liye bana hai: `k = 4` aur badlaav `-1 -1 -1 5 1`. Prefixes `0, -1, -2, -3, 2, 3` hain. Sahi remainders `0, 3, 2, 1, 2, 3` hain: dabbe 3 aur 2 me do-do prefixes hain, to jawab 2 hai (din 2 se 5 total 4 ke saath, aur din 3 se 4 total 4 ke saath). Raw C++ remainders `0, -1, -2, -3, 2, 3` hain, sab alag, to buggy program 0 print karta hai. Dono stretches negative prefix se positive prefix tak jaate hain, aur theek yahin raw `%` ek dabbe ko do me tod deta hai.

Aam galtiyan:

- `pre % k` ko non-negative banaye bina key ke roop me use karna.
- Khaali map se shuru karna.
- Jawab `int` me ginna.
- `cnt[m]` ko jodne se pehle badhaana, jo har din khaali stretch `r + 1..r` gin leta hai.
- Size `k` ka array banane ki koshish.
- Prefix ko `int` me rakhna, taaki uska remainder ghoome hue value se nikle.

Is chapter ke related problems: `longest-divisible-stretch` (wahi remainders, par ginti ki jagah sabse lamba stretch), `equal-odd-even-stretches` (+1/-1 transform ke baad barabar prefixes ke jode gino), aur `xor-target-stretches` (sum ki jagah XOR ke saath wahi counting loop).

Interview follow-ups:

- **Agar `k` chhota ho, maan lo zyada se zyada 10^5?** Tab map ki jagah size `k` ka array chalta hai, aur wo tez hai.
- **Agar aise stretches chahiye jinka total remainder `t` chhode, 0 nahi?** `m` ki jagah remainder `(m - t) mod k` dhoondho: `pre[r] - pre[l - 1] ≡ t` ka matlab `pre[l - 1] ≡ pre[r] - t`.
- **Agar stretch kam se kam 2 din ka hona chahiye?** `pre[r - 2]` ka remainder map me tabhi daalo jab tum din `r` par pahuncho, taaki map me `pre[0..r - 2]` ho.
- **Agar values itni badi hon ki prefix khud 64 bits se overflow ho?** Sirf remainder rakho: `rem = (rem + a[i] mod k) mod k`, jo kabhi `2k` se aage nahi badhta.
- **Agar bahut se sawaal hon, har ek ka alag `k`?** Har sawaal ko apna pass chahiye, kyunki remainders `k` par nirbhar hain.

**Revision card:** `cnt = {0: 1}`; har din `pre += a[i]`, `m = ((pre % k) + k) % k`, `ans += cnt[m]`, `cnt[m]++`. O(n), 64-bit prefix aur jawab. Same remainder ⇔ fark `k` se divisible.

**Fark theek tab `k` se divisible hai jab do numbers ek remainder share karein: to divisible stretches ginna prefixes ke barabar remainders ginna hai, bas har remainder ko pehle non-negative banao.**
