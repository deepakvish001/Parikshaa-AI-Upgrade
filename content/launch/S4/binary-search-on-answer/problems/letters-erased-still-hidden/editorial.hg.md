## Samasya

**Ek board `s`, ek shabd `p` aur `r` positions ki list `e[1..r]` di hai jinhe duster isi order me mitata hai; 0 se `r` tak sabse bada `k` dhoondho jiske liye pehle `k` wipes ke baad bhi `p` board se (subsequence ki tarah) padha ja sake. Agar `p` poore board se bhi nahi padha ja sakta, to `-1` print karo.**

```
Input:
namastebharat
mat
10
4 1 6 10 2 9 5 12 3 13

Output:
7
```

Board hai `n a m a s t e b h a r a t`, positions 1 se 13. `mat` padhne ke liye hume akela `m` (position 3) chahiye, phir uske baad ek `a` (position 4, 10 ya 12), phir uske baad ek `t` (position 6 ya 13). Pehle 7 wipes positions 4, 1, 6, 10, 2, 9 aur 5 mitaate hain: 4 wala `a` aur 6 wala `t` chale gaye, par `m` 3, `a` 12 aur `t` 13 abhi bhi hain. Wipe 8 position 12 mitata hai, `m` ke baad ka aakhri `a`. To 7 wipes ke baad `mat` padha ja sakta hai, aur 8 ke baad nahi: jawab 7 hai.

## Samasya samjho

Turant code par mat koodo. Ye ⭐ stretch problem hai: program chhota hai, par statement me 5 chhote niyam hain, aur har ek par phisalne ki jagah hai. Chalo ise 1 tukda ek baar me padhte hain.

- **"Padhna" matlab subsequence.** `p` board se padha ja sakta hai jab hum kuch letters rakh kar, baaki chhod kar, left se right theek `p` paa sakein. Rakhe letters door door ho sakte hain, par unka order tay hai, aur board ka har letter zyada se zyada ek baar use hota hai.
- **Wipes ka ek order hai.** Wipe 1 position `e[1]` mitata hai, wipe 2 `e[2]`, aur aise hi. "Pehle `k` wipes ke baad" ka matlab hai `e[1], ..., e[k]` ke letters gaye aur baaki har letter abhi bhi hai.
- **Kuch nahi hilta.** Mita hua letter khaali jagah chhodta hai, isliye position 12 hamesha **original** board ka 12th letter hai. **Ye zaroori hai**: agar tum program me string se letters delete karoge, to baad ki positions khisak jaayengi aur galat letters ki taraf ishaara karengi.
- **`k` 0 se `r` tak chalta hai.** `k = 0` poora board hai. `k = r` ka matlab list ka har wipe ho chuka. List board se chhoti ho sakti hai (`r ≤ n`), isliye saare `r` wipes ke baad bhi kuch letters bache ho sakte hain.
- **Ho sakta hai jawab na ho.** Agar `p` poore board se nahi padha ja sakta, to koi `k` nahi chalta, aur hum `-1` print karte hain. Ye tab hota hai jab `p` me aisa letter ho jo `s` me nahi, jab order galat ho (`chai` se `chia`), ya jab `p` `s` se lamba ho.

> **Note:** Interview me wo 2 sawaal poochho jinka jawab ye statement deta hai: "kya positions original string ki hain ya pichhle removals ke baad wali string ki?" aur "agar shabd hai hi nahi to?" Jis version me positions khisakti hain wo alag problem hai; jo version vaada karta hai ki `p` hamesha hai, usme `-1` nahi hota. Yahan positions kabhi nahi khisakti, aur `-1` ek asli output hai.

Program ki shakal:

```
read s, p, r and the r positions
find the largest k in 0..r such that p is a subsequence of s after the first k wipes
print it, or -1 if there is none
```

### Input ke baare me sawaal

- Board kitna lamba hai? **`10^5` letters tak.**
- Shabd kitna lamba hai? **`10^5` letters tak, aur ye board se lamba ho sakta hai.** Tab jawab `-1` hai.
- Kitne wipes? **1 se `|s|` tak.** Har position zyada se zyada ek baar mitti hai, kyunki saare `e[i]` alag hain.
- Kaunse letters? **Sirf `a` se `z`.** Koi space nahi, isliye strings tokens ki tarah padhi ja sakti hain.
- Kya positions 1-based hain? **Haan,** 1 se `|s|` tak, original board par.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer: wipes ki ginti `k`, ya `-1`.**
- Kya jawab `r` ho sakta hai? **Haan,** jab `p` list ke har wipe ke baad bachta hai (sample 3).
- Kya ye 0 ho sakta hai? **Haan,** jab `p` poore board se padha ja sakta hai par pehla hi wipe use tod deta hai.
- Kya ye unique hai? **Haan,** ye ek property wala sabse bada `k` hai, isliye 1 number hai.

