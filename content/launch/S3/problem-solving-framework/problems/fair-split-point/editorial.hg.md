## Samasya

**Lagaataar `n` dinon ke results diye hain. Unhe pehle `k` din aur aakhri `n - k` din me baanto, `1 ≤ k ≤ n - 1` ke saath, taaki 2 totals jitne ho sake utne paas hon. Sabse chhota gap aur use dene wala pehla `k` print karo.**

```
Input:
6
4 -2 7 -3 1 5

Output:
0 4
```

Pehle 4 din milkar 4 - 2 + 7 - 3 = 6 hain, aur aakhri 2 din milkar 1 + 5 = 6. Gap 0 hai, aur koi chhota `k` wahan nahi pahunchta.

## Samasya samjho

Hum ise Polya ke 4 steps se hal karte hain: **samjho**, **plan**, **chalao**, **peeche mud kar dekho**. Step 1 hai samajhna, aur hum ise dheere karte hain, kyunki is statement me 2 chhote shabd hain jo sab kuch tay karte hain.

Apne shabdon me: Rohan aur Simran ne Pune ke mele me `n` din ek stall chalaya. Din `i` rupees me ek result `a_i` par khatam hua: kamaai, ya negative hone par nuksaan. Wo mele ko 1 jagah se baant-te hain. Rohan pehle `k` din leta hai, Simran baaki. Wo chahte hain ki unke 2 totals jitne ho sake utne paas hon.

Statement ko tod kar dekho:

- **Dono taraf khaali nahi.** `k` 1 se `n - 1` tak chalta hai. Koi bhi 0 din nahi le sakta. Ye pehla chhota shabd hai jo maayne rakhta hai.
- **Results negative ho sakte hain.** Nuksaan total ko neeche laata hai. To lamba hissa hamesha bada total nahi hota.
- **Gap ek size hai.** Hum `|left - right|` compare karte hain: kiske paas zyaada hai, isse fark nahi padta.
- **Tie me pehla split jeet-ta hai.** Agar `k` ki 2 values ek jaisa sabse chhota gap dein, to chhota `k` print karo. Ye doosra chhota shabd hai: "pehla".

Ab limits padho. Polya ke step 1 me data bhi aata hai, sirf sawaal nahi.

- `n` 2 se 80000 tak hai. To 79999 tak splits hain.
- Har `a_i` -10^9 se 10^9 tak hai. 1 value 32-bit `int` me aa jaati hai.
- Kai dinon ka total size me 80000 · 10^9 = 8·10^13 tak ja sakta hai. Ye `int` me nahi aata (2147483647 tak). 10^9 ke 3 din bhi fit nahi hote. Isliye har sum 64-bit `long long` (C++) ya `long` (Java) hai.
- `n · n = 6.4·10^9`. Jo tareeka har split ke liye dono taraf dobara jodta hai, wo lagbhag itna kaam karta hai: 1 second ke liye bahut slow.

Output ke sawaal:

- Kya print karna hai? **1 line, 2 numbers:** sabse chhota gap, phir `k`.
- Kya gap kabhi gayab hota hai? Nahi. Kyunki `n ≥ 2`, kam se kam 1 split hamesha hai.

> **Note:** "Khaali nahi", "pehla" aur limits, sab step 1 ka hissa hain. Aisi problems me zyaadatar galat jawab kisi jaldi me padhe shabd se aate hain, kharaab idea se nahi.

Hal pata nahi, par dhaancha pata hai:

```
read the days -> look at every split point -> keep the best gap and its first k -> print
```

## Hal tak pahuncho

Step 2 hai plan. Hum chhote examples haath se karte hain, edge cases list karte hain, brute force likhte hain, aur phir wo observation dhoondhte hain jo ise tez banaye.

**Example 1:** `4 -2 7 -3 1 5` → `0 4`.

