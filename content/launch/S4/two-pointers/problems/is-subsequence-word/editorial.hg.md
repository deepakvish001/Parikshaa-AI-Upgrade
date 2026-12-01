## Samasya

**`t` jodi strings di hain, ek board `s` aur ek shabd `p`. Har jodi ke liye tay karo ki kya `s` ke kuch akshar paint karke chhupane se, `s` ke baaki aksharon ka order rakhte hue, `p` ban sakta hai. Har jodi ke liye YES ya NO print karo.**

```
Input:
3
ganeshtraders
gate
kirana
rain
papad
ppp

Output:
YES
NO
NO
```

`ganeshtraders` se hum `g`, `a`, "traders" ka `t` aur uske baad ka `e` rakhte hain, aur baaki chhupa dete hain: `gate`. `kirana` se `rain` nahi ban sakta: board par ek `r`, ek `a`, ek `i` aur ek `n` hai, par uska akela `i`, `r` se pehle khada hai. `papad` se `ppp` nahi ban sakta: board par sirf 2 letters `p` hain.

## Samasya samjho

Turant code par mat koodo. System se bana plan galti ki jagah kam chhodta hai, to pehle statement ko tukdon me todte hain.

Akshar ko paint karke chhupana usse **delete** karne jaisa hai. Jo akshar hum rakhte hain wo **apne purane order me** rehte hain. To sawaal ye hai: kya hum `s` ki kuch positions, baayein se daayein, chun sakte hain jinke akshar theek `p` banayein? Computer science me ise poochhna kehte hain ki kya **`p`, `s` ka subsequence hai**.

Kahani me 3 niyam chhupe hain, aur har ek zaroori hai:

- **Gaps allowed hain.** Rakhe gaye akshar paas-paas hone zaroori nahi. `ganeshtraders` se `gate` positions 0, 1, 6 aur 10 use karta hai.
- **Order nahi badal sakta.** Hum akshar hila nahi sakte. `jalebi` se `bij` nahi ban sakta, bhale saare 3 akshar wahan hain.
- **Board ka har akshar zyada se zyada ek baar use hota hai.** Board ka 1 paint kiya `p` shabd ke 2 aksharon ki jagah nahi le sakta.

