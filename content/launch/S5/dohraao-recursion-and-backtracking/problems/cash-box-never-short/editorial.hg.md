## Samasya

**Ek cash box `c` rupees ke saath khulta hai. `n` cash entries (positive aaya, negative gaya) di hain; amounts ki un alag lists ko gino, kisi bhi kram me, jo cash ko kabhi 0 se neeche na le jaayein. Barabar amounts alag nahi pehchaane jaate. Saath me dictionary order me pehli aisi list bhi print karo.**

```text
Input        Output
3 0          2
5 -3 -2      5 -3 -2
```

Box khaali khulta hai, to 5 ki sale pehle aani chahiye. Phir -3 aur -2 kisi bhi kram me aa sakte hain. Isse 2 lists banti hain, aur `5 -3 -2` `5 -2 -3` se pehle aati hai.

## Samasya samjho

Seedhe code par mat koodo. Ye revision ki samasya hai, to isme module ke do ideas mile hain. Ek repeats ke saath cheezon ko **arrange** karne ka hai. Doosra branches ko jaldi **kaatne** ka hai. Statement dono me se kisi ka naam nahi leta.

> **Note:** Code se pehle likh lo ki do jawab "same" kab hain. Yahan wo do kram jo amounts ki same list dete hain, ek hi jawab hain. Wahi ek vaakya aadha design tay kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Box `c ≥ 0` rupees se shuru hota hai.
- `n` **entries** hain, har ek non-zero amount. Positive matlab cash aaya, negative matlab cash gaya.
- Hum **saari** entries ko kisi kram me lagate hain.
- Ek kram **sambhav** hai agar har entry ke baad cash **kam se kam 0** ho. Theek 0 chalta hai.
- Do kram **same** hain jab unki amount-lists barabar hon. Do barabar amounts ko badalne se kuch nahi badalta.
- Hum sambhav lists ki **ginti** print karte hain, aur dictionary order me **pehli** (numbers ko numbers ki tarah compare karke, to negatives pehle aate hain).
- Agar ginti 0 hai, to sirf `0` print karte hain.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long countOrders(const vector<int>& a, int c) {
    // return the number of different lists of amounts that never take the cash below 0
    // and remember the first such list in dictionary order
}
```

Abhi body nahi pata. Par input (amounts aur `c`), output (ek ginti aur shayad ek list) aur unke types pata hain.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab ek list hai, aur wo tabhi sambhav hai jab `c + a_1 ≥ 0`.
- Kya amounts repeat ho sakte hain? **Haan, bahut.** Yahi samasya ka dil hai.
- Kya box khaali shuru ho sakta hai? **Haan**, `c = 0`. Tab pehli entry sale honi chahiye.
- Kya har entry payment ho sakti hai? **Haan.** Tab jawab is par depend karta hai ki `c` un sab ko cover karta hai ya nahi.
- Kya koi amount kabhi 0 hota hai? **Nahi.**

### Numbers ke baare me sawaal

- Ginti kitni badi ho sakti hai? Zyada se zyada kul alag lists jitni, jise statement `2 · 10^5` par rokta hai. `int` kaafi hai.
- Cash kitna bada ho sakta hai? `10^4 + 16 · 1000 = 26000`. Chhota.
- `2 · 10^5` lists wala vaada kyun? Kyunki jo search har sambhav list dekhti hai, use khatam hone ka mauka milna chahiye. 16 alag amounts ke saath `16! ≈ 2 · 10^13` lists hoti, aur koi program unhe ek-ek karke gin bhi nahi sakta. Vaada hi unhe list karna mumkin banata hai.

### Output ke baare me sawaal

- Do lines? **Haan**, jab ginti kam se kam 1 ho. Warna sirf ek line, `0`.
- Numbers se dictionary order? **Haan**: `-10` `-2` se pehle aata hai, aur `-2` `5` se pehle.

> **Note:** Vaada box ke niyam se **pehle** ki lists ke baare me hai. Niyam sirf lists hatata hai, to jo search hum likhenge wo kabhi `2 · 10^5` se zyada lists nahi dhoondhti, aur kaatne ke saath aksar bahut kam.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Hum kram ko left se right bharte hain, ek position ek baar me. Har position par ek amount chunte hain jo abhi use nahi hua. Ye permutations chapter ka permutation tree hai. Ye pehle sample, `[5, -3, -2]` aur `c = 0`, ka tree hai, jahan har box chune gaye amount ke baad ka cash dikhata hai:

```text
                           start (cash 0)
             -3 /              | -2              \ 5
        (cash -3)           (cash -2)           (cash 5)
         SHORT               SHORT           -3 /      \ -2
                                         (cash 2)     (cash 3)
                                          -2 |          | -3
                                         (cash 0)     (cash 0)
                                          leaf         leaf