Ye sawaal chhote hain, par code tay karte hain. Board aur wipes ki ginti dono ke liye "`10^5` tak" batata hai ki ek check kitna kharcha kar sakta hai. "Kuch nahi hilta" batata hai ki mite letter ko kaise darshaayein. "`-1`" aur "`r`" jawab ke wo 2 sire batate hain jahan tak search ko pahunchna hai.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain. Neeche ka har idea inhi par jaancha jaayega.

**Example 1:** Sample 1, `namastebharat`, `mat`, wipes `4 1 6 10 2 9 5 12 3 13` → `7`.

**Kyun ye example?** Shabd padha jaata rehta hai, par wipes ke saath **alag letters** se: pehle `m 3, a 4, t 6`, phir, jab 4 aur 6 chale gaye, `m 3, a 10, t 13`, phir `m 3, a 12, t 13`. Jo bhi idea shuru me shabd ki 1 copy tay kar deta hai, wo yahan fail hoga.

**Example 2:** Sample 2, `chai`, `chia`, wipes `1 4` → `-1`.

**Kyun ye example?** Board me shabd ka har letter hai, par galat order me: `i` `a` ke baad aata hai. Isliye shabd pehle wipe se pehle bhi nahi padha ja sakta. Ye `-1` wala niyam jaanchta hai.

**Example 3:** Sample 3, `dabbawala`, `dal`, wipes `2 4 6` → `3`.

**Kyun ye example?** 3 wipes un letters ko chhod dete hain jo shabd ko chahiye (`d` 1, `a` 5, `l` 8). Jawab khud `r` hai, range ka bilkul upar. Jo search kabhi `k = r` nahi aazmati, wo galat hoti hai.

**Example 4:** `xaby`, `ab`, wipes `1 3` → `1`.

**Kyun ye example?** Wipe 2 position 3, yaani `b`, mitata hai, isliye 2 wipes ke baad koi `b` nahi aur jawab 1 hai. Par jo program string se letters delete karta hai, wo wipe 1 ke baad `aby` dekhta hai, phir uska 3rd letter, `y`, delete karta hai, aur `ab` bacha rehta hai: wo 2 jawab deta hai. Ye dikhata hai ki positions tay kyun rehni chahiye.

**Example 5:** `abab`, `ab`, wipes `1 2 3` → `2`.

**Kyun ye example?** Wipe 1 ke baad board `_ b a b` hai aur shabd `a 3, b 4` se padha jaata hai. Wipe 2 ke baad `_ _ a b`, abhi bhi padhne layak. Wipe 3 ke baad `_ _ _ b`: koi `a` nahi, isliye jawab 2 hai. Shabd baad wali copy par chala jaata hai, aur sirf aakhri wipe use todta hai.

Chalo Example 1 haath se karte hain, shuru se. Pehle har position ke liye likhte hain ki **kaunsa wipe use mitata hai**. Wipe 1 position 4 mitata hai, to position 4 ko 1 milta hai; wipe 2 position 1 mitata hai, to position 1 ko 2; aur aise hi. Positions 7, 8 aur 11 kabhi nahi mitti; unhe hum `r + 1 = 11` dete hain, "har wipe ke baad".

```
position:   1  2  3  4  5  6  7  8  9 10 11 12 13
letter:     n  a  m  a  s  t  e  b  h  a  r  a  t
wiped at:   2  5  9  1  7  3 11 11  6  4 11  8 10
```

`k` wipes ke baad ek letter board par theek tab hai jab uska "wiped at" number **`k` se zyada** ho. Ab hum kisi bhi `k` ko board ki 1 walk me jaanch sakte hain:

- `k = 5`: jin letters ka number 5 se zyada hai wo positions 3, 7, 8, 9, 11, 12, 13 par hain: `m e b h r a t`. `mat` padhna: `m` 3 par, agla `a` 12 par, agla `t` 13 par. **Yes.**
- `k = 7`: positions 3, 7, 8, 11, 12, 13: `m e b r a t`. `m` 3, `a` 12, `t` 13. **Yes.**
- `k = 8`: positions 3, 7, 8, 11, 13: `m e b r t`. `m` ke baad koi `a` nahi. **No.**

To 7 chalta hai aur 8 nahi. Aur agar 8 nahi chalta, to koi bada `k` nahi chal sakta, kyunki zyada wipes sirf aur letters hataate hain. Jawab 7 hai.

Observations:

- **1 `k` ke liye sawaal aasaan hai.** "Kya `k` wipes ke baad `p` board ka subsequence hai?" board ki 1 walk hai.
- **Jawab aise jaate hain yes, yes, ..., yes, no, no, ..., no.** Jab ek wipe shabd tod deta hai, baad ke wipes letters wapas nahi la sakte.
- **Hume aakhri "yes" chahiye.** Ye chapter ki "last true" search hai, `k` par 0 se `r` tak.
- **"Wiped at" numbers har check ko swatantra banate hain.** Hume wipes dobara chalaane ki zaroorat nahi; bas har letter ka number `k` se compare karte hain.
- **Alag `k` ke liye shabd alag letters use kar sakta hai.** Example 1 me jo `a` use hota hai wo 4 se 10 se 12 par jaata hai. Check ko har `k` ke liye phir se dhoondhna hoga.

### Ek galat mod: string se letters delete karo

Sabse natural simulation ye hai: string lo, aur har wipe ke liye us position ka character delete karo. Ise Example 4 par chalao: `xaby` se position 1 delete karne par `aby` bachta hai; `aby` se position 3 delete karne par `y` hatta hai aur `ab` bachta hai. Shabd abhi bhi hai, isliye program **`2` print karta hai. Par ye galat jawab hai!** Jawab `1` hai: wipe 2 original position 3 wale `b` ke liye tha.

**Seekh: jab positions original data ki hon, data ko kabhi mat khisakao.** Mite letter ko delete karne ki jagah mark karo (khaali jagah, flag, ya time stamp se).

### Doosra galat mod: shabd ki 1 copy tay karo aur uske tootne ka intezaar karo

"Poore board par shabd kahan padha jaata hai wo dhoondho, phir jawab wo pehla wipe hai jo un letters me se 1 ko chhoota hai, minus 1." Example 1 par `mat` ki sabse pehli copy `m 3, a 4, t 6` hai, aur wipe 1 hi position 4 mita deta hai. Program **`0` print karta hai. Par ye galat jawab hai!** Jawab `7` hai, kyunki shabd 10 ya 12 wale `a` aur 13 wale `t` par ja sakta hai.

**Seekh: check har `k` ke liye dobara karna hoga.** Kaunse letters use hote hain ye is par nirbhar hai ki kaunse letters bache hain.

### Teesra galat mod: maan lo shabd hamesha hai

Is problem ke kai versions vaada karte hain ki `p` poore board se padha ja sakta hai, aur jisne unme se 1 dekha hai wo learner `ans = 0` likh kar `1..r` par search karta hai. Ise Example 2 par chalao: search ko kabhi "yes" nahi milta, aur program **`0` print karta hai. Par ye galat jawab hai!** Jawab `-1` hai.

**Seekh: wo padho jo statement vaada karta hai, wo nahi jo milta julta problem vaada karta tha.** Yahan "agar `p` pehle wipe se pehle bhi nahi padha ja sakta, to `-1` print karo" output ka hissa hai.

### Chautha galat mod: `hi = r - 1`

Kuch learners ko lagta hai ki "duster saare `r` letters mita kar shabd nahi chhod sakta", aur wo `hi = r - 1` rakhte hain. Ise Example 3 par chalao: 2 tak har `k` "yes" hai, search 2 par rukti hai, aur program **`2` print karta hai. Par ye galat jawab hai!** Jawab `3` hai.

**Seekh: `hi` wo sabse badi value honi chahiye jo jawab ho sakti hai.** Statement `k = r` allow karta hai, aur list board se chhoti ho sakti hai, isliye `k = r` "yes" ho sakta hai.

### Paanchva galat mod: wipe `k` ka letter rakh lo

"Wiped at" numbers ke saath check ek letter tab rakhta hai jab uska number `k` se zyada ho. `>= k` likhne par wo letter bhi rakh liya jaata hai jise wipe `k` ne abhi mitaya hai. Ise Example 1 par `k = 8` ke saath chalao: position 12 ka number 8 hai, isliye `>=` uska `a` rakh leta hai, aur shabd `m 3, a 12, t 13` "abhi bhi hai". Program **`8` print karta hai. Par ye galat jawab hai!** Jawab `7` hai.

**Seekh: "`k` wipes ke baad" theek wipes 1 se `k` hataata hai.** Number `k` wala letter gaya; sirf `k + 1` aur upar ke numbers bache hain. Comparison ko sabse chhote case par jaancho: 1 wipe ke baad number 1 wala letter jaana chahiye.

### Brute force

Sabse seedha sahi program wipes 1 ek karke karta hai aur har ek ke baad jaanchta hai:

```
if p is not a subsequence of s: print -1, stop
ans = 0
for t in 1..r:
    erase the letter at position e[t]        # leave a gap, do not shift
    if p is not a subsequence of the board: stop
    ans = t
print ans
```