Ek input me `t` boards hain, aur har ek ka jawab apni alag line par dete hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> for each pair (s, p): decide if p is a subsequence of s -> print YES or NO
```

Tareeka abhi nahi pata, par theek pata hai ki "ban sakta hai" ka matlab kya hai.

> **Note:** "Subsequence" aur "substring" milte-julte lagte hain par alag hain. Substring paas-paas ke aksharon ka ek block hai; subsequence akshar chhod sakta hai. Interview me code se pehle batao ki tumhara matlab kya hai, aur `abcde` me `ace` jaisi jodi se check karo: ye subsequence hai, par substring nahi.

### Input ke baare me sawaal

- Kitne boards? **1 se 10^4 tak.**
- Strings kitni lambi? **Har ek kam se kam 1 akshar; saare boards milakar zyada se zyada 3 · 10^5 akshar, saare shabd milakar zyada se zyada 3 · 10^5.** To kul kaam in totals me lagbhag linear hona chahiye.
- Kaunse characters? **Sirf `a` se `z`.** String ke andar space nahi, to har ek ko token ki tarah padh sakte hain.
- Kya shabd board se lamba ho sakta hai? **Haan.** Tab jawab pakka NO hai.
- Kya shabd board ke barabar ho sakta hai? **Haan.** Tab jawab YES hai: kuch mat chhupao.

### Output ke baare me sawaal

- Kya print karna hai? **`YES` ya `NO`, har board ki 1 line, input ke order me.**
- Kya shabd banane ke kai tareeke ho sakte hain? **Haan, par farak nahi padta.** Hum sirf batate hain ki kam se kam 1 tareeka hai ya nahi.

Chhote sawaal, par har ek code badalta hai: "gaps allowed" substring test ko bahar karta hai, "order same" letters ginne ko bahar karta hai, "ek baar use" tay karta hai ki board pointer kaise chale, aur totals batate hain ki kitna tez hona hai.

Ab basic samajh hai. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `ganeshtraders` aur `gate` → YES.

**Kyun ye example?** Jo akshar chahiye wo gaps ke saath bikhre hain, aur `gate` board ka block nahi hai, to ye subsequence aur substring ka fark dikhata hai. Ye neeche ke dry run ka pehla board hai.

**Example 2:** `kirana` aur `rain` → NO.

**Kyun ye example?** `rain` ka har akshar board par hai, aur kaafi copies me. Sirf order fail hota hai. Ye dikhata hai ki letters ginna kaafi nahi.

**Example 3:** `papad` aur `ppp` → NO.

**Kyun ye example?** Shabd 1 akshar ko board se zyada baar dohraata hai. Jo tareeka board ke ek akshar ko do baar kaam karne deta hai wo yahan YES kehta hai.

**Example 4:** `chai` aur `chaii` → NO, aur `dosa` aur `dosa` → YES.

**Kyun ye example?** Ye 2 sire hain: apne board se lamba shabd, aur apne board ke barabar shabd.

Chalo Example 1 par index 0 se shuru karke haath se milaate hain. Hum shabd akshar-akshar padhte hain aur har akshar board par dhoondhte hain, hamesha pichhle use kiye akshar ke **baad**.

- Shabd ko `g` chahiye. Board `g` se shuru hota hai: position 0 use karo.
- Shabd ko `a` chahiye. Position 0 ke baad dekho: position 1 `a` hai. Use karo.
- Shabd ko `t` chahiye. Position 1 ke baad dekho: `n`, `e`, `s`, `h`, phir position 6 par `t`. Use karo.
- Shabd ko `e` chahiye. Position 6 ke baad dekho: `r`, `a`, `d`, phir position 10 par `e`. Use karo.
- Shabd poora: YES.

Ab Example 2, `kirana` aur `rain`:

- Shabd ko `r` chahiye. `k`, `i`, phir position 2 par `r`.
- Shabd ko `a` chahiye. Position 3 `a` hai.
- Shabd ko `i` chahiye. Position 3 ke baad sirf `n` aur `a` hain. Board khatam. NO.

Dekho position 1 wale `i` ke saath kya hua: `r` dhoondhte waqt hum usse aage nikal gaye. Wo use karne ke liye bahut jaldi tha, aur hum uske liye kabhi wapas nahi aate, kyunki shabd ka `i` uske `r` ke baad aana chahiye.

Observations:

- **Hame kabhi peeche dekhne ki zaroorat nahi.** Shabd ka har akshar pichhle ke baad milna chahiye, to board par khoj sirf daayein chalti hai.
- **Sabse pehla mumkin match lena safe hai.** Board ka pehle wala akshar use karna kabhi nuksaan nahi karta: ye baaki shabd ke liye zyada board chhodta hai.
- **Board ka har akshar ek baar paar hota hai.** Kisi akshar ko use karne ya chhodne ke baad hum aage badh jaate hain.
- **Jawab theek tab YES hai jab poora shabd match ho jaaye.**

### Brute force

Definition ek aasan, dheema tareeka deti hai: positions chunne ka **har tareeka** aazmao. `p` ke pehle akshar ke liye, `s` ki har wo position aazmao jisme wo akshar hai; har chunaav ke liye, uske baad wale `s` ke hisse par baaki `p` hal karo.

```
can(a, b):        // can p[b..] be made from s[a..]?
    if b == len(p): return true
    for x = a to len(s) - 1:
        if s[x] == p[b] and can(x + 1, b + 1): return true
    return false