```

Do branches turant mar jaati hain: khaali box se payment se shuru karna use short kar deta hai. 5 ke neeche dono payments ke dono kram bach jaate hain. To jawab 2 hai.

Plan likhne se pehle teen examples dekhte hain.

```text
n = 1, c = 7, a = [-7]   ->  1, list -7
```

**Kyun ye example?** Cash **theek** 0 par khatam hota hai. Statement kehta hai ye chalta hai. Jo solution `>= 0` ki jagah `balance + v > 0` jaanchta hai, wo yahan 0 print karta hai.

```text
n = 4, c = 10, a = [-10, 20, -10, -10]   ->  2, list -10 20 -10 -10
```

**Kyun ye example?** Teen barabar payments. Agar hum kram **position** se banayein, to har list `3! = 6` baar aati hai, aur hum 12 ginte. Lists is se tay hoti hain ki 20 kahan hai: pehle ya doosre chalta hai, teesre ya aakhir me nahi. Ye hamara doosra sample hai.

```text
n = 4, c = 0, a = [-3, 1, 1, 1]   ->  1, list 1 1 1 -3
```

**Kyun ye example?** 3 ke payment ko apne pehle teeno sales chahiye. Akeli list use aakhir me rakhti hai, aur wo box khaali kar deti hai. Ye dikhata hai ki ek branch kuch der theek reh kar bhi baad me mar sakti hai, to kaatna usi pal hona chahiye jab cash girne wala ho, pehle nahi.

Kuch observations:

- **Observation 1:** branch short hai ya nahi, ye sirf ab tak rakhe amounts par depend karta hai: ye `c` plus unka jod hai. Baad me rakha kuch bhi pehle ho chuke short pal ko mita nahi sakta. To jaise hi cash 0 se neeche jaane wala ho, neeche ki poori branch bekaar hai aur kaati ja sakti hai.
- **Observation 2:** do barabar amounts aapas me badle ja sakte hain. Agar kisi position par hum "ek 10" ek baar aazmate hain, to usi position par "doosra 10" aazmana bilkul wahi subtree dobara ugata hai.
- **Observation 3:** agar har position par amounts ko **badhte** kram me aazmayein, to tree lists ke dictionary order me chalta hai, to pehli poori list jo milti hai wahi sabse chhoti hai.

### Brute force

Sabse seedha sahi idea: entries ke saare kram banao, set se repeats hatao, aur har list ko left se right jaancho.

```python
good = []
for order in set(permutations(a)):
    balance = c
    ok = True
    for v in order:
        balance += v
        if balance < 0:
            ok = False
            break
    if ok:
        good.append(order)
```

Ye sahi hai. Par `permutations` set ke repeats phenkne se pehle, **position se**, `n!` tuples banata hai. `n = 16` ke liye ye `16! ≈ 2 · 10^13` tuples hain. Jab jawab chhota ho tab bhi, jaise 16 amounts jinme 15 barabar hain, brute force phir bhi sab par chalta hai. **Seekh: duplicates ko aakhir me hatana unhe banane jitna hi mehenga hai. Unhe kabhi banana hi nahi chahiye.**

Ek zyada samajhdaar dikhne wala version box ki jaanch recursion ke andar rakhta hai par phir bhi kram position se banata hai aur repeats aakhir me hatata hai. Wo short branches kaatta hai, par 15 barabar sales aur ek payment ke saath lagbhag kuch bhi short nahi, aur har list ke peeche phir bhi `15!` position-kram hain. Wahi hamara `TLE` wrong solution hai.

### Optimal

Do badlaav dono samasyaon ko ek saath theek karte hain.

**Badlaav 1: positions nahi, values chuno.** Entries ko group karo: `vals` **alag** amounts badhte kram me hain, aur `left[j]` `vals[j]` ki abhi na rakhi gayi copies ki ginti. Har position par alag values par loop chalao, aur value `j` tabhi use karo jab `left[j] > 0`. Har alag value har position par ek baar aazmai jaati hai, to amounts ki har list **theek ek baar** banti hai.

**Badlaav 2: short branches kaato.** Value `v` rakhne se pehle `balance + v ≥ 0` jaancho. Agar nahi, to is position par `v` chhodo. Observation 1 ke hisaab se us branch ke neeche kuch kaam nahi kar sakta.

```python
def build(balance):
    if len(path) == n:
        count += 1
        if not first:
            first.extend(path)
        return
    for j in range(len(vals)):
        if left[j] == 0:
            continue
        v = vals[j]
        if balance + v < 0:
            continue
        left[j] -= 1
        path.append(v)
        build(balance + v)
        path.pop()
        left[j] += 1
