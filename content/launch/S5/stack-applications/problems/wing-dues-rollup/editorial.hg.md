## Samasya

**Students student 1 ke neeche ek tree banate hain. Student apna total (apne paise plus juniors ke totals) tabhi report karta hai jab uske saare juniors report kar chuke hon, aur juniors badhte order me poochhe jaate hain. Recursion ki jagah apne stack se har report order me print karo.**

```text
Input              Output
5                  4 40
1 1 2 2            5 50
10 20 30 40 50     2 110
                   3 30
                   1 150
```

1 ke neeche 2 aur 3 hain, aur 2 ke neeche 4 aur 5. Student 2 ko 4 aur 5 ka intezaar karna hai, to wo `20 + 40 + 50 = 110` report karta hai. Vikram sabse aakhir me report karta hai: `10 + 110 + 30 = 150`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ye hain: "student theek kab report karta hai?" (apne saare juniors ke baad), "juniors kis order me poochhe jaate hain?" (badhte numbers), "total kitna bada ho sakta hai?" (`4 · 10^10`), aur "tree kitna gehra hai?" (`4 · 10^4` tak).

Chalo statement ko uske **key hisson** me todte hain:

- Students student 1 par rooted ek **tree** banate hain.
- Student ki report uske juniors ki reports par nirbhar hai. To juniors ko **pehle khatam** karna hai.
- Juniors **ek-ek karke** sambhale jaate hain, badhte order me, aur har junior ki poori chain agle junior ke shuru hone se pehle khatam hoti hai.
- Ye order, "pehle person ke neeche sab kuch, phir person", **postorder** kehlata hai.
- Output ki har line **do numbers** hai: kaun report karta hai, aur uska total.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<pair<int, long long>> reportOrder(int n, const vector<vector<int>>& kids,
                                         const vector<long long>& dues, const vector<int>& par) {
    // walk the tree in postorder with our own stack
    // when a student finishes, record (student, total) and add the total to his senior
}
```

Har line abhi nahi pata. Par ye pata hai ki do tarah ke pal hain: "junior ko neeche bhejo" aur "student khatam hua".

### Input ke baare me sawaal

- Kya senior ka number uske junior se bada ho sakta hai? **Haan.** Doosre sample me student 4 student 2 ka senior hai.
- Kya kisi student ne 0 jama kiye ho sakte hain? **Haan.**
- Total kitna bada hai? `4 · 10^4` students guna `10^6` rupaye tak, to **`4 · 10^10`**. Ye `2147483647` se upar hai: 64-bit integers lo.
- Tree kitna gehra ho sakta hai? **`n - 1` levels**, ek lambi chain.

### Output ke baare me sawaal

- Kitni lines? **`n`**, har student ki ek.
- Sabse pehle kaun report karta hai? Wo pehla student jiske koi juniors nahi, jahan hum hamesha **sabse chhote** junior ki taraf jaakar pahunchte hain.
- Sabse aakhir me kaun? **Hamesha student 1.**

### Preorder ya postorder?

Is samasya ko ek phone tree se milana madad karta hai jahan har person ko **call** kiya jaata hai. Call tab hoti hai jab tum pehli baar kisi person tak pahunchte ho, uske juniors se pehle: wo preorder hai, hamare pehle sample par `1 2 4 5 3`. Report tab hoti hai jab tum person ko **chhodte** ho, uske juniors ke baad: wo postorder hai, `4 5 2 3 1`. Tree me chalne ka raasta dono me wahi hai; sirf wo pal badalta hai jab hum person ko likhte hain. To is samasya ka plan preorder wala plan hai, plus har student par uske juniors ke baad wapas aane ka tareeka.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5
1 2 3 4
1 1 1 1 1     ->  5 1, 4 2, 3 3, 2 4, 1 5
```

**Kyun ye example?** Ek chain. Sabse gehra student pehle report karta hai, aur har report apne neeche ka sab kuch le kar chalti hai. `4 · 10^4` ki chain par recursive solution `4 · 10^4` calls gehra hai.