**Kyun ye example?** Ye pehla sample hai. Isme kamaai aur nuksaan dono hain, aur sabse achcha split beech me nahi hai. Chalo saare 5 splits likhte hain. Total 12 hai.

```
k = 1: left  4, right  8, gap 4
k = 2: left  2, right 10, gap 8
k = 3: left  9, right  3, gap 6
k = 4: left  6, right  6, gap 0
k = 5: left  7, right  5, gap 2
```

Sabse chhota gap 0 hai, `k = 4` par. Dekho left total kaise upar neeche hota hai: 4, 2, 9, 6, 7. Nuksaan ise dono taraf hilaata hai, isliye jab left side "aadhe ko paar kare" tab jaldi ruk nahi sakte.

**Example 2:** `5 -5` → `10 1`.

**Kyun ye example?** 2 dinon me sirf 1 legal split hai: Rohan 5 leta hai, Simran -5, gap 10. Par dekho kya hota hai agar hum "khaali nahi" shabd bhool jaayein: Simran ko dono din dene se totals 0 aur 0 hote hain, gap 0. Ye behtar dikhta hai, aur allowed nahi hai. Ye tiny case theek wahi test hai jo galti pakadta hai.

**Example 3:** `1000000000 1000000000 1000000000 1000000000 -1000000000` → `1000000000 1`.

**Kyun ye example?** Total 3·10^9 hai, `int` ki kshamta se pehle hi zyaada. Splits gap 10^9, 10^9, 3·10^9 aur 5·10^9 dete hain, to `k = 1` aur `k = 2` me tie hai. "Pehla" rule `k = 1` chunta hai. 1 example 64-bit sums aur tie rule dono check karta hai.

Step 2 ke edge cases, kisi bhi code se pehle likhe hue:

- `n = 2`: theek 1 split, `k = 1`.
- Saare din 0: har split ka gap 0, aur jawab `0 1`.
- Din 1 par badi kamaai aur din `n` par utna hi nuksaan: har legal split ka gap bahut bada, par khaali side chhota gap degi.
- Zyaadatar nuksaan: totals negative hain, aur gap phir bhi size hai.
- Kai dinon tak 10^9 ke paas results: sums 2147483647 se bahut aage.

### Brute force

Bilkul wahi karo jo statement kehta hai. 1 se `n - 1` tak har `k` ke liye, pehle `k` din aur aakhri `n - k` din shuru se jodo, aur sabse chhote gap wala pehla `k` rakho.

```
best = none
for k = 1 .. n - 1:
    left  = a_1 + ... + a_k
    right = a_(k+1) + ... + a_n
    gap = |left - right|
    if best is none or gap < best: best = gap, best_k = k
print best, best_k
```

Ye saaf taur par sahi hai: ye definition hi hai. Strict `<` tie par pehla `k` rakhta hai. Par har split `n` additions leta hai, to sabse bade test par poora kaam lagbhag `n · n` = 6.4·10^9 additions hai. Python me ye ghanton ka kaam hai. Ise hum sirf step 4 ke checker ki tarah rakhte hain.

Example 1 par barbaadi dekhte hain. `k = 3` ke liye brute force 4, -2 aur 7 jod kar left side 9 banata hai, aur phir -3, 1 aur 5 jod kar right side 3. `k = 4` ke liye wo phir shuru se karta hai: left side ke liye 4, -2, 7 aur -3, phir right side ke liye 1 aur 5. Un 4 left additions me se 3 to 1 step pehle ho chuke the, aur right side ne sirf din -3 khoya. Kaam ko aise kagaz par likhna hi wo tareeka hai jisse pata chalta hai ki kya hataana hai.

### Optimal

Dekho brute force kya dohraata hai. Jab `k` 1 se badhta hai, left side ko theek 1 din milta hai, `a_k`, aur right side wahi din kho deti hai. Baaki sab wahi hai. Phir bhi brute force saare din dobara jodta hai.