```

Leap of faith se ispar bharosa karo. **Vaada:** jab `path` ek aisa prefix rakhta hai jo kabhi short nahi hua, cash `balance` ke saath, aur `left` na rakhi gayi copies rakhta hai, to `build(balance)` `count` me un alag tareekon ki ginti jodta hai jinse list bina short hue poori ho, aur `path` aur `left` ko waisa hi chhodta hai jaisa mila. Agar list poori hai, to theek ek tareeka hai, list khud. Warna har achha ant kisi aisi alag value `v` se shuru hota hai jiski copies bachi hain aur `balance + v ≥ 0`; loop har aisi `v` ek baar aazmata hai, ek copy rakhta hai, neeche ki call par bharosa karta hai ki wo `v` se shuru hone wale ant ginegi, aur phir rakhna wapas karta hai. Alag values se shuru hone wale ant alag lists hain, aur loop kabhi ek value do baar nahi aazmata, to na kuch do baar gina jaata hai na kuch chhootta hai.

Dictionary order me pehli list muft me milti hai. Loop values ko chhoti se badi aazmata hai, to tree lists ke dictionary order me chalta hai. Pehli baar jab hum poori list tak pahunchte hain, wo sabse chhoti sambhav list hai, aur hum use `first` me copy kar lete hain.

Permutations chapter ne repeats se bachne ka ek aur tareeka bhi dikhaya tha: entries sort karo, positions ka `used[]` array rakho, aur entry `i` ko chhodo jab `a[i] == a[i - 1]` ho aur `a[i - 1]` use na hua ho. Wo bhi chalta hai, par **sirf sort ke baad**: trick maanta hai ki barabar amounts saath-saath baithe hain. Copies ki ginti wala tareeka sahi hone ke liye sort par depend nahi karta (sirf dictionary order ke liye), aur uska loop alag values par chalta hai, jo `n` se bahut kam ho sakti hain.

#### Index 0 se haath se chalao

Pehla sample chalate hain: `a = [5, -3, -2]`, `c = 0`. Tab `vals = [-3, -2, 5]` aur `left = [1, 1, 1]`. Frames:

```text
build(0)            path = []
  try -3: 0 + -3 = -3 < 0   short, skip
  try -2: 0 + -2 = -2 < 0   short, skip
  try 5:  cash 5            place 5
  build(5)          path = [5]
    try -3: cash 2          place -3
    build(2)        path = [5, -3]
      try -2: cash 0        place -2
      build(0)      path = [5, -3, -2]   full: count = 1, first = 5 -3 -2
    try -2: cash 3          place -2
    build(3)        path = [5, -2]
      try -3: cash 0        place -3
      build(0)      path = [5, -2, -3]   full: count = 2
```

Ginti 2 hai aur pehli list `5 -3 -2`. Dhyaan do ki `build(2)` ke andar loop `-3` aur `5` ko bhi dekhta hai, par dono ke liye `left` 0 hai, to wo bina call ke chhod diye jaate hain.

#### Doosre sample par haath se chalao

`a = [-10, 20, -10, -10]`, `c = 10`. Yahan `vals = [-10, 20]` aur `left = [3, 1]`.

```text
build(10)                    place -10 (left -10: 2)
  build(0)                   -10 would give -10: short. place 20 (left 20: 0)
    build(20)                place -10
      build(10)              place -10
        build(0)             full: count = 1, first = -10 20 -10 -10
  back in build(10): place 20
  build(30)                  place -10
    build(20)                place -10
      build(10)              place -10
        build(0)             full: count = 2