Ye sahi hai: ye shabdashah kahani follow karta hai. Shabd todne wala pehla wipe loop rok deta hai, aur `ans` me usse pehle ke wipes ki ginti hai.

Ye kitna dheema hai? 1 subsequence check poore board par chalta hai: `10^5` steps tak. Loop `r = 10^5` baar tak chal sakta hai, jab shabd lagbhag har wipe ke baad bachta hai. Ye lagbhag **`10^10` steps** hai. Hamara C++ version bade tests par 10 seconds se zyada chalta hai, 1 second ki limit ke saamne. "Time stamps ke saath `k = 0, 1, 2, ...` aazmao" wala version bhi utna hi leta hai: wo bhi har `k` ke liye 1 poora check hai.

**Test ki shakal tay karti hai ki brute force kitna dheema hai.** Agar koi shuruaati wipe shabd ko chhoo le, to jawab chhota hai aur brute force kuch checks ke baad ruk jaata hai. Ye sirf tab dheema hai jab jawab bada ho aur har check board ka zyadatar hissa padhe: poore board par faila lamba shabd, aur aisi wipe list jo pehle baaki letters mitaye. Isliye bade tests theek aise bane hain: shabd aakhri position tak faile letters use karta hai, aur wipes pehle bina use hue letters lete hain. Sirf random tests dheeme program ko pass hone dete.

1 wipe ke baad subsequence check ko "undo" ya "update" karne ka koi sasta tarika nahi: ek akela wipe board ke ant tak badal sakta hai ki shabd ki kaunsi copy use hoti hai, jaisa Example 1 dikhata hai. Isliye har check tez karne ki jagah hum **kam checks** karte hain.

### Optimal

**Decision question.** 1 number `k` ke liye poochho:

> **Pehle `k` wipes ke baad kya `p` abhi bhi board se padha ja sakta hai?**

Ise `hidden(k)` kaho. Hume `0..r` me sabse bada `k` chahiye jiske liye `hidden(k)` true ho.

**Ye monotone hai.** Agar `hidden(k)` true hai, to `hidden(k - 1)` true hai. Seedhe shabdon me proof: `k - 1` wipes ke baad wale board me wo har letter hai jo `k` wipes ke baad wale board me hai, plus 1 aur (wipe `k` ka letter). Agar tum chhote board se `p` padh sakte ho, to bade se bhi bilkul wahi letters use karke padh sakte ho, aur extra wale ko ignore kar sakte ho. To jab `k` 0 se `r` tak chalta hai, jawab aise dikhte hain `yes, ..., yes, no, ..., no`. Ho sakta hai sab "yes" hon (Example 3), ho sakta hai sab "no" (Example 2).

Example 1 ke saare 11 jawab ye rahe, `k = 0` se `k = 10` tak:

```
k:          0   1   2   3   4   5   6   7   8   9  10
hidden(k):  yes yes yes yes yes yes yes yes no  no  no
```

Switch 7 aur 8 ke beech hai. Wipe 8 12 wala `a` mitata hai, `m` ke baad ka aakhri `a`; wipes 9 aur 10 `m` aur `t` mitaate hain, par tab tak shabd ja chuka hai. Switch ke baad kuch bhi "no" ko wapas "yes" nahi bana sakta.

**`lo` aur `hi` chunna.** Jawab wipes ki ginti hai, isliye kam se kam 0 aur zyada se zyada `r` hai.

- `lo = 0`: poora board. Ye sabse chhoti value hai jo jawab ho sakti hai.
- `hi = r`: list ka har wipe ho chuka. Ye sabse badi value hai jo jawab ho sakti hai, aur sach me jawab ho sakti hai, jaisa Example 3 dikhata hai.

Yahan koi bhi sira "pakka true" nahi, aur yahi is problem ka khaas hissa hai. Hum `ans = -1` se shuru karte hain. Agar `hidden(0)` false hai, to monotonicity se har `hidden(k)` false hai; search kabhi "yes" record nahi karti, aur `ans` `-1` hi rehta hai, theek wahi output jo statement chahta hai. Agar `hidden(r)` true hai, to search `lo` ko upar le jaati rehti hai aur `ans = r` par khatam hoti hai. Dono special cases bina kisi extra `if` ke template se nikal aate hain.

Search chapter ka "last true" template hai:

```
lo = 0, hi = r, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if hidden(mid):
        ans = mid, lo = mid + 1      # mid wipes are fine; try more
    else:
        hi = mid - 1                 # too many wipes
print ans
```

Ye zyada se zyada `floor(log2(r + 1)) + 1` checks karti hai: **`r = 10^5` ke liye 17**.

**Check, hissa 1: board par kaun bacha hai.** Search se pehle 1 array banao: `when[i]` us wipe ka number hai jo position `i` mitata hai, ya `r + 1` agar koi wipe use nahi chhoota.

