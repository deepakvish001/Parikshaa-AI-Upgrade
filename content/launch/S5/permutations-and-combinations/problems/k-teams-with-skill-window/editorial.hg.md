## Samasya

**Mishra sir ke paas skill points waale `n ≤ 40` khiladi hain. Theek `k ≤ 8` khiladiyon ki wo teams gino jinka skill total `L` se `R` tak ho. Ise sorted skills par ek recursive combination search `countTeams(a, pre, start, need, total, low, high)` se likho, teen checks ke saath jo bekaar branches ko jaldi rok dete hain.**

```text
Input          Output
5 2 100 120    2
10 30 80 40 50
```

Sort karne par skills `10 30 40 50 80` hain. 10 jodon me se do ka total 100 se 120 tak hai: `30 + 80 = 110` aur `40 + 80 = 120`. Joda `50 + 80 = 130` bahut tagda hai, aur `10 + 80 = 90` bahut kamzor.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho "teams chahiye ya sirf kitni?" (sirf kitni) aur "kya main khiladiyon ko sort kar sakta hoon?" (haan, team ek set hai, to kram maayne nahi rakhta). Is samasya ka har check sort karne se hi sambhav hota hai, to ise zor se bolna kaam ka hai.

Statement ko uske **key parts** me todte hain:

- Team **theek** `k` khiladiyon ka ek **set** hai: kram maayne nahi rakhta.
- Khiladi **alag log** hain: barabar skills bhi alag teams banati hain.
- Team ka total **window** `[L, R]` me hona chahiye, dono sire shaamil.
- Hum teams **ginte** hain; print nahi karte.
- `n` 40 tak aur `k` 8 tak hai: `C(40, 8) = 76,904,685` teams ho sakti hain.
- Tests vaada karte hain ki pruned search zyada se zyada 300000 calls karti hai.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
long long countTeams(const vector<long long>& a, const vector<long long>& pre, int start, int need,
                     long long total, long long low, long long high) {
    // base case: need == 0: count 1 if low <= total <= high
    // too few:    fewer than need players left -> 0
    // too weak:   total + strongest `need` left < low -> 0
    // loop i from start to n - need:
    //   too strong: total + weakest `need` from i > high -> break
    //   count += countTeams(..., i + 1, need - 1, total + a[i], ...)
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`a[start..]` se `need` aur khiladi chunne ke wo tareeke gino jinse aakhri total window me aaye.**" Pehli call `countTeams(a, pre, 0, k, 0, L, R)` hai.

### Input ke baare me sawaal

- Kya skills repeat ho sakti hain? **Haan.** Khiladi phir bhi alag hain.
- Kya input sorted hai? **Nahi.** Hum use sort karte hain, jo jawab nahi badalta, kyunki team ek set hai.
- Kya `k`, `n` ke barabar ho sakta hai? **Haan.** Tab ek team hai, sab log.
- Total kitna bada ho sakta hai? Zyada se zyada `8 · 10^6`. Ye `int` me fit hota hai, par hum phir bhi 64-bit sums lete hain.
- "Zyada se zyada 300000 calls" kya vaada karta hai? Ki window kabhi itni chaudi nahi ki 77 million teams me se zyaadatar fit ho jaayein. Agar hoti, to teams ko ek-ek karke **dekhne** waala har method bahut dheema hota.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan.**
- Kya theek `L` ya theek `R` total gina jaata hai? **Haan.**
- Jawab kitna bada hai? Yahan zyada se zyada 300000, kyunki har gini team apni call me khatam hoti hai.
- Ek number? **Haan**, ek line par.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ko haath se gino, aur dekho kaunsi teams jaldi phenki ja sakti thi.

```text
skills 10 30 40 50 80, k = 2, window [100, 120]   ->  2
```

**Kyun ye example?** Ye pehla sample hai, aur ye dono tarah ki bekaar branch dikhata hai. `10` se shuru hone waala har joda bahut kamzor hai, kyunki sabse tagda saathi, 80, bhi sirf 90 deta hai. Aur `50` se shuru hone waala har joda bahut tagda hai, kyunki uske baad ka sabse kamzor saathi, 80, bhi 130 deta hai.

```text
skills 50 60 70 80 90 100, k = 3, window [150, 210]   ->  7
```

**Kyun ye example?** Ye doosra sample hai. Window sabse kamzor team (180) se neeche shuru hoti hai, to "bahut kamzor" check kabhi nahi chalta, aur sirf "bahut tagda" check kaat-ta hai. Ye ye bhi dikhata hai ki jawab teams ginta hai, totals nahi: same total waali do alag teams dono ginti hain.

```text
40 players of skill 1, k = 8, window [1, 7]   ->  0
```

**Kyun ye example?** Har team ka total theek 8 hai, window ke bas upar. Seedhi search kuch na paane ke liye saari `C(40, 8) ≈ 7.7 · 10^7` teams banayegi. "Bahut tagda" check ke saath bilkul pehli call dekh leti hai ki 8 sabse kamzor khiladi hi 8 > 7 dete hain, aur ruk jaati hai.

Kuch observations:

- Sort karne ke baad position `i` se team poori karne ka **sabse kamzor** tareeka agle `need` khiladi lena hai, `a[i] … a[i + need − 1]`. **Sabse tagda** tareeka aakhri `need` khiladi lena hai, `a[n − need] … a[n − 1]`.
- Agar sabse kamzor tareeka bhi `R` paar kar de, to position `i` se kuch fit nahi hota. Aur baad ki kisi position se bhi nahi, kyunki wo khiladi aur bhi tagde hain.
- Agar sabse tagda tareeka bhi `L` se neeche rahe, to is call se kuch bhi fit nahi hota.
- **Prefix sums** ke saath dono seemaon ki keemat ek ghatav hai: `pre[i + need] − pre[i]` aur `pre[n] − pre[n − need]`.

### Brute force

Sabse seedha idea: lesson ki combination search. Start index ke saath khiladi chuno, aur team bharne par total check karo.

```python
def count_all(a, start, need, total):
    if need == 0:
        return 1 if L <= total <= R else 0
    count = 0
    for i in range(start, len(a) - need + 1):
        count += count_all(a, i + 1, need - 1, total + a[i])
    return count
```

Ye sahi hai, aur isme pehle se ek chhota check hai: loop `n − need` par rukta hai, to kabhi aisi team shuru nahi karta jo bhari na ja sake. Par ye **har** team banata hai: window kuch bhi ho, `C(n, k)` leaves. `n = 40` aur `k = 8` ke liye ye lagbhag 77 million leaves aur lagbhag 96 million calls hain. Python me hamare sabse bhaari test par ye lagbhag 10 seconds chalta hai. Hume poori branches kaatni hain.

### Optimal

Hum wahi combination search rakhte hain aur **teen checks** jodte hain. Har check ek sawaal ka jawab deta hai: "kya ye branch abhi bhi window me koi team de sakti hai?" Agar jawab pakka **nahi** hai, to hum ruk jaate hain.

**Check 1: bahut kam khiladi bache.** Agar `n − start < need`, to team nahi bhar sakte. 0 lautao. Loop ki seema `i ≤ n − need` pehle hi pakka karti hai ki hum aisi branch kabhi **shuru** na karein; ye alag check function ke vaade ko har call ke liye sach rakhta hai.

**Check 2: bahut kamzor.** Sabse tagda sambhav finish aakhri `need` khiladi use karta hai. Agar `total + (pre[n] − pre[n − need]) < low`, to is call ka **har** finish `low` se neeche rehta hai. Poori call ke liye 0 lautao. Dhyaan do ki ye seema is par nahi tiki ki hum agla kaunsa khiladi chunte hain; isiliye ye loop se pehle ek baar check hoti hai.

**Check 3: bahut tagda.** Loop me, `a[i]` chunne se pehle, `i` se shuru hone waala sabse kamzor finish dekho: `a[i] … a[i + need − 1]`. Agar `total + (pre[i + need] − pre[i]) > high`, to `a[i]` chunna fit nahi ho sakta. Aur kisi bhi baad ke `j > i` ke liye `j` se sabse kamzor finish kam se kam utna hi tagda hai (list sorted hai), to wo bhi fit nahi ho sakta. To hum loop **break** karte hain, sirf ye `i` skip nahi.

Ye raha poora function, plan ke saath:

- **Vaada.** `count(start, need, total)` `a[start..]` se `need` aur khiladi chunne ke wo tareeke ginta hai jinse aakhri total `[low, high]` me ho.
- **Base case.** `need == 0`: team bhar gayi; agar total window me hai to 1 gino.
- **Kaato.** Bahut kam, ya bahut kamzor: 0 lautao. `i` se bahut tagda: break.
- **Bharosa.** Har allowed `i` ke liye `count(i + 1, need − 1, total + a[i])` par bharosa karo ki wo `a[i]` ke saath aage badhne waali har team ginega, aur jodo.

```python
def count_teams(a, pre, start, need, total, low, high):
    n = len(a)
    if need == 0:
        return 1 if low <= total <= high else 0
    if n - start < need:
        return 0
    if total + pre[n] - pre[n - need] < low:
        return 0
    count = 0
    for i in range(start, n - need + 1):
        if total + pre[i + need] - pre[i] > high:
            break
        count += count_teams(a, pre, i + 1, need - 1, total + a[i], low, high)
    return count
```

Ye sahi kyun hai? Har check sirf wo branches hatata hai jinme **koi** team window me nahi aa sakti, to koi gini jaane waali team nahi khoti. Base case abhi bhi window ko theek check karta hai, to koi galat team nahi gini jaati. Aur har team ek baar gini jaati hai, kyunki start index hume uske khiladi sorted kram me, theek ek tareeke se, chunwata hai.

Ye tez kyun hai? Hamari har call ek adhoori team hai jiska sabse kamzor sambhav finish abhi bhi `high` ke andar hai (check 3 ne andar aane diya). Tests par vaada kehta hai ki aisi zyada se zyada 300000 calls hain. Seedhi search, iske ulat, har adhoori team ke liye call karti hai, `n = 40, k = 8` ke liye lagbhag `9.6 · 10^7`, window kitni bhi patli ho.

Chalo pehle sample par haath se chalate hain: sorted `a = 10 30 40 50 80`, `pre = 0 10 40 80 130 210`, `k = 2`, window `[100, 120]`.

```text
count(start 0, need 2, total 0)
  too weak?  0 + (50 + 80) = 130 >= 100: no
  i=0 (10): weakest finish 10 + 30 = 40 <= 120: go
    count(1, 1, 10)
      too weak?  10 + 80 = 90 < 100: yes -> return 0      (the whole 10-branch at once)
  i=1 (30): weakest finish 30 + 40 = 70 <= 120: go
    count(2, 1, 30)
      too weak?  30 + 80 = 110 >= 100: no
      i=2 (40): 30 + 40 = 70 <= 120: go -> count(3, 0, 70): 70 not in window: 0
      i=3 (50): 30 + 50 = 80: go        -> count(4, 0, 80): 0
      i=4 (80): 30 + 80 = 110: go       -> count(5, 0, 110): in window: 1
  i=2 (40): weakest finish 40 + 50 = 90 <= 120: go
    count(3, 1, 40)
      too weak?  40 + 80 = 120 >= 100: no
      i=3 (50): 90: go -> count(4, 0, 90): 0
      i=4 (80): 120: go -> count(5, 0, 120): 1
  i=3 (50): weakest finish 50 + 80 = 130 > 120: break    (50 + 80 is the only pair left)
returns 0 + 1 + 1 = 2
```

Ab frames kadam dar kadam:

1. Pehli call ko 2 khiladi chahiye. Sabse tagda finish `50 + 80 = 130` hai, kam se kam 100, to call bekaar nahi.
2. `10` chunne par: agli call ko 1 aur chahiye, aur bacha sabse tagda khiladi 80 hai. `10 + 80 = 90 < 100`: **bahut kamzor**, aur call ek bhi saathi try kiye bina 0 lautati hai.
3. `30` chunne par: sabse tagda finish `30 + 80 = 110` theek hai. Call 40, 50 aur 80 ko saathi ki tarah try karti hai. Sirf `110` window me aata hai: 1.
4. `40` chunne par: sabse tagda finish `120`, theek. Saathi 50 aur 80: sirf `120` aata hai: 1.
5. Pehli call me wapas, `i = 3`: yahan se sabse kamzor joda `50 + 80 = 130 > 120` hai: **bahut tagda**, break. Loop waise bhi `i = 3` par rukta (`n − need = 3`), par lambi list par ye break baad ke har khiladi ko ek saath chhod deta.
6. Total 2 hai.

Search ne **9 calls** kiye; seedhi search 15 karti hai (root, 4 pehle choices, 10 poore jode).

> **Note:** "Bahut kamzor" poori call se lautta hai, par "bahut tagda" sirf current call ka loop todta hai. Dono **yahan try karne ko jo bacha hai sab** rokte hain, par alag wajahon se: sabse tagda finish `i` par nahi tika, jabki sabse kamzor finish `i` ke saath badhta hai. Agar tum inhe gadbad karo, to ya to bahut zyada kaatoge (teams khokar) ya bahut kam (time khokar).

Doosre sample ke liye, `50 60 70 80 90 100`, `k = 3` aur window `[150, 210]`, "bahut kamzor" check kabhi nahi chalta (sabse kamzor team, 180, pehle hi 150 se upar hai). "Bahut tagda" check kaam karta hai: `50` aur `70` chunne ke baad position 3 se sabse kamzor teesra khiladi 80 hai, jo 200 deta hai, theek; position 5 se khiladi 100 220 > 210 deta hai, to wo loop break hota hai. `60` aur `80` chunne ke baad `90` bhi 230 deta hai: turant break. Haath se ginte hue: `50 60 70`, `50 60 80`, `50 60 90`, `50 60 100`, `50 70 80`, `50 70 90`, `60 70 80` ke totals 180 se 210 tak hain. Ye 7 hain.

Checks par bharosa karne ka achha tareeka har call ko ek **range** ki tarah sochna hai. Jis call ko `start` position se abhi `need` khiladi chunne hain, wo apne sabse kamzor finish, `total + pre[start + need] − pre[start]`, aur sabse tagde finish, `total + pre[n] − pre[n − need]`, ke beech kisi bhi total par khatam ho sakti hai. Beech ka har number pahunch me nahi, par iske bahar kuch nahi. Window `[L, R]` ek aur range hai. Agar dono ranges nahi chhooti, to call kuch nahi de sakti, aur hum ruk sakte hain. Check 2 hai "call ki range `L` se pehle khatam hoti hai"; check 3, har `i` par, hai "`a[i]` se shuru hone waali branch ki range `R` ke baad shuru hoti hai". Dono surakshit hain kyunki wo sirf us range ke do sire use karte hain jisme har asli finish ka hona pakka hai.

Do chhote tests checks ko unki seemaon par dikhate hain. `2 4 6 8 10`, `k = 2` aur window `[18, 30]` ke saath sirf `8 + 10 = 18` fit hota hai. Pehli call ka sabse tagda finish 18 hai, to wo bahut kamzor nahi; pehle 2, 4 ya 6 chunne par sabse tagde finish 12, 14 aur 16 hain, har ek turant bahut kamzor; 8 chunne par sirf 10 bachta hai, aur `18` ginta hai. Ek ke alawa har branch ek check ke baad mar jaati hai. `1 2 3 4 5 6`, `k = 3` aur window `[6, 6]` ke saath sirf `1 2 3` fit hota hai. 1 phir 2 chunne par sabse kamzor finish 3 hai, total 6: theek; phir 3 liya jaata hai aur ginta hai. 1 phir 3 chunne par sabse kamzor finish `1 + 3 + 4 = 8 > 6` hai: break, aur us loop ka baaki chhoot jaata hai. Upar, pehle 2 chunne par sabse kamzor finish `2 + 3 + 4 = 9 > 6` hai: upar ka loop wahin break hota hai.

Bade tests par checks kitna bachate hain? Hamare kuch tests par call gintiyan ye hain:

```text
test                                          answer     calls (pruned)    calls (plain)
sample 1                                           2            9                 15
40 players of skill 1, k = 8, window [1, 7]        0            1        about 9.6 * 10^7
n = 40, k = 8, our heaviest boundary test     254384      294,037        about 9.6 * 10^7
```

Sabse bhaari test par pruned search lagbhag har call aisi team par lagati hai jo sach me ginti hai, jabki seedhi search har fit hone waali team ke liye lagbhag 300 teams banati hai.

Recursion kitna gehra hai? Har chune khiladi ke liye ek frame plus base: zyada se zyada `k + 1 = 9` frames.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: koi pruning nahi.** Seedhi search sahi aur simple hai, par hamesha `C(n, k)` teams banati hai. `n = 40, k = 8` ke saath ye 77 million leaves hain. **Sabak: search utni hi tez hai jitni branches me wo ghusne se mana karti hai. Har call par poochho, "kya ye abhi bhi kisi tarah chal sakta hai?"**

**Galat mod 2: galat disha me seema.** Koi ek check likhta hai:

```python
if total + pre[n] - pre[n - need] > high:
    return 0
```

Ye padhta hai "agar sabse tagda finish bahut tagda hai, to ruko". Par sabse tagde finish ka bahut tagda hona kamzor finishes ke baare me kuch nahi kehta, jo fit ho sakte hain. Pehle sample me 30 chunne ke baad sabse tagda finish 110 hai, theek; par kuch chune bina pehli call ka sabse tagda finish 130 hai, aur ye galat check poori samasya ke liye 0 lauta deta hai. **Sabak: har seema ko us taraf se jodo jise wo rad kar sakti hai. Sabse tagda finish "bahut kamzor" (`L` se neeche) saabit kar sakta hai; sabse kamzor finish "bahut tagda" (`R` se upar). Kabhi ulta nahi.**

**Galat mod 3: loop me off by one.**

```cpp
for (int i = start; i < n - need; i++)
```

0-based indices ke saath, jo aakhri khiladi abhi bhi team ka baaki hissa shuru kar sakta hai wo `a[n − need]` hai: uske baad baaki choices ke liye theek `need − 1` khiladi hain. `<` likhne se wo chhoot jaata hai, to har wo team kho jaati hai jo kisi level par sabse tagda sambhav khiladi use karti hai. Pehle sample me joda `30 + 80` ko doosre level par `i = 4 = n − 1` chahiye, aur wo gayab ho jaata hai. **Sabak: loop ki seema sabse chhote case par check karo. `need = 1` ke saath loop ko aakhri index, `n − 1`, tak pahunchna chahiye.**

**Galat mod 4: sort bhool jaana.** Dono seemayein maanti hain ki "agle `need` khiladi" bache hue sabse kamzor hain aur "aakhri `need`" sabse tagde. Bina sort ke wo bas kuch khiladi hain, aur checks wo branches kaat dete hain jinme achhi teams hain; `break` bhi galat hai, kyunki baad ka khiladi kamzor ho sakta hai. **Sabak: yahan ki har pruning sorted kram par tiki hai. Pehle sort karo, aur comment me likho ki kis check ko iski zaroorat hai.**

**Galat mod 5: `break` ki jagah `continue`.** Bahut-tagda check me `continue` likhna abhi bhi sahi hai, par ye un khiladiyon ko test karta rehta hai jo sirf aur tagde hain. Iski keemat time hai, jawab nahi. **Sabak: jab list sorted ho aur condition right jaate hue sirf bigadti ho, to sahi shabd `break` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum skills **sort** karte hain aur `pre[0] = 0` ke saath `pre` banate hain? Haan.
- Kya hum `L` aur `R` skills se pehle, usi kram me padhte hain jaise input deta hai? Haan.
- Kya base case `need == 0` hai, jo `low <= total <= high` check karta hai? Haan.
- Kya "bahut kamzor" loop se pehle ek `return 0` hai, `pre[n] − pre[n − need]` use karke? Haan.
- Kya loop `i = start … n − need` chalta hai, shaamil? Haan.
- Kya "bahut tagda" ek `break` hai, `pre[i + need] − pre[i]` use karke? Haan.
- Kya hum `i + 1`, `need − 1` aur `total + a[i]` ke saath recurse karte hain? Haan.
- Kya ginti 64-bit number hai? Haan, aadat se; yahan ye zyada se zyada 300000 hai.
- Kya hum teen seemayein haath se test karte hain: theek `L` total waali team, theek `R` waali, aur aisi team jise bilkul aakhri khiladi use karna hi pade? Haan: inme se har ek upar ka ek galat mod pakadti hai.

Kuch language notes. C++ me `a` aur `pre` `vector<long long>` hain jo `const` reference se jaate hain, to har call me kuch copy nahi hota. Java me `long[]` arrays aur `Arrays.sort`; dhyaan do ki primitive array par `Arrays.sort` yahan theek hai (40 numbers). C me `a` aur `pre` global arrays hain aur function sirf badalti values leta hai, jo calls ko chhota rakhta hai; `qsort` ek chhote comparison function se sort karta hai. JavaScript me totals `2^53` se kaafi neeche rehte hain, to normal numbers exact hain; `sort((x, y) => x - y)` yaad rakho, kyunki default sort numbers ko text ki tarah compare karta hai. Python me `sorted` aur `pre` ke liye ek list hi chahiye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: wo call jo bahut kamzor hai, poori teams jo window se check hoti hain, aur break jab sabse kamzor finish bhi bahut tagda ho.

[[visual:skill-window-dry-run]]

### Time complexity kya hai?

Har call apne checks ke liye `O(1)` kaam karti hai plus har loop iteration ka ek kadam, aur har loop iteration ya to break karta hai ya ek call. To kul kaam calls ki ginti ke anupaat me hai, jise tests zyada se zyada 300000 rakhte hain. Saare inputs ke sabse bure case me, jab zyaadatar teams window me fit hon, calls ki ginti lagbhag adhoori teams ki ginti hai, `O(C(n, k) · k)`, seedhi search jaisi hi: pruning aise jawab ko nahi hara sakti jo khud bahut bada ho. Sort `O(n log n)` aur prefix sums `O(n)` lete hain.

### Space complexity kya hai?

Prefix sums `O(n)` lete hain, aur stack zyada se zyada `k + 1` frames hai: `O(n + k)`.

### Dilchasp observations

- Teen checks wahi idea hain jo "target tak pahuncho" waale combination sums ke break me tha, do taraf ka bana hua: branch abhi kahan tak pahunch sakti hai, uski neeche ki aur upar ki seema.
- Prefix sums har seema ko ek ghatav bana dete hain. Unke bina har check `O(k)` leta, jo `k ≤ 8` ke liye phir bhi theek hai, par ye aadat badi samasyaon par kaam aati hai.
- "Bahut kamzor" seema ek call ke har `i` ke liye same hai, isiliye wo loop se pehle baithti hai. "Bahut tagda" seema `i` ke saath badhti hai, isiliye wo andar baithti hai aur break karti hai.
- Jab poori call window ke **andar** ho (uska sabse kamzor finish kam se kam `L` aur sabse tagda zyada se zyada `R`), to poora karne ka har tareeka ginta hai, aur call ka jawab seedha `C(n − start, need)` hai. Ise chautha niyam bana kar jodne se bahut chaudi windows bhi turant ho jaati hain.
- Agar team ka size free hota (koi bhi size), to ye pichhle chapter ki subset-sum ginti ban jaati, jahan `n = 40` ke liye meet in the middle madad karta hai.
- Checks kabhi nahi dekhte ki **kaunse** khiladi chune gaye, sirf `total`, `start` aur `need`. To same teen values waali do adhoori teams ke neeche same ginti hai. Yahi search ki jagah table se ginne ka darwaza hai, jo tum baad me seekhoge; yahan search kaafi hai kyunki vaada use chhota rakhta hai.

### Aam galtiyan

- Koi pruning nahi, to saari `C(n, k)` teams banti hain.
- "Bahut tagda" test karne ke liye sabse tagda finish, ya "bahut kamzor" ke liye sabse kamzor use karna.
- `i <= n − need` ki jagah `i < n − need`.
- Sort bhool jaana, ya copy sort karke original par search karna.
- Bahut-tagda check me `break` ki jagah `continue` (dheema, galat nahi).
- `pre` me off-by-one: `pre[i]` pehli `i` skills ka jod hona chahiye, to `pre` me `n + 1` entries hain.
- Team tabhi ginna jab `total == L` ya `total == R`, ya window ke sire bahar kar dena.

### Hamare tests kaunse edge cases check karte hain

Window par ya bahar ek khiladi; do ki akeli team; skills `10^6` aur `R = 8 · 10^6` ke saath `k = n = 8`; `k = 1` jahan har khiladi fit hota hai; 40 barabar khiladi jahan koi team fit nahi; saari barabar skills jahan har team fit hoti hai (`C(6, 2) = 15`); har team waali window; sirf sabse tagdi team fit (wo aakhri khiladi use karti hai, off-by-one ka jaal); sirf sabse kamzor team fit; exact total ke saath unsorted input; `k = n`; har team bahut kamzor; patli window ke saath repeat skills; `C(16, 8) = 12870` teams sab fit; aur `n = 40`, `k = 8` waale bade tests, jahan Python me har team banana lagbhag 10 seconds leta hai.

### Interview follow-ups

- "Ginne ki jagah teams print karo." Push aur pop ke saath ek `cur` list rakho; wahi checks lagte hain. Tab output ka size time tay karta hai.
- "Wo team dhoondho jiska total target `T` ke sabse paas ho." `[T − best, T + best]` window ke saath search karo, jab bhi koi paas ki team mile `best` ko chhota karte hue.
- "1 se `k` tak koi bhi team size." Har us call par gino jahan `need` ruk sakta hai, ya har size ke liye search ek baar chalao.
- "`n = 100`, `k = 3`." Sort karo, pehle do khiladi tay karo, aur sahi teesre khiladiyon ki range binary search se dhoondho: `O(n² log n)`.
- "Ye niyam jodo ki do naam waale khiladi dono nahi chune ja sakte." State me ek flag le chalo, ya unme se ek ke saath aur bina gino.
- "Skills negative ho sakti hain (kuch khiladi bojh hain)." Sort karna abhi bhi sabse kamzor aur sabse tagda finish deta hai, to dono checks sahi rehte hain; sirf shuruaati values badalti hain. Jo tootta hai wo har wo shortcut hai jo maanta hai ki totals sirf badhte hain.
- "Same khiladiyon ke liye kai windows `[L, R]` ka jawab do." Zyada se zyada `R` total waali teams gino aur zyada se zyada `L − 1` waali ghatao; har ek sirf bahut-tagda check waali ek taraf ki search hai.

**Reflection ek naye idea ko purane se jodta hai: coin aur order problems me hum ruk jaate the jab chalta total target paar kar leta; yahan hum tab rukte hain jab sabse achha sambhav finish bhi window ko kisi bhi taraf chook jaaye; achhi seema bas is sawaal ka imaandaar jawab hai ki "ye branch abhi zyada se zyada aur kam se kam kya ban sakti hai?".**