```

Ginti 2 hai. Teeno `-10` entries kabhi alag nahi pehchaani gayi: har position par value `-10` ek baar aazmai gayi, teen baar nahi. Position se search in dono lists tak har ek `3! = 6` baar pahunchti.

#### Teesre example par haath se chalao

`a = [-3, 1, 1, 1]`, `c = 0`, to `vals = [-3, 1]` aur `left = [1, 3]`. Pehli position par `-3` short hai, to sirf `1` rakha jaata hai (cash 1). Doosri position par `-3` phir short hai (cash -2 ho jaata), to `1` rakha jaata hai (cash 2). Teesri position par `-3` -1 deta, ab bhi short, to aakhri `1` rakha jaata hai (cash 3). Chauthi position par sirf `-3` bacha hai, aur wo cash 0 deta hai: ek poori list, `1 1 1 -3`. Poori search ne sirf paanch calls kiye. Lagbhag saara kaam kaatne ne kiya, jo tab aam hai jab box chhota shuru hota hai.

#### Galat raaste jo dekhne layak hain

**Galat raasta 1: values ki jagah positions.** Positions par `used[]` array, bina skip niyam ke, wahi permutation code hai jo zyadatar logon ko yaad hai. Ye **entries** ke kram ginta hai, to repeat amounts wali har list kai baar gini jaati hai. Doosre sample par ye 12 print karta hai. **Seekh: ginne se pehle tay karo ki "alag" ka matlab kya hai; yahan wo amounts ki list hai.**

**Galat raasta 2: `>= 0` ki jagah `> 0`.** "Kabhi short nahi" ka matlab hai cash 0 ko chhoo sakta hai. `balance + v <= 0` ko kaatne ka niyam banane se pehle sample ki dono lists mar jaati hain, kyunki dono theek 0 par khatam hoti hain. **Seekh: seema wala shabd ("neeche", "zyada se zyada", "kabhi kam nahi") padho aur wo case test karo jo theek us par baitha hai.**

**Galat raasta 3: sort ke bina skip trick.** `if a[i] == a[i - 1] and not used[i - 1]: skip` repeats tabhi hatata hai jab barabar amounts padosi hon. Input `-10 20 -10 -10` ke saath pehla `-10` aur aakhri do door hain, to pehla `-10` aur teesra `-10` dono ek hi position par aazmaye jaate hain. Ginti badh jaati hai, aur amounts input ke kram me aazmaye jaate hain, to pehli mili list sabse chhoti bhi nahi hoti. **Seekh: trick apne setup se bandha hai. Setup (pehle sort) ko trick ke saath copy karo.**

**Galat raasta 4: aakhir me dedupe.** Kram position se banao, har poori list set me daalo, set ka size print karo. Output sahi, par 15 barabar sales aur ek payment ke saath search 16 lists dhoondhne ke liye lagbhag `16!` raaste chalti hai. **Seekh: search ka kharcha us tree ka size hai jis par wo chalti hai, jawab ka size nahi.**

#### Kaatna surakshit kyun hai aur pehla leaf sabse chhota kyun

Kaatna surakshit hai kyunki "short" ek **prefix** ki property hai: agar kisi prefix ke baad cash 0 se neeche hai, to us prefix se shuru hone wali har list me ek short pal hai, theek usi jagah. Koi baad ki entry beeta hua nahi badalti. To branch kaatne se kabhi koi achhi list nahi khoti.

Pehla leaf sabse chhoti list hai, dictionary order ke kaam karne ke tareeke ki wajah se. Do achhi lists ko unki pehli alag position se compare karo. Wahan tak dono ka prefix same hai, to hamare tree me wo us position tak ek hi raasta share karti hain. Us position par loop chhoti value pehle aazmata hai, to chhoti list ka poora subtree badi wali se pehle chala jaata hai. Ise pehle leaf aur kisi bhi doosri achhi list par lagane se dikhta hai ki koi achhi list pehli mili list se chhoti nahi.

#### Greedy niyam kyun nahi?

Ek natural shortcut ye sochna hai: "pehli list aasaan hai, to shayad ginti bhi aasaan ho". Pehli list sach me aasaan hai. Har step par sabse chhota amount lo jo cash ko kam se kam 0 rakhe. Kyunki aakhri cash `c + sum` har kram ke liye same hai, jo prefix kabhi short nahi hua use hamesha poora kiya ja sakta hai: bachi saari sales agle aur bache payments aakhir me rakho, aur sabse neecha point ant hai, `c + sum`. To jab jawab kam se kam 1 ho, greedy kabhi nahi atakta, aur sabse chhoti list banata hai.

Par ginti alag kahani hai. Ek prefix ke baad achhe ant ki ginti theek cash par aur theek kaunse amounts bache hain is par depend karti hai, aur manmaane amounts ke liye koi seedha formula nahi deta. Isliye hum search karte hain. Greedy phir bhi ek jaanch ke roop me kaam ka hai: har test par hamari search jo pehli list print karti hai, wo greedy ki banai list ke barabar honi chahiye.

#### Repeats chhodne ke do tareeke, saath-saath

`a = [2, -1, 2]` aur `c = 0` lo. In amounts ki alag lists `-1 2 2`, `2 -1 2` aur `2 2 -1` hain; pehli short se shuru hoti hai, to jawab 2 hai.

**Copies ki ginti ke saath:** `vals = [-1, 2]`, `left = [1, 2]`.

```text
position 1: try -1 (short), try 2 -> cash 2, left = [1, 1]
  position 2: try -1 -> cash 1, left = [0, 1]
    position 3: try 2 -> cash 3, full list 2 -1 2
  position 2: try 2 -> cash 4, left = [1, 0]
    position 3: try -1 -> cash 3, full list 2 2 -1