```
when[i] = r + 1 for every position i
for t in 1..r: when[e[t]] = t
```

`k` wipes ke baad letter `i` board par **theek tab hai jab `when[i] > k`**. To check kabhi wipes dobara nahi chalata; bas numbers compare karta hai. `when` banana O(n + r) hai, ek baar.

**Check, hissa 2: kya `p` subsequence hai?** Board par left se right chalo, `p` me ek pointer `j` ke saath. Har bache letter par, agar wo `p[j]` ke barabar hai, to `j` aage badhao. Agar `j` `p` ke ant tak pahunch jaaye, to shabd hai.

```
j = 0
for i in 0..n-1:
    if when[i] > k and s[i] == p[j]:
        j = j + 1
        if j == |p|: return yes
return no
```

**Sabse pehla match lena surakshit kyun hai?** Ye greedy niyam `p` ke har letter ko pehle milne wale sahi letter se match karta hai. Maan lo `p` padhne ka koi tarika hai, positions `q1 < q2 < ... < qm` use karke. `p[1]` ka greedy match ek position `g1 ≤ q1` par hai, kyunki wo pehla `p[1]` leta hai jo dikhta hai, aur `q1` ek candidate hai. Phir greedy `g1` ke baad `p[2]` dhoondhta hai, aur `q2 > q1 ≥ g1` abhi bhi aage hai, isliye uska match `g2 ≤ q2` hai. Aise hi chalte hue, har greedy match doosre tarike ki matching position par ya usse pehle hai, isliye greedy ka board doosre tarike se pehle khatam nahi hota. To agar koi tarika hai, greedy ek dhoondh leta hai. Aur agar greedy ek dhoondhta hai, to tarika hai. To greedy check bilkul sahi hai.

**Example 5 par greedy, 1 wipe ke baad.** Board hai `_ b a b` (position 1 mita hai), shabd `ab` hai, aur `j` 0 se shuru hota hai, `a` ka intezaar karte hue. Position 1 gaya: skip. Position 2 `b` hai, par hum `a` ka intezaar kar rahe hain: skip. Position 3 `a` hai: match, `j = 1`, ab hum `b` ka intezaar karte hain. Position 4 `b` hai: match, `j = 2 = |p|`: yes. Greedy ne 2 wala `b` skip kiya kyunki wo bahut jaldi aaya, aur pehla `a` liya jo le saka. 3 wipes ke baad board `_ _ _ b` hai: walk ko kabhi `a` nahi dikhta, `j` 0 hi rehta hai, aur jawab no hai.

**Check ka asli kharcha.** Shabd poora hote hi walk jaldi ruk jaati hai, isliye "yes" `n` steps se bahut sasta ho sakta hai: agar shabd chhota hai aur uske letters aam hain, to walk kuch darjan letters ke baad khatam hoti hai. "No" hamesha poora board padhta hai. To sabse bura case aisa shabd hai jise lagbhag poora board chahiye, aur bade tests yahi use karte hain. Har case me ek check zyada se zyada `n` steps hai, aur analysis wahi had use karta hai.

Check board ki 1 walk hai, **O(n)**, zyada se zyada `10^5` steps. Aur agar `p` board se lamba hai, to walk `p` ke ant tak pahunche bina khatam ho jaati hai, aur jawab "no" hai: koi special case nahi chahiye.

Chalo poori search Example 1 par chalaate hain. `r = 10`, `lo = 0`, `hi = 10`, `ans = -1`.

1. `mid = 5`. `when > 5` wale letters: `m e b h r a t`. `mat` hai. Yes: `ans = 5`, `lo = 6`.
2. `mid = 6 + (10 - 6) / 2 = 8`. `when > 8` wale letters: `m e b r t`. `m` ke baad koi `a` nahi. No: `hi = 7`.
3. `mid = 6 + (7 - 6) / 2 = 6`. `when > 6` wale letters: positions 3, 5, 7, 8, 11, 12, 13: `m s e b r a t`. Yes: `ans = 6`, `lo = 7`.
4. `mid = 7`. `when > 7` wale letters: `m e b r a t`. Yes: `ans = 7`, `lo = 8`.

Ab `lo = 8 > hi = 7`, aur search `ans = 7` par khatam hoti hai. Brute force ke 8 dobara chalaaye wipes ki jagah 4 checks. `10^5` letters ke board par ye `10^5` tak ki jagah 17 checks hain.

Aur Example 2, jahan jawab `-1` hai: `lo = 0`, `hi = 2`. `mid = 1`: board `_ h a i` se `chia` nahi banta. No: `hi = 0`. `mid = 0`: poore board `c h a i` se bhi `chia` nahi banta (`c h a` ke baad hume `i` phir `a` chahiye, aur `i` ke baad koi `a` nahi). No: `hi = -1`. Loop khatam, aur `ans` abhi bhi `-1` hai. Sahi.