```text
6
1 1 1 1 1
6 5 4 3 2 1   ->  2 5, 3 4, 4 3, 5 2, 6 1, 1 21
```

**Kyun ye example?** Ek star. Har junior turant report karta hai, badhte order me, aur Vikram end me sab jod deta hai.

```text
5
3 4 5 1
1 2 3 4 5     ->  2 2, 3 5, 4 9, 5 14, 1 15
```

**Kyun ye example?** Aisi chain jiske numbers girte hain: 1, 5, 4, 3, 2. Student 2 sabse neeche hai aur pehle report karta hai. Order tree tay karta hai, numbers nahi.

Haath se chalane ke liye hum pehla sample lenge: isme ek student hai jise do juniors ka intezaar karna hai, aur ek junior jiske koi juniors nahi.

Kuch observations:

- Niyam likhne ka natural tareeka **recursion** hai: `report(v)` `t = d_v` rakhta hai, har junior `c` ke liye `report(c)` jodta hai, phir `v t` print karta hai aur `t` lautata hai.
- Preorder ke ulat, yahan juniors par calls ke **baad** kaam hai: unke totals jodna aur print karna. To computer ko har adhoore student ke liye yaad rakhna hai ki wo **kahan tak** pahuncha. Call stack ye return address aur loop variable se karta hai.
- Call stack ko badalne ke liye hamare apne stack ko wahi rakhna hai: student **aur** wo kahan tak pahuncha.

### Brute force

Recursion jaisa hai waisa likho:

```python
def report(v):
    t = dues[v]
    for c in kids[v]:
        t += report(c)
    lines.append(f"{v} {t}")
    return t
```

Ye sahi hai aur `O(n)` hai. Samasya, har gehre tree ki tarah, **gehrai** hai. `4 · 10^4` ki chain par Python default me 1000 frames par ruk jaata hai; badhi limit ke saath bhi har frame asli memory leta hai, aur doosre judges crash ho sakte hain. Zyadatar judges par Java ka default stack lagbhag `10^4` frames rakhta hai. C++ is size ko shayad jhel le, par yahi code gehre tree par nahi jhelega.

### Optimal

Hamare stack ka har frame do numbers rakhta hai:

- `v`: student,
- `k`: wo apne kitne juniors **pehle hi sambhaal chuka**.

Hum inhe do parallel stacks `sv` aur `sk` me rakhte hain. Total array `tot` har student ke apne paison se shuru hota hai. Loop **top** frame dekhta hai:

- Agar `k` `v` ke juniors ki ginti se kam hai, to agla junior `kids[v][k]` hai. Frame ka `k` `k + 1` karo (taaki wahi junior do baar na bheja jaaye), aur naya frame `(kids[v][k], 0)` push karo. Ye "call" hai.
- Warna har junior report kar chuka. Frame **pop** karo, `v` aur `tot[v]` **print** karo, aur `tot[v]` ko `v` ke senior ke total me **jodo**. Ye "return" hai.

```python
def report_order(n, kids, dues, par):
    tot = dues[:]
    out = []
    sv, sk = [1], [0]
    while sv:
        v, k = sv[-1], sk[-1]
        if k < len(kids[v]):
            sk[-1] = k + 1
            sv.append(kids[v][k])
            sk.append(0)
        else:
            sv.pop()
            sk.pop()
            out.append((v, tot[v]))
            if v != 1:
                tot[par[v]] += tot[v]
    return out
```

Dhyan do ki junior apna total senior me **usi pal** jodta hai jab wo khatam hota hai. Jab tak senior ka frame pop hota hai, har junior khatam ho chuka, to `tot[senior]` poora hai.

Chalo pehla sample shuru se haath se chalate hain. `kids[1] = [2, 3]`, `kids[2] = [4, 5]`; students 1 se 5 ke liye `tot` `10 20 30 40 50` se shuru hota hai. Har frame `v:k` likha hai, neeche se upar.