```

Har value har position par ek baar aazmai jaati hai. Do lists, koi repeat nahi.

**Sorted skip trick ke saath:** `[-1, 2, 2]` tak sort karo, positions 0, 1 aur 2. Kisi position par position 2 tab tak chhodi jaati hai jab tak position 1 (theek pehle wala barabar amount) use na hua ho. To doosra `2` sirf pehle `2` ke baad use ho sakta hai, aur dono barabar amounts hamesha ek hi aapsi kram me aate hain. Ye bhi har list theek ek baar banata hai.

**Sort ke bina:** input kram `[2, -1, 2]` dono `2` entries ko positions 0 aur 2 par rakhta hai, jo padosi nahi. Skip niyam position 2 ko position 1 se compare karta hai, jisme `-1` hai, to wo kabhi lagta hi nahi. Pehli position par dono `2` entries aazmai jaati hain, aur dono lists me se har ek do baar banti hai: ginti 4 ho jaati hai. Yahi theek `wrong-no-sort` solution hai.

#### Kitni gehri, kitni tez, kitni memory?

Recursion har position ka ek frame hai, zyada se zyada `n + 1 = 17` frames. Har frame alag values par loop chalata hai, zyada se zyada 16.

Kitne calls? Har call ek aisa prefix hai jo kabhi short nahi hua, aur alag calls alag prefixes hain. Lambai `n` ka prefix ek poori list hai, aur aisi zyada se zyada `2 · 10^5` hain. Lambai `n - 1` ke prefix ko poora karne ka theek ek tareeka hai (ek amount bacha hai), to wo bhi zyada se zyada `2 · 10^5` hain. Chhote prefixes aam case me aur bhi kam hain. To calls ki ginti `2 · 10^5` ka ek chhota guna hai, aur kaam wo guna alag values par loop. Practice me Python reference hamare sabse bade tests par ek second se kaafi kam leta hai, aur C++ kuch milliseconds.

Memory path, copies ki ginti aur pehli list hai: `O(n)`.

#### Kuch ginti jo yaad rakhne layak hain

Hamare do boundary tests yaad rakhne layak hain:

- `1000` ki `8` sales aur `1000` ke `8` payments, `c = 10^4` ke saath: box kabhi short nahi hota, kram chahe jo ho, to jawab lists ki ginti hai, `16! / (8! · 8!) = 12870`.
- `1` ki `8` sales aur `1` ke `8` payments khaali box ke saath: cash kabhi 0 se neeche nahi jaana chahiye, jo classic "balanced brackets" niyam hai. Aisi `1430` lists hain. Ye ek Catalan number hai; tum inse phir miloge.

Pehla number copies ki ginti jaanchta hai, doosra kaatna.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `vals` alag amounts **badhte** kram me hain, `left[j]` unki copies ki ginti ke saath? Haan.
- Kya loop `left[j] == 0` wali value chhodta hai? Haan.
- Kya kaatne ka niyam `balance + v < 0` hai, taaki theek 0 chale? Haan.
- Kya call ke baad `left[j]` wapas diya jaata hai aur amount `path` se pop hota hai? Haan.
- Kya `first` sirf **pehli** poori list par copy hota hai? Haan.
- Jab ginti 0 ho, kya hum sirf `0` print karte hain? Haan.

Python, C++ aur Java references `balance`, `v` aur `count` ko naam wale variables me rakhte hain, taaki dry run har kaat, har rakhna aur har poori list dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: "alag" ka matlab kya hai, aur branch kab mari hui hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Dono payments shuru me kaate jaate hain, phir sale rakhi jaati hai aur payments ke dono kram poori list tak pahunchte hain.

[[visual:cash-box-dry-run]]

### Time complexity kya hai?

Search har achhe prefix ke liye ek call karti hai, aur har call `d` alag amounts par loop chalati hai. `L ≤ 2 · 10^5` lists ke saath calls ki ginti zyada se zyada lagbhag `L · n` aur aam taur par `L` ke kareeb hai, to Time complexity sabse bure case me `O(L · n · d)` aur practice me bahut kam hai. Brute force `O(n! · n)` hai.

### Space complexity kya hai?

`O(n)`: path, copies ki ginti, pehli list aur zyada se zyada 17 frames.

### Dilchasp observations

- Barabar items ko **copies ki ginti** ke saath group karna repeats wale arrangements banane ka sabse saaf tareeka hai. Ye kabhi repeat banata hi nahi, to na set chahiye na skip niyam.
- Box ka niyam ek **prefix** niyam hai, aur prefix niyam kaatne ke liye perfect hain: jis pal prefix niyam todta hai, poori branch mar jaati hai.
- Statement ka vaada ek **kaam ki seema** hai. Kai search samasyaon me ye hoti hai, kabhi limits me chhupi. Jab "zyada se zyada `2 · 10^5` lists" jaisa ajeeb vaada dikhe, poochho ki wo kis search ko surakshit banane ke liye hai.
- Choices ko badhte kram me aazmana "pehla mila" ko "sabse chhota" bana deta hai. Lexicographically pehla jawab maangne wali kai samasyaen isi tarah hal hoti hain.
- Pehle saari sales aur phir saare payments ke saath, list tabhi chalti hai jab bilkul aakhir me `c + sum ≥ 0` ho. To wo ek jod jaanchne se turant pata chal jaata hai ki jawab 0 hai ya nahi. Hamare code ko iski zaroorat nahi, par ye ek tez sanity check hai.

### Aam galtiyan

- Amounts ki lists ki jagah positions ke kram ginna.
- `< 0` ki jagah `<= 0` par kaatna.
- Bina sort ki entries par skip-equal trick lagana.
- Call ke baad `left[j]` wapas dena (ya path pop karna) bhoolna, jo baad ki har branch ko bigaad deta hai.
- `first` ko sirf pehle leaf ki jagah har leaf par save karna, jo aakhri list print karta hai.
- Ginti 0 hone par khaali doosri line print karna.
- Lists ko numbers ki jagah strings ki tarah compare karna: text ke roop me `-2` `-3` se pehle aata hai aur `10` `9` se pehle, jo statement ka maanga kram nahi. Hamari values integers ki tarah compare hoti hain, to loop ka kram sahi hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek entry (ek sale; khaali box se ek payment; ek payment jo box ko theek khaali karta hai), sirf payments, saare amounts barabar, cash baar-baar 0 ko chhoota hua, ek payment jo aakhir me hi aa sakta hai, bade box ke saath 12870 lists, khaali box ke saath 1430 bracket jaisi lists, niyam se pehle 181440 lists, solah entries jinme pandrah barabar (wo test jo position wali search ko rokta hai), aur 0 wale jawab.

### Interview follow-ups

- "Saari sambhav lists print karo." Wahi search, har leaf par print karte hue. Output `2 · 10^5` lines ho sakta hai, isiliye ye samasya sirf ginti aur pehli list maangti hai.
- "Box ki ek seema bhi hai, wo zyada se zyada `M` rupees rakh sakta hai." Doosra kaat jodo: `balance + v ≤ M`. Dono kaat prefix niyam hain, to proof nahi badalta.
- "Sirf ginti, pehli list nahi, aur amounts sirf `+1` aur `-1` hain." Tab (bachi sales, bache payments, cash) ki ek table bina list kiye, polynomial time me ginti hai. Ye agle stage ka dynamic programming idea hai.
- "Agar barabar amounts ka kram matter kare, kyunki har entry ka ek bill number hai?" Tab entries alag cheezein hain, aur position wali search (usi kaat ke saath) sahi hai. Lists ki ginti wala vaada entries ke kramon ki ginti ka vaada banna padega.
- "Dictionary order me k-vi sambhav list dhoondho." Pehle har branch ke neeche ke ant gino; poori branches chhodo jinki ginti `k` ke bache hisse se kam hai.

**Reflection: is samasya ne module ke do tools jode. Copies ki ginti ke saath values arrange karna amounts ki har list theek ek baar banata hai, aur ek prefix niyam search ko us pal branch kaatne deta hai jab cash short hone wala ho.**