Aur Example 3, jahan jawab `r` hai: `lo = 0`, `hi = 3`. `mid = 1`: yes, `lo = 2`. `mid = 2`: yes, `lo = 3`. `mid = 3`: board `d _ b _ a _ a l a` se abhi bhi `d a l` banta hai. Yes: `ans = 3`, `lo = 4`. Loop `ans = 3` par khatam. Kyunki `hi` `r` se shuru hua, upar tak pahunchna mumkin tha.

**Ye raha program ka core C++ me.** `s`, `p` aur `when` globals hain taaki check unhe padh sake.

```cpp
bool hidden(int k) {
    size_t j = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (when[i] > k && s[i] == p[j]) {
            j++;
            if (j == p.size()) return true;
        }
    }
    return false;
}

// in main, after reading s, p and r:
when.assign(s.size(), r + 1);
for (int t = 1; t <= r; t++) {
    int pos;
    cin >> pos;
    when[pos - 1] = t;
}
int lo = 0, hi = r, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (hidden(mid)) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
cout << ans << '\n';
```

**Aur Java me.**

```java
static boolean hidden(int k) {
    int j = 0;
    for (int i = 0; i < s.length(); i++) {
        if (when[i] > k && s.charAt(i) == p.charAt(j)) {
            j++;
            if (j == p.length()) return true;
        }
    }
    return false;
}

// in main, after reading s, p and r:
when = new int[s.length()];
Arrays.fill(when, r + 1);
for (int t = 1; t <= r; t++) when[in.nextInt() - 1] = t;
int lo = 0, hi = r, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (hidden(mid)) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
System.out.println(ans);
```

Code 0-based hai: statement ki position `pos` index `pos - 1` hai. Check `p[j]` sirf tab padhta hai jab `j < |p|`, kyunki `j` ke `|p|` tak pahunchte hi wo return kar deta hai. Yahan saare numbers zyada se zyada `10^5 + 1` hain, isliye har jagah `int` kaafi hai.

> **Note:** Array `when` yaad rakhne layak trick hai: **events ke order ko har item ke time stamp me badlo.** Tab "`k` events ke baad ki halat" bas "wo items jinka stamp `k` se zyada hai" hai, aur tum events dobara chalaaye bina kisi bhi `k` ko dekh sakte ho. Yahi binary search ke har check ko swatantra banata hai. (Template par ek baat: yahi search half-open likhi ja sakti hai, `while (lo < hi)` aur upar wale middle ke saath; ye chapter closed form rakhta hai, isliye `ans = -1` wali shuruaat "koi jawab nahi" case ko muft me sambhaal leti hai.)

**Ye kitna kaam hai?** `when` banana: lagbhag `2 · 10^5` steps. Zyada se zyada 17 checks, har ek zyada se zyada `10^5` steps: lagbhag `1.7 · 10^6`. Brute force ke `10^10` ke saamne.

## Code likho

Agar decision question, time stamps aur greedy check saaf hain, to code chhota hai. Pehle sanity checks:

- Kya hum pehle `when` ko `r + 1` se bharte hain, phir `t = 1..r` ke liye `when[e[t] - 1] = t` set karte hain?
- Kya check letter sirf tab rakhta hai jab `when[i] > k` (sakhti se zyada)?
- Kya hum `lo = 0`, `hi = r` par search karte hain, shuru me `ans = -1` ke saath?
- "Yes" par `ans = mid; lo = mid + 1`; "no" par `hi = mid - 1`?
- Kya check `p` ka poora match hote hi "yes" return karta hai, aur `p` ke ant ke aage kabhi nahi padhta?
- Kya board se lamba shabd bina crash ke "no" deta hai?
- Kya sample 1 `7`, sample 2 `-1`, aur sample 3 `3` deta hai?

**Padhne ke baare me.** Board aur shabd letters ke akele tokens hain, isliye `cin >> s`, `in.next()` aur `split()` sab unhe padh lete hain. Wipe list 1 line par `10^5` tak numbers hai: Java me `In` class apne `StringTokenizer` ke saath use tez padhti hai; Python me `sys.stdin.buffer.read().split()` ek baar.

**Wipes ki numbering ke baare me.** Code wipes ko 1 se number karta hai, isliye wipe `t = 1..r` ke liye `when[i] = t`, aur "`k` wipes ke baad" `when[i] > k` rakhta hai. Agar tum 0 se number karna pasand karo (`t = 0..r-1` ke liye `when[i] = t`), to wipe `t` pehle `k` wipes me tab hota hai jab `t < k`, aur test `when[i] >= k` ban jaata hai, kabhi na mite letters ke liye `r` (`r + 1` nahi). Dono sahi hain; unhe milana paanchva galat mod hai. 1 chuno aur `k = 1` par jaancho: theek letter `e[1]` jaana chahiye.