```text
top    action                                   frames            tot (1..5)
1:0    send junior 2 down                       1:1 2:0           10 20 30 40 50
2:0    send junior 4 down                       1:1 2:1 4:0       10 20 30 40 50
4:0    no juniors: report 4 40, tot[2] += 40    1:1 2:1           10 60 30 40 50
2:1    send junior 5 down                       1:1 2:2 5:0       10 60 30 40 50
5:0    no juniors: report 5 50, tot[2] += 50    1:1 2:2           10 110 30 40 50
2:2    done: report 2 110, tot[1] += 110        1:1               120 110 30 40 50
1:1    send junior 3 down                       1:2 3:0           120 110 30 40 50
3:0    no juniors: report 3 30, tot[1] += 30    1:2               150 110 30 40 50
1:2    done: report 1 150                       (empty)
```

Reports hain `4 40`, `5 50`, `2 110`, `3 30`, `1 150`, jaisa expected tha.

Frame `2:1` dekho. Jab wo doosri baar top par aata hai, use yaad hai ki junior 4 pehle hi sambhal chuka, to wo agla junior 5 bhejta hai. **Wahi `k` recursion ka "kahan se dobara shuru karo" hai**: recursive code me ye `report(2)` ke andar `for` loop ki position hai.

Ab doosra sample, jahan numbers tree ke peeche nahi chalte. `kids[1] = [3, 4]`, `kids[3] = [6, 7]`, `kids[4] = [2, 5]`, aur students 1 se 7 ke liye `tot` `5 1 2 3 4 6 7` se shuru hota hai. Hum sirf reports aur unka joda hua likhte hain:

```text
frames 1:1 3:1 6:0    6 has no juniors   report 6 6     tot[3] = 2 + 6 = 8
frames 1:1 3:2 7:0    7 has no juniors   report 7 7     tot[3] = 8 + 7 = 15
frames 1:1 3:2        3 is done          report 3 15    tot[1] = 5 + 15 = 20
frames 1:2 4:1 2:0    2 has no juniors   report 2 1     tot[4] = 3 + 1 = 4
frames 1:2 4:2 5:0    5 has no juniors   report 5 4     tot[4] = 4 + 4 = 8
frames 1:2 4:2        4 is done          report 4 8     tot[1] = 20 + 8 = 28
frames 1:2            1 is done          report 1 28
```

Student 2 beech me report karta hai, 3 ki poori wing ke baad, kyunki wo 4 ke neeche baitha hai, aur 4 Vikram ka doosra junior hai. Uska chhota number use pehle nahi laata.

#### Frames aur recursion aamne-saamne

Jab student 5 sambhala ja raha hai us pal recursive version call stack par kya rakhta hai, hamare frames ke saath:

```text
recursion:   report(1), loop at junior 2    report(2), loop at junior 5    report(5)
our stack:   1:1                            2:2                            5:0
```

Har recursive frame hamara ek frame ban jaata hai. Loop ki position `k` ban jaati hai. Local variable `t` `tot[v]` ban jaata hai. "Caller me joda gaya return value" `tot[par[v]] += tot[v]` ban jaata hai. Aur kuch nahi chahiye.

#### Har student theek ek baar, sahi waqt par, report kyun karta hai

1 ke alawa har student ko theek ek baar frame milta hai: jab uske senior ka `k` us tak pahunchta hai. Frame tabhi pop hota hai jab uska `k` juniors ki ginti ke barabar ho, yaani jab har junior ko frame mil chuka **aur** us junior ka frame pop ho chuka (wo hamare upar tha, to use pehle jaana tha). To student tabhi pop hota hai, aur report karta hai, jab uske saare juniors report kar chuke. Aur juniors ko frames `k = 0, 1, 2, …` order me milte hain, jo unke numbers ka badhta order hai.