answer = can(0, 0)
```

Ye sahi hai, kyunki ye saare chunaav aazmata hai. Ye kitna dheema hai? Bina yaaddaasht ke ye bahut saare chunaav aazma sakta hai: sirf `a` aksharon wale board aur `b` par khatam hone wale `a` aksharon ke shabd par, ye lagbhag positions chunne ka har tareeka aazmata hai, jo binomial coefficient ki tarah badhta hai. Memo table ke saath bhi `|s| · |p|` states hain aur har ek `s` par loop chalata hai, to lagbhag `|s|^2 · |p|` kadam. 3 · 10^5 aksharon ke board aur shabd ke liye ye kisi bhi limit se bahut aage hai. Hamara `brute.py` theek yahi tareeka memo ke saath hai, aur hum use sirf chhote tests par tez jawab check karne ke liye chalate hain.

> **Note:** "Har chunaav aazmao" achha pehla kadam hai, kyunki ye saabit karta hai ki tum samajhte ho ki sahi jawab kya hai. Phir poochho: "Kya ek chunaav hamesha baaki sabse kam se kam utna achha hai?" Jab aisa ho, aazmana band karo aur bas wahi lo.

### Optimal

Doosra observation hi chaabi hai: **sabse pehla match hamesha kisi bhi baad wale jitna achha hai.** Maan lo `p` banane ka koi tareeka pehle akshar ke liye position `x` use karta hai, jabki us akshar ki sabse pehli position `e < x` hai. `x` ki jagah `e` le lo. Baaki shabd `x` ke baad match hua tha, to wo `e` ke baad bhi hai, aur kuch nahi toot-ta. Ye akshar-akshar dohraao, aur tumhe greedy tareeka milta hai: hamesha pehla fit hone wala akshar lo. To agar koi tareeka hai, to greedy tareeka bhi ek dhoondh leta hai.

Isse milte hain **2 strings par 2 pointers**:

- `i` board `s` par chalta hai. Ye **har** kadam badhta hai, kyunki board ka har akshar ek baar dekha jaata hai aur phir peeche chhoot jaata hai.
- `j` shabd `p` par chalta hai. Ye **sirf tab** badhta hai jab `s[i] == p[j]`, kyunki tab shabd ko chahiye wala akshar mil gaya.

```
for each pair (s, p):
    i = 0, j = 0
    while i < len(s) and j < len(p):
        if s[i] == p[j]: j = j + 1
        i = i + 1
    print YES if j == len(p) else NO