**`-1` ke baare me.** Code me alag se "kya `p` poore board par hai?" wala step nahi. `ans = -1` aur `lo = 0` ye kaam karte hain: agar `hidden(0)` false hai, to search jo bhi `mid` aazmati hai wo "no" hai, `hi` girta rehta hai, aur `ans` kabhi nahi badalta. Speed ke liye tum pehle ek check jod sakte ho, par template pehle se sahi output deta hai.

**Check ki speed ke baare me.** Check `10^5` tak letters par 17 baar chalta hai, isliye uska andar ka loop thoda maayne rakhta hai. Java me `s.charAt(i)` kaafi tez hai; `toCharArray()` thoda aur tez hoga. Python me saada loop hamare sabse bade tests par lagbhag 0.2 seconds leta hai; ye limit se bahut neeche hai.

**Har version kya karta hai.** Saare 5 versions `when` ek baar banate hain, `0..r` par wahi "last true" search chalaate hain, aur check me wahi greedy walk use karte hain. C strings ko `scanf("%100000s")` se fixed buffers me padhta hai. JavaScript character codes compare karta hai.

**Ise brute force ke against test karo.** Ek stress loop jisme 2 ya 3 letters ke alphabet se 1 se 12 letters ke boards (taaki shabd ki kai copies hon), random shabd jo kabhi kabhi hain hi nahi, aur 1 se `|s|` tak har lambai ki random wipe lists hon, search ko wipe-by-wipe simulation se compare karta hai. Chhote alphabets shabd ko baar baar copy badalne par majboor karte hain, jo theek "1 copy tay karo" idea ko todta hai; board se gayab letter wale shabd `-1` jaanchte hain; shabd ke letters chhodne wali wipe lists `ans = r` jaanchti hain.

[[code-tabs]]

Saare 5 versions time stamps `when` ek baar banate hain, `p` ko padhne layak rakhne wale aakhri `k` ki binary search karte hain, aur har `k` ko board ki 1 greedy walk se jaanchte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur har check dekhte hain.

[[visual:duster-wipes-dry-run]]

Search `k = 5` (yes), `8` (no: `m` ke baad ka aakhri `a` gaya), `6` (yes) aur `7` (yes) aazmati hai. Aakhri "yes" 7 hai. Har check 13 letters par ek baar chalta hai; wipes kabhi dobara nahi chalte.

**Time complexity:** `when` banane me O(n + r), plus har check O(n), gunaa `floor(log2(r + 1)) + 1` checks: kul O(n · log r), zyada se zyada lagbhag `17 · 10^5 = 1.7 · 10^6` steps. Ye chapter ka niyam hai, log(range) × check, range `0..r` ke saath.

**Space complexity:** `when` ke liye O(n), plus strings.

Dilchasp observations:

- **Jawab ek ginti hai, aur check haan/na.** Is chapter ke zyadatar problems size ya speed dhoondhte hain; yahan hum events ki ginti dhoondhte hain. Wahi template lagta hai kyunki "zyada events" check ko sirf mushkil banate hain.
- **Monotonicity "hataana sirf hataata hai" se aati hai.** Yahan ka har tark is baat par tika hai ki zyada wipes ke baad wala board kam wipes ke baad wale board ke andar hai.
- **Time stamps dobara chalaane se behtar hain.** `when[i] > k` "`k` wipes ke baad ka board" ko har letter par 1 comparison bana deta hai.
- **Greedy subsequence check exact hai.** "Aage raho" wale tark se, sabse pehla match kabhi nuksaan nahi karta.
- **`lo = 0` ke saath `ans = -1` "koi jawab nahi" ko muft me sambhaalta hai.** Agar poora board bhi fail ho, to search kabhi "yes" record nahi karti.
- **`hi` aakhri allowed value hai, `r`, andaaza nahi.** Jawab range ke bilkul upar baith sakta hai.

Humne ise kaise test kiya:

- Brute force (1 wipe karo aur dobara jaancho) ne har chhota test jaancha.
- Board par na hone wale letter wale shabd, board se lambe shabd, aur galat order wale letters (sample 2) `-1` jaanchte hain aur `ans = 0` pakadte hain.
- Shabd ke letters chhodne wali wipe lists (sample 3, shabd `a` ke saath `aaaa`) jawab `r` banati hain aur `hi = r - 1` pakadti hain.
- `xaby` test un programs ko pakadta hai jo letters delete karke positions khisakate hain.
- 2 ya 3 letters wale boards, jahan shabd kai wipes ke baad copy badalta hai, "1 copy tay karo" ideas pakadte hain; lagbhag har test `when[i] >= k` pakadta hai.
- `10^5` letters ke boards jinka jawab `10^5` ke paas hai, aise shabdon ke saath jinhe lagbhag poora board chahiye, 1-wipe-ek-baar wale scan ko 3 seconds se zyada chalaate hain.