2 observations dohraaya hua kaam hata dete hain:

1. **Right side nayi jaankari nahi hai.** `left + right = total`, hamesha. To `right = total - left`, aur gap `|left - (total - left)| = |2 · left - total|` hai. `total` hum ek baar nikaalte hain.
2. **Left side ek chalta hua sum hai.** `k` ka left total `k - 1` ke left total plus `a_k` hai. Is chalti value ko **prefix sum** kehte hain.

To 1 pass kaafi hai:

```
total = sum of all days
pre = 0, best = none
for k = 1 .. n - 1:
    pre = pre + a_k
    gap = |2 * pre - total|
    if best is none or gap < best: best = gap, best_k = k
print best, best_k
```

Ye sahi kyun hai? Har `k` ke liye ye wahi `left` nikaalta hai jo brute force (induction se: step `k` ke baad `pre` `a_1 + ... + a_k` hai), aur wahi `right`, kyunki `right = total - left` bas arithmetic hai. Ye gaps ko usi order me usi strict `<` se compare karta hai. To ye bilkul wahi print karta hai jo brute force, har split par `n` ki jagah 1 addition ke saath.

Example 1 par: total 12, aur `pre` 4, 2, 9, 6, 7 chalta hai. Gaps `|2 · pre - 12|` hain 4, 8, 6, 0, 2. Pehla 0 `k = 4` par hai.

**Galat mod 1: jab left side aadhe ko paar kare, ruk jao.** Sirf kamaai ho to left total chadhta hai, to sabse achcha split wahan hai jahan wo `total / 2` ko paar karta hai, aur wahan ruk sakte ho. Jisne sirf kamaai wale tests chalaye, wo bilkul yahi likhta hai. **Lekin ye galat jawab deta hai!** Example 1 par left side pehli baar aadhe (6) tak `k = 3` par pahunchti hai, jahan wo 9 hai. `k = 2` aur `k = 3` compare karne par `k = 3` par gap 6 milta hai, aur program `6 3` print karta hai. Asli jawab `0 4` hai, jab din 4 par 3 ke nuksaan se left side phir neeche aayi. Nuksaan ke saath har split check karna padta hai.

> **Note:** "Brute force baar baar kya nikaal raha hai?" step 2 ka sabse kaam ka sawaal hai. Yahan jawab tha "har baar lagbhag wahi sum", aur ek chalte sum ne use hata diya.

**Galat mod 2: 1 side ko khaali rehne do.** Loop ko `for k = 0 .. n` likhna "safe rehne ke liye" swabhaavik lagta hai. Ye bhi galat hai. Example 2 par ye `0 0` print karta hai: Rohan ko koi din nahi aur Simran ko dono, totals 0 aur 0. Sirf kamaai ho to khaali side kabhi nahi jeet-ti, kyunki wo gap ko poora total bana deti hai, isliye galti aasaan tests par chhup jaati hai. Nuksaan ke saath wo aasaani se jeet-ti hai: humare tests me din 1 par badi kamaai aur aakhri din utna hi nuksaan hai, jahan khaali side kuch rupees ka gap deti hai aur har legal split lagbhag 2·10^9.

**Galat mod 3: `int` me sums.** Har `a_i` `int` me aata hai, isliye `total` aur `pre` ko bhi `int` me rakhne ka mann karta hai. Example 3 par Java version `1000000000 1` ki jagah `705032704 4` print karta hai: total 3·10^9 wrap ho jaata hai, aur har gap bhi. Mazedaar baat: jis test me har din 10^9 ke paas ho aur sabse achcha gap chhota ho, wahan `int` version kabhi kabhi sahi line print karta hai, kyunki `2 · pre - total` me wrap kat jaata hai. Is par bharosa mat karo. Random tests par wo turant fail hota hai.

**Galat mod 4: brute force hi rakh lo.** Ye har chhota test paas karta hai aur phir `n = 80000` par time se bahar ho jaata hai.