> **Note:** Samasya `fest-call-chain-order` me saadhe logon ka stack kaafi tha, kyunki har person ka kaam (call milna) uske juniors se **pehle** tha. Yahan kaam **baad** me hai, to frame ko extra `k` chahiye. Ye kisi bhi recursion ko loop me badalne ki general vidhi hai: frame arguments rakhta hai, wo locals jo call ke paar zinda rehne chahiye, aur kahan se dobara shuru karna hai.

#### Frame ko kya nahi chahiye

Frame ko student ka total nahi chahiye: `tot[v]` ek normal array me rehta hai, kyunki har student ka ek hi frame kabhi hota hai. Use senior bhi nahi chahiye: `par[v]` pehle se pata hai. Jab stack par ek saath `4 · 10^4` frames hon, tab frames chhote rakhna maayne rakhta hai. Aam taur par frame ko sirf wahi chahiye jo **har call ke liye alag** ho aur neeche ki calls ke paar **zinda rahe**. Yahan wo bas `k` hai.

### Galat mod jo dekhne layak hain

**Pahunchte hi report karna.** Preorder wala loop copy karo: student pop karo, print karo, uske juniors push karo. Tab har student apne juniors se **pehle** print hota hai, aur uska total sirf uske apne paise hain, kyunki ab tak kisi ne usme joda nahi. Pehle sample par pehli line `1 10` ban jaati hai. **Seekh: jab kaam ko children ke results chahiye, to parent ko stack par rehna chahiye jab tak children chalte hain.**

**`int` totals.** Ek student ke paise `int` me aaram se aate hain. Par total poore subtree ko jodta hai: `4 · 10^4` students, har ek `10^6` tak, matlab `4 · 10^10`, jo 32 bits me ghoom jaata hai. **Seekh: ye poochho ki jod kitna bada ho sakta hai, ye nahi ki har hissa kitna bada hai.**

**Juniors ko aakhri se chalana.** `k` ko aakhri junior se shuru karke neeche jaana ek natural aadat hai, "sabse bada pehle push karo" wala preorder likhne ke baad. Par yahan hum saare juniors ek saath push nahi karte; unhe ek-ek karke bhejte hain, to jis order me unhe chalte hain wahi report ka order hai. Sabse bade se chalne par totals sahi par order galat aata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya frame student aur `k` **dono** rakhta hai? Haan.
- Kya hum junior push karne se **pehle** `k = k + 1` karte hain, taaki junior do baar na bheja jaaye? Haan.
- Kya report frame ke **pop** hone par print hoti hai? Haan.
- Kya `tot[v]` usi pal **senior** me judta hai? Haan, aur student 1 ke liye kabhi nahi, jiska koi senior nahi.
- Kya totals **64-bit** hain? Haan.
- Kya **recursion nahi** hai? Haan.

Hum `sv` aur `sk` ko pairs ke ek array ki jagah do alag arrays me rakhte hain. Dono chalte hain. Saadhe integers ke do arrays C aur Java me aasaan hain, aur banane me bhi aasaan: neeche ka dry run `sv` ko khule frames ki column ki tarah dikhata hai, aur `sk` uske theek bagal me.

Java aur C me dono stacks ek saajhe index ke saath saadhe `int` arrays hain, aur juniors arrays me rakhe jaate hain (Java me `int[][]`, C me har student ka ek block) jo `i = 2, 3, …, n` se bhare jaate hain, to har block pehle se badhte order me hai. JavaScript numbers `2^53` tak exact hain, jo `4 · 10^10` se bahut upar hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye sochne me tha ki frame ko kya yaad rakhna hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: frames ek-ek junior karke neeche jaate hain, aur har report apna total senior me jodti hai.

[[visual:holi-fund-dry-run]]

### Time complexity kya hai?

Har student ko ek push aur ek pop milta hai, aur loop ka har step in dono me se theek ek karta hai. To loop kul `2n` baar chalta hai, aur Time complexity `O(n)` hai.

### Space complexity kya hai?

Frames zyada se zyada `2n` numbers lete hain, juniors ki lists `n - 1`, aur `tot` `n`. To `O(n)`.