```

Loop tab rukta hai jab board khatam ho ya shabd poora ho. Tab `j` ginta hai ki `p` ke kitne akshar order me mile. YES theek tab jab wo saare hon.

Chalo Example 3, `papad` aur `ppp`, indices ke saath chalate hain:

- `i = 0`: `p` barabar hai `p[0] = p` ke. `j = 1`. `i = 1`.
- `i = 1`: `a`, `p` nahi hai. `i = 2`.
- `i = 2`: `p` barabar hai `p[1]` ke. `j = 2`. `i = 3`.
- `i = 3`: `a`. `i = 4`.
- `i = 4`: `d`. `i = 5`. Board khatam.

`j = 2`, par shabd me 3 akshar hain: NO. Board ka har `p` ek baar use hua, jaisa niyam kehte hain.

Aur Example 4: `chai` aur `chaii` ke liye board `j = 4 < 5` par khatam hota hai, to NO. `dosa` aur `dosa` ke liye har akshar match hota hai, `j = 4 = len(p)`, to YES.

**Ye sahi kyun hai?** Agar loop YES kehta hai, to usne `p` ke akshar order me `s` ki badhti positions par dhoondhe, har ek ek baar use karke: ye ek sahi tareeka hai. Agar koi sahi tareeka hai, to upar wala exchange argument dikhata hai ki greedy ke match us tareeke ki positions par ya unse pehle hain, akshar-akshar, to greedy ka board shabd poora hone se pehle kabhi khatam nahi hota: wo YES kehta hai. To jawab dono taraf se sahi hai.

Ab lubhaane wale galat raaste.

Pehla hai **substring test**: Python me `p in s`, C++ me `s.find(p) != string::npos`. Ye 1 line hai aur sahi lagta hai. Example 1 par ye NO kehta hai. **Lekin ye galat jawab hai!** `gate`, `ganeshtraders` ka block nahi hai, phir bhi ban sakta hai, kyunki akshar chhupane se gaps bante hain. Seekh: library call ki taraf haath badhaane se pehle check karo ki problem kaunsa shabd maangti hai, subsequence ya substring.

Doosra galat raasta hai **board ke 1 akshar ko do baar use karna**. Ise likhne ka ek aam tareeka: shabd ke har akshar `c` ke liye, `i` ko aage badhao jab tak `s[i] != c`, aur agar `i` board se bahar nahi gira, to use mila hua maano. Bug ye hai ki `c` ko position `i` par paane ke baad code uske aage nahi badhta. Shabd ka agla akshar usi `i` se dhoondhna shuru karta hai. Example 3 par saare 3 letters `p` position 0 par "mil" jaate hain, aur ye YES kehta hai. Ilaaj hai har match ke baad 1 `i++`. `a` aur `aa` par bhi bug utna hi saaf hai.

Teesra galat raasta hai **letters ginna**: YES agar board par har akshar kam se kam utni baar hai jitna shabd me. Ye is baat ka test hai ki "kya akshar rearrange karke shabd ban sakta hai", jo koi bhi order allow karta hai. Example 2 dikhata hai ki ye fail hota hai: `kirana` me `rain` ka har akshar hai, par `r`, `a`, `i`, `n` ke order me nahi.

> **Note:** 2 strings par two pointers ke liye tay karo ki match par kaunsa pointer badhta hai aur mismatch par kaunsa. Yahan board pointer hamesha badhta hai aur shabd pointer sirf match par. Loop likhne se pehle ye niyam shabdon me likh lo.

**C++: board par `i`, shabd par `j`.**

```cpp
size_t i = 0, j = 0;
while (i < s.size() && j < p.size()) {
    if (s[i] == p[j]) {
        j++;
    }
    i++;
}
cout << (j == p.size() ? "YES" : "NO") << '\n';
```

Indices `size_t` hain, wahi type jo `s.size()` ka hai, to comparisons me signed aur unsigned nahi milte. Yahan kisi index se kuch ghataaya nahi jaata, to `size_t` underflow nahi ho sakta.

**Java: wahi loop `charAt` ke saath.**

```java
int i = 0, j = 0;
while (i < s.length() && j < p.length()) {
    if (s.charAt(i) == p.charAt(j)) {
        j++;
    }
    i++;
}
out.append(j == p.length() ? "YES" : "NO").append('\n');
```

Har string ko `In` reader se token ki tarah padho, aur saare jawab ek `StringBuilder` me jama karo: 10^4 boards ke saath 10^4 alag prints dheeme honge.

## Code likho

Agar haath wale runs saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `i` har kadam badhta hai, aur `j` sirf match par?
- Kya loop tab rukta hai jab koi bhi string khatam ho?
- Kya faisla `j == len(p)` hai, `i == len(s)` nahi?
- Kya har board ke liye `i` aur `j` 0 par reset hote hain?
- Kya saare `t` jawab print hote hain, har ek apni line par?

[[code-tabs]]

Saare 5 programs `t` boards par loop chalate hain, har board ko 2 pointers se ek baar paar karte hain, aur print se pehle jawab jama karte hain. C `scanf` ko width limit ke saath use karta hai, taaki lamba board uska buffer overflow na kare.

## Jaancho aur seekho

Chalo code ko pehle sample par chalakar dekhte hain ki `j` sirf tab badhta hai jab board wo akshar dikhaye jo shabd ko chahiye.

[[visual:board-dry-run]]

`ganeshtraders` par `j` positions 0, 1, 6 aur 10 par badhta hai, aur 4 tak pahunchta hai: YES. `kirana` par ye `r` aur `a` par badhta hai aur phir board `j = 2` par khatam: NO. `papad` par 2 letters `p` se 3 me se `j = 2`: NO.

**Time complexity:** har board ke liye O(|s| + |p|), kyunki `i` har kadam badhta hai aur loop zyada se zyada `|s|` baar chalta hai. Saare boards par ye O(kul length) hai, yahan zyada se zyada lagbhag 6 · 10^5 kadam.

**Space complexity:** strings ke alawa O(1).

Dilchasp observations:

- **Sabse pehla match kabhi bura nahi.** Isiliye 1 greedy pass har chunaav aazmane ki jagah le leta hai.
- **2 pointers alag niyam se chalte hain.** Board pointer hamesha badhta hai; shabd pointer sirf match par.
- **Match ke baad `i` badhaana hi code me "ek baar use" ka matlab hai.**
- **Order hi anagram check se poora fark hai,** aur gaps hi substring check se poora fark.

Humne kaise test kiya:

- Memo wale brute force ne har chhota test check kiya.
- Jin boards me shabd sirf gaps ke saath fit hota hai, jaise `ganeshtraders` me `gate` aur `abcde` me `ace`, wo substring test ko pakadte hain.
- Jo shabd kisi akshar ko board se zyada dohraate hain, jaise `ppp` aur `papad` ya `aaaaa` aur `aaaa`, wo do baar use hue akshar ko pakadte hain.
- Shuffle kiye shabd, jaise `abcabc` se `cba` aur `jalebi` se `bij`, letters ginne ko pakadte hain.
- Board se lambe shabd, board ke barabar shabd, aur aakhri akshar wala shabd dono sire check karte hain.
- Ek input me 10^4 chhote boards check karte hain ki pointers har baar reset hote hain, aur 3 · 10^5 aksharon ke boards speed check karte hain.

Aam galtiyan:

- Subsequence ki jagah substring test karna.
- Match hue board akshar ke aage na badhna.
- Sirf letters ki ginti milana.
- `j == len(p)` ki jagah `i == len(s)` se jawab dena.
- Agle board ke liye `i` aur `j` reset karna bhoolna.

Is chapter ke related problems: `common-in-two-sorted` (2 sorted lists par 2 pointers, jahan chhoti taraf badhti hai), `two-strings-backspace-compare` (2 strings par 2 pointers, daayein se padhte hue), aur `reverse-vowels-only` (1 string par 2 pointers, dono siron se).

Interview follow-ups:

- **Agar ek board ko kai shabdon se check karna ho?** Har position aur akshar ke liye board par us akshar ki agli position pehle se nikaal lo. Phir har shabd O(|p|) jumps leta hai, board ki length se azaad.
- **Agar rakhi gayi positions print karni hon?** Har baar `j` badhne par `i` likh lo; wo sabse pehli sahi positions hain.
- **Agar 2 strings dono ka subsequence wala sabse lamba shabd chahiye?** Wo longest common subsequence hai, jo dynamic programming se O(|s| · |p|) me hal hota hai, ek baad ka topic.
- **Agar board ka 1 akshar badalne ki bhi chhoot ho?** Chalte waqt 2 states rakho: "abhi tak koi badlaav nahi" aur "badlaav use hua", aur ek mismatch ko badlaav use karne do.
- **Agar board ek stream ho jo store karne ke liye bahut bada ho?** Loop use baayein se daayein ek baar padhta hai, to ye O(1) memory ke saath stream par chalta hai.

**Revision card:** board par `i` har kadam badhta hai; shabd par `j` sirf `s[i] == p[j]` par badhta hai; YES tabhi jab `j == len(p)`. Sabse pehla match hamesha safe hai. Har board ke liye O(|s| + |p|).

**Jab order maayne rakhe aur gaps allowed hon, dono strings ko ek baar chalo: lambi wali poori raftaar se, chhoti wali sirf match hone par.**