**Galat mod 5: `<` ki jagah `<=`.** Tab baad wala tie pehle wale ko badal deta hai, aur Example 3 `k = 2` print karta hai. Rule pehla kehta hai.

**C++.** `long long` me padho, `total`, `pre` aur `best` ko `long long` rakho, aur `llabs` use karo (`abs` nahi, jo kuch setups par `int` leta hai). `2 * pre` ek `long long` guna `int` hai, to 64 bits me banta hai.

**Java.** Har sum ke liye `long` aur `long` par `Math.abs`. `BufferedReader` aur `StringTokenizer` se padho.

**Python aur JavaScript.** Python integers kabhi overflow nahi hote. JavaScript me har sum 2^53 se neeche rehta hai, to `number` exact hota, par humara reference `BigInt` use karta hai taaki kisi ko check na karna pade.

## Code likho

Step 3 hai plan chalana. Upar ka pseudocode hi program hai. Type karne se pehle sanity checks:

- Kya loop `k = 1 .. n - 1` chalta hai, kabhi 0 nahi aur kabhi `n` nahi?
- Kya `total`, `pre` aur gap 64-bit hain?
- Kya comparison strict `<` hai, taaki tie me pehla `k` jeete?
- Kya `best` "none" (ya -1) se shuru hai, 0 se nahi? 0 se shuru karne par `k = 0` hamesha ke liye ruk jaayega.

Agar plan me kai steps hon, to har ek ko saaf naam wala chhota helper do. Yahan poora plan 1 loop hai, par 1 helper phir bhi code ko plan jaisa padhne layak banata hai: `gap(pre, total)` `|2 · pre - total|` lautaata hai. Jab baad me tum `if gap(pre, total) < best` padhte ho, to idea dikhta hai, arithmetic nahi. Humare references formula inline likhte hain kyunki wo 1 chhoti line hai; contest me dono theek hain. Zaroori ye hai ki code ki har line plan ki 1 line se mile, taaki bug ke chhupne ki jagah na ho.

[[code-tabs]]

C++ code dinon ko `vector<long long>` me padhta hai, unhe `total` me jodta hai, phir chalte `pre` ke saath `k` ko 1 se `n - 1` tak chalata hai. Java code `long[]` ke saath wahi hai. Python code list ek baar banata hai aur wahi loop karta hai. Line `right = total - pre` jawab ke liye zaroori nahi; wo isliye hai taaki neeche ka dry run dono taraf dikha sake.

## Jaancho aur seekho

Step 4 hai peeche mud kar check karna. Pehle code ko sample 1 par chalta dekhte hain.

[[visual:split-dry-run]]

Total 12 hai. `k = 1` par `pre` 4 hai, right side 8 aur gap 4: ab tak sabse achcha. `k = 2` par `pre` 2 aur gap 8, buraa. `k = 3` par `pre` 9 aur gap 6, 4 se buraa. `k = 4` par `pre` 6 aur right side 6: gap 0, naya best. `k = 5` par gap 2, behtar nahi. Program `0 4` print karta hai.

Sabse pehle program ko teeno 3 samples par chalao aur expected outputs se character by character milaao. Paas hone wala sample kam saabit karta hai, par fail hone wala sample turant bata deta hai, aur isme 1 minute lagta hai. Phir step 2 ke edge cases haath se karo:

- `5 -5`: loop ek baar chalta hai, `k = 1`, `pre = 5`, gap `|10 - 0| = 10`. `10 1` print hota hai.
- `0 0 0`: har gap 0 hai. Strict `<` `k = 1` rakhta hai. `0 1` print hota hai.
- Example 3: total 3·10^9. Gaps 10^9, 10^9, 3·10^9, 5·10^9. `1000000000 1` print hota hai.

Phir stress test: bahut saare tiny random tests, brute force tez code ke khilaaf, pehle fark par ruko.