### Dilchasp observations

- Frames ka stack, neeche se upar padhne par, hamesha Vikram se sambhale ja rahe student tak ka **raasta** hai. Uski oonchai us student ki gehrai hai.
- To yahan stack **chain** par sabse gehra hota hai, wahi case jo recursion ke liye khatarnak hai. Fark ye hai ki hamara stack heap par rehta hai, jahan `4 · 10^4` frames ek megabyte se kam lete hain.
- Aakhri line hamesha student 1 hai, aur uska total saare `d_i` ka jod hai. Ye tumhare output ka muft check hai.
- Jis student ke koi juniors nahi wo lagaatar do steps me push aur pop hota hai: uska frame neeche bheja jaata hai, `k = 0` ko apne juniors ki ginti ke barabar paata hai, aur turant report karta hai. Star me Vikram ka har junior theek inhi do steps se, ek ke baad ek, guzarta hai.
- Har student ki report uske poore subtree ki reports ke theek baad aati hai, to kisi bhi student ka subtree lines ka ek lagaatar block hai jo usi par **khatam** hota hai.

### Kisi bhi output par jaldi sanity check

Teen baatein jawab ko nazar se jaanchne deti hain. Aakhri line student 1 hai. Aakhri line ka total saare `d_i` ka jod hai. Aur har student apne saare juniors ke **baad** aata hai. Agar teeno me se koi galat ho, to pehle print ka pal dekho, phir senior me jodne ka pal.

### Aam galtiyan

- Preorder ki tarah students ka saadha stack use karna.
- `k` aage badhana bhool jaana, jisse wahi junior baar-baar bheja jaata hai. Tab stack bina ant ke badhta hai, jab tak program ki memory ya time khatam na ho. Agla frame push karne se **pehle** hamesha frame update karo: push ke baad top frame alag hai.
- Junior ka total senior me bahut jaldi jodna, junior ke apne juniors ke khatam hone se pehle.
- `int` totals.
- `4 · 10^4` gehri chain par recursion.

### Tests har galat idea ko kaise pakadte hain

- **Pahunchte hi report** kisi bhi junior wale student par fail hota hai: pehla sample hi ye dikhata hai.
- **`int` totals** `anti` tests par fail hote hain, jahan `4 · 10^4` students ki chain aur broom har ek `10^6` ke paas le kar chalte hain.
- **Sabse bada junior pehle** do ya zyada juniors wale kisi bhi student par fail hota hai, jo dono samples me hain.

### Hamare tests kaunse edge cases jaanchte hain

Do students, number order me aur girte number order me chain, star, poora binary tree, saari raqam 0, chain par sabse badi raqam, `4 · 10^4` ki chains, stars aur brooms, aur bade random trees.

### Interview follow-ups

- "Har student ki **gehrai** bhi print karo." Frame me gehrai bhi push karo.
- "Har total **student order** me print karo." Tab order maayne nahi rakhta, aur ek simple loop chalta hai: students ko aise chalo ki juniors seniors se pehle aayein (jaise preorder ka ulta) aur har total senior me jodo.
- "Wo student dhoondho jiski wing ne sabse zyada jama kiya." Report karte waqt maximum rakho.
- "Sirf un students ko print karo jinka wing total `X` se upar hai." Report ke pal `tot[v]` jaancho. Frame ka logic bilkul nahi badalta, jo dikhata hai ki loop ka "call" hissa aur "return" hissa kitni safai se alag hain.
- "Tree seniors ki jagah edges ki list ke roop me diya hai." Pehle student 1 se stack walk karke har student ka senior dhoondho, phir wahi loop chalao.

**Reflection: frame ek adhoori call ki yaad hai. Jab calls ke baad kuch nahi hota, frame bas ek naam hai; jab kuch hota hai, frame ko ye bhi pata hona chahiye ki kahan se dobara shuru kare. Wo `k` haath se likhna wahi hai jo computer har recursive function me hamare liye karta hai.**