Aam galtiyan:

- String se letters delete karna, jisse baad ki positions galat letters ki taraf ishaara karti hain.
- Poore board par mili shabd ki copy tay karna aur kisi wipe ke use chhoone ka intezaar karna.
- Jab shabd poore board par nahi hai tab `-1` ki jagah 0 print karna.
- `0..r - 1` par search karna, jisse `k = r` kabhi nahi aazmaya jaata.
- `when[i] >= k` likhna (ya wipes ko 0 se number karke `> k` se compare karna), jo 1 wipe se chookta hai.
- `j` ke `|p|` tak pahunchne ke baad `p[j]` padhna (C++ me `p[p.size()]` chhupa hua `'\0'` hai, jo sanyog se nuksaan nahi karta; Java me `charAt` exception deta hai).
- Har check ke liye wipes 1 se `k` dobara chala kar board banana: sahi hai, par har check par extra kaam aur memory hai, jabki time stamps "kya letter `i` abhi bhi hai?" ka jawab 1 comparison me dete hain.

Is chapter ke related problems: `marigold-garlands-by-day` (wahi "har item ka time stamp" idea, wipes ki jagah dinon ke saath, "first true" ki tarah dhoondha gaya), `mango-eating-speed-for-guests` (O(n) check wali basic search) aur `kth-in-sorted-price-grid` (match karne ki jagah ginne wala check). Pichhle chapter se, `is-subsequence-word` theek wahi greedy check hai jo yahan use hua.

Interview follow-ups:

- **Agar wipes 1 ek karke aayein, aur har ek ke baad batana ho ki "abhi bhi padha ja sakta hai" ya nahi?** Tab jawab ek akela switch point hai, isliye poori list par binary search offline abhi bhi chalti hai. Online, greedy match rakho aur use pehli mitti matched position se dobara karo; sabse bure case me wo bhi har wipe par O(n) hai.
- **Agar same board aur same wipes ke liye kai shabd `p1, ..., pq` hon?** Har shabd ke liye 1 search: O(q · n · log r). Poore board ke liye ek baar bani "`i` ke baad letter `c` ki agli position" wali table seedhe madad nahi karti, kyunki mite letters use har `k` ke liye badal dete hain.
- **Agar hume chunna ho ki shabd bachaane ke liye kaunse letters mitaayein (koi bhi `k`)?** Tab sabse achha hai shabd ki 1 copy rakho aur baaki sab mita do: `n - |p|` letters, agar shabd hai. Diya gaya order hi hamare problem ko search banata hai.
- **Kaunsa wipe shabd todta hai?** Agar `ans < r`, to wo wipe `ans + 1` hai, position `e[ans + 1]` par. Example 1 me wo wipe 8 hai, position 12, `m` ke baad ka aakhri `a`. Agar `ans = r`, to list ka koi wipe use nahi todta; agar `ans = -1`, to shabd kabhi tha hi nahi.
- **Kya binary search se bacha ja sakta hai?** Haan: jawab shabd ki saari copies me se, us copy ke use kiye sabse chhote time stamp ka sabse bada, minus 1 hai. Aisa greedy jo sabse bade chhote stamp wali copy banaye mumkin hai, par 17 saade checks se sahi karna kahin zyada mushkil hai.
- **Agar kuch steps letter mitaane ki jagah board par wapas likh dein?** Tab "zyada steps" ka matlab "kam letters" nahi rehta, jawab yes, no, yes ja sakte hain, aur binary search valid nahi rehti. Tumhe simulate karna hoga. Template uthaane se pehle hamesha poochho ki kya events check ko sirf mushkil hi banate hain.

**Revision card:** decision "kya pehle `k` wipes ke baad `p` padha ja sakta hai?"; zyada wipes sirf letters hataate hain, isliye ye yes...yes, no...no hai; `[0, r]` par "last true", shuru me `ans = -1` (poora board bhi fail ho to `-1` print hota hai, aur kuch na toote to `r` tak pahunchta hai); time stamps `when[i]`, letter rakho jab `when[i] > k`; greedy sabse pehla match wala check; O(n · log r).

**Jab koi sawaal har event ke saath mushkil hota jaata hai, to har item ko uske event ka time do aur events ki ginti par binary search karo: har check 1 pal dekhta hai, aur log(range) checks wo aakhri pal dhoondh lete hain jo abhi bhi chalta hai.**