```
for i in $(seq 1 500); do
  echo "$i 7 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Tests me 7 din hain jinke results -10 se 10 tak, isliye tie aur negative totals aksar aate hain. Humara solution saare 500 par brute force se mila. `k = 0 .. n` wala version bilkul pehle seed par fail hua, `-6 8 -8 -2 -7 5 4`. Iska total -6 hai. Sabse achcha legal split `k = 1` hai, gap 6 ke saath. Par khaali left side bhi `|0 - (-6)| = 6` ka gap deti hai, aur kyunki `k = 0` pehle aata hai, us program ne `6 1` ki jagah `6 0` print kiya. Stress test ke bina humein ye exact tie khud sochna padta.

> **Note:** Stress test ke numbers jaan-boojh kar chhote rakho. -10 se 10 ke results me tie aur 0 ke paas totals hamesha aate hain, aur theek inhi cases me off-by-one aur tie rule tootte hain.

**Time complexity:** O(n). Total jodne ke liye 1 pass, splits par 1 pass.

**Space complexity:** Dinon ki list ke liye O(n). (Dinon ko do baar padh kar store karne se bach bhi sakte ho, par list chhoti hai.)

Dilchasp baatein:

- **Ek sum aur uska baaki.** `total` pata ho to right side muft hai: `total - left`.
- **Chalta sum O(n^2) ko O(n) banata hai.** Ye course ka pehla prefix sum hai; ye aksar wapas aayega.
- **Nuksaan tasveer badal dete hain.** Sirf kamaai ho to left total badhta hai, gap ghat kar phir badhta hai, aur khaali side kabhi nahi jeet-ti. Nuksaan ke saath inme se kuch bhi sach nahi, isliye hum har split check karte hain.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya.
- Pehle badi kamaai aur aakhir me utna hi nuksaan wale tests khaali side pakadte hain.
- Zyaadatar 0 wale tests bahut tie banate hain aur "pehla" rule check karte hain.
- 10^9 ke paas results wale tests aur random bade tests `int` sums pakadte hain.
- `n = 80000` wale tests brute force ko rok dete hain.

Aam galtiyan:

- `k` ko 0 ya `n` hone dena.
- `int` sums.
- Tie par `<` ki jagah `<=`.
- Jab left side "aadhe ko paar kare" tab jaldi rukna: nuksaan ke saath wo wapas aa sakti hai.

Is chapter ki related problems: `equalise-by-increments` (total aur minimum ke saath 1 pass) aur `window-of-k-sum` (khisakti window par chalta sum).

Interview follow-ups:

- **Agar har best `k` print karna ho to?** Wahi pass do baar karo: pehle `best` dhoondho, phir har wo `k` print karo jiska gap uske barabar ho.
- **Agar 2 partners kuch din chhod bhi sakein to?** Tab ye alag problem hai (subsets chunna), kahin zyaada mushkil; split point hi is problem ko aasaan rakhta hai.
- **Agar din 1 ke baad 1 aayein aur hum unhe store na kar sakein to?** Gap ko `total` chahiye, jo sirf aakhir me pata chalta hai. To prefix sums aate hi store karo (list jitni hi memory), ya input do baar padho. Total pehle jaane bina koi raasta nahi.
- **Agar bahut saare sawaal hon "din `l..r` ke andar sabse achcha split"?** Prefix sums ek baar banao; har sawaal phir `l..r` par ek pass hai, left side ke liye `pre[k] - pre[l - 1]` use karke.

**Revision card:** khaali nahi wale prefix aur suffix me baanto. `total` pata ho to prefix sum `pre` ka gap `|2 · pre − total|` hai. 1 pass, pehle `k` ke liye strict `<`, 64-bit sums, `k` sirf 1 se `n − 1` tak.

**Jab brute force lagbhag wahi numbers baar baar jode, to chalta sum rakho aur doosri side `total - left` se le lo.**
