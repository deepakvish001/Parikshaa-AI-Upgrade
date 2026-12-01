## Samasya

**`n` shows minute ranges `[l, r]` par chalte hain, dono sire shaamil. `q` visitors minute `t` par aate hain. Har visitor ke liye, input ke kram me, uske minute par chal rahe sabse chhote show ki lambai `r - l + 1` print karo, ya `-1` agar koi nahi chal raha.**

```text
Input          Output
4 5            3
1 10           10
3 5            10
4 8            1
12 12          -1
4 9 2 12 11
```

Minute 4 par teen shows chalte hain aur `3 5` sabse chhota hai. Minute 9 par sirf `1 10` bachta hai. Minute 11 par kuch nahi chalta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. Do clues saaf dikhte hain: "minutes ki ranges par shows" (intervals) aur "baar-baar sabse chhota" (heap). Jab problem ek aise set ke baare me kai sawaal poochhe jo ek tay disha me badalta hai, to sawaalon ko **sorted** kram me jawab dene ki koshish karo, poochhe gaye kram me nahi. Ise **offline** jawab dena kehte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Show ek interval `[l, r]` hai. Wo minute `t` par theek tab chal raha hai jab `l ≤ t ≤ r`. Aakhri minute **ginta** hai.
- Show ki lambai `r - l + 1` hai, jitne minute wo chalta hai.
- Har visitor ek sawaal poochhta hai: minute `t` par chal rahe shows me **sabse chhoti lambai**.
- Agar `t` par koi show nahi chalta, to jawab `-1` hai.
- Jawab visitors ke **input kram** me print hote hain.
- `100000` tak shows aur `100000` tak visitors, `10^9` tak minutes.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<long long> shortestShows(vector<pair<long long, long long>> shows, const vector<long long>& times);
```

### Input ke baare me sawaal

- Kya shows sorted hain? **Nahi.** Na shows, na visitors.
- Kya do shows ek jaise ho sakte hain? **Haan.** Koi baat nahi; dono ki lambai same hai.
- Kya show ek minute ka ho sakta hai? **Haan**, jab `l = r`. Uski lambai 1 hai.
- Kya minutes `10^9` jitne bade ho sakte hain? **Haan.** To hum har minute ke liye ek cell wala array nahi bana sakte.

### Output ke baare me sawaal

- Har visitor ke liye ek line? **Haan**, `q` lines, input ke kram me.
- Kya do visitors ka minute same ho sakta hai? **Haan**, aur unhe same jawab milta hai.
- Agar kai shows ki lambai sabse chhoti ho to kaunsa? Farak nahi padta: sirf **lambai** print hoti hai.

### Speed ke baare me sawaal

- Kya har visitor har show scan kar sakta hai? Ye `n · q` hai, `10^10` checks tak. **Nahi.**
- Kya minutes ko array me mark kar sakte hain? Minutes `10^9` tak jaate hain. **Nahi**, seedhe nahi.
- To hume lagbhag `(n + q) log n` kaam chahiye: sorting aur ek heap.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
shows: 1 10, 3 5, 4 8, 12 12     times: 4 9 2 12 11   ->  3 10 10 1 -1
```

**Kyun ye example?** Ye pehla sample hai. Minute 4 ek saath teen shows dekhta hai. Minute 9 unme se do ke khatam hone ke baad aata hai. Minute 11 ek khaali jagah me padta hai, aur minute 12 ek minute wale show par. Times bhi **sorted nahi** hain, to galat kram me print karna turant dikh jaata hai.

```text
shows: 5 9, 7 11, 9 9, 1 100     times: 9 10 12 100 101   ->  1 5 100 100 -1
```

**Kyun ye example?** Ye doosra sample hai, aur aakhri minute test karta hai. Minute 9 par `5 9` aur `9 9` dono khatam hote hain, par minute 9 me ab bhi chalte hain. Agar code `r` ko "pehle hi khatam" maane, to minute 9 1 ki jagah 5 jawab dega. Minute 100 `1 100` ka aakhri minute hai, aur minute 101 uske theek baad.

```text
shows: 1 100, 40 60, 50 50       times: 50 40 60 61   ->  1 21 21 100
```

**Kyun ye example?** Ek ke andar ek shows. Chhota show `50 50` `40 60` ke andar hai, jo `1 100` ke andar hai. Minute 50 par jawab 1 hai; 40 aur 60 par 21; 61 par sirf bada show bachta hai, to jawab 100 hai. Andar-andar shows ye check karte hain ki lambe ke andar ka chhota show chalne tak jeetta hai aur khatam hote hi gayab ho jaata hai.

### Kaunsa auzaar, aur kyun

Clues ek saath do S5 auzaaron ki taraf ishaara karte hain. **Intervals aur sweep**: shows ko start se sort karo aur time me ek disha me chalo. **Lazy deletion wala heap**: shuru ho chuke shows me hume baar-baar sabse chhoti lambai chahiye, jabki unme se kuch chupchaap khatam ho jaate hain. Koi ek auzaar akela kaafi nahi. Bina heap ke sweep ko har baar shuru hue shows me dhoondhna padta hai. Bina sweep ke heap ke paas koi kram nahi jisme shows jode aur hataaye ja sakein. Saath me ye `O((n + q) log n)` dete hain.

### Brute force

Har visitor ke liye har show dekho:

```text
for each visitor t:
    best = -1
    for each show (l, r):
        if l <= t <= r and (best == -1 or r - l + 1 < best):
            best = r - l + 1
    print best
```

Ye saaf taur par sahi hai aur hamara `brute.py` hai. Par `n = q = 100000` par ye `10^10` checks hai. Hamare chhote anti tests (36000 shows aur 72000 visitors, chhote rakhe gaye taaki input file 1 MB se kam rahe) ko bhi `2.6 · 10^9` checks chahiye, aur C++ version kai second chalta hai.

### Optimal

**Step 1: visitors ko time ke kram me jawab do.** Jawab ek doosre par nirbhar nahi hain. To hum unhe kisi bhi kram me jawab de sakte hain, agar yaad rakhein ki har jawab kahan jaata hai. Visitor indexes ko time se sort karo, usi kram me jawab do, aur har jawab `ans[j]` me likho, jahan `j` input me visitor ki jagah hai. Aakhir me `ans` ko `0` se `q - 1` tak print karo.

Time ka kram accha kyun hai? Kyunki jaise-jaise `t` badhta hai, chal rahe shows ka set bahut saade tareeke se badalta hai:

- show tab **judta** hai jab `t` uske `l` tak pahunchta hai;
- show tab **jaata** hai jab `t` uske `r` ke paar jaata hai, aur kabhi wapas nahi aata, kyunki `t` sirf badhta hai.

**Step 2: shows start ke kram me judte hain.** Shows ko `l` se sort karo. Is sorted list me ek pointer `k` rakho. Time `t` ka jawab dene se pehle, `l ≤ t` wale har show ko ek pool me daalo aur `k` aage badhao. Har show pool me theek ek baar judta hai.

**Step 3: pool lambai ka min-heap hai.** Hume pool ke un shows me sabse chhoti lambai chahiye jo abhi chal rahe hain. Har show ko min-heap me pair `(length, end)` ki tarah daalo. Top pool ka sabse chhota show hai.

**Step 4: lazy deletion.** Pool ke kuch shows khatam ho chuke hain. Hum unhe dhoondhte nahi. Hume sirf ye fikr hai ki **top** khatam hua ya nahi. Agar top ka `end < t`, to wo khatam hai, ab bhi aur har baad ke visitor ke liye bhi, to hum use pop karke naya top dekhte hain. Hum tab rukte hain jab top abhi chal raha ho (`end ≥ t`) ya heap khaali ho. Heap me gehre pade khatam hue shows wahin rehte hain; wo nuksaan nahi karte, kyunki hum sirf top padhte hain, aur jab unme se koi top par aayega, tab pop ho jaayega.

```text
sort shows by l; sort visitor indexes by t
k = 0
for each visitor j in time order:
    t = times[j]
    while k < n and shows[k].l <= t: push (length, r) of shows[k]; k += 1
    while heap not empty and top.r < t: pop
    ans[j] = top.length if heap not empty else -1
print ans in input order
```

**Step 5: top sahi jawab kyun hai.** Popping loop ke baad top chal raha hai (`l ≤ t` kyunki wo juda, `r ≥ t` kyunki pop nahi hua). Kya ye sabse chhota chal raha show hai? Har chal rahe show ka `l ≤ t` hai, to wo heap me jud chuka hai. Wo pop nahi hua, kyunki pop sirf us show ka hota hai jiska `r` kisi pehle ke ya abhi ke time se neeche tha, aur chal rahe show ka `r ≥ t` hai. To har chal raha show heap me hai. Top heap ki har cheez me sabse chhoti lambai wala hai, to wo kisi bhi chal rahe show ki lambai se zyada nahi. Aur wo khud chal raha hai. To wo sabse chhota chal raha show hai.

Wo aakhri check, "wo khud chal raha hai", isi liye hume tab tak pop karna hai jab tak top zinda na ho. Jis heap ka top khatam hua show ho, wo aise show se jawab dega jo stage par hai hi nahi.

### Pehle sample ka haath se run

Time se sorted visitors minutes `2, 4, 9, 11, 12` hain (input jagahein `2, 0, 1, 4, 3`). Start se sorted shows `1 10, 3 5, 4 8, 12 12` hain.

```text
t = 2:  push (10, 10)                    heap top (10, 10) -> ans[2] = 10
t = 4:  push (3, 5), push (5, 8)         heap top (3, 5)   -> ans[0] = 3
t = 9:  top (3, 5): 5 < 9, pop
        top (5, 8): 8 < 9, pop           heap top (10, 10) -> ans[1] = 10
t = 11: top (10, 10): 10 < 11, pop       heap empty        -> ans[4] = -1
t = 12: push (1, 12)                     heap top (1, 12)  -> ans[3] = 1
ans = 3 10 10 1 -1
```

Ye expected output se milta hai, input ke kram me print.

### Doosre sample ka haath se run

Doosra sample aakhri minutes wala hai. Visitors pehle se time ke kram me hain: `9, 10, 12, 100, 101`. Start se sorted shows `1 100, 5 9, 7 11, 9 9` hain.

```text
t = 9:   push (100, 100), (5, 9), (5, 11), (1, 9)
         top (1, 9): 9 < 9? no, keep          -> ans[0] = 1
t = 10:  top (1, 9): 9 < 10, pop
         top (5, 9): 9 < 10, pop
         top (5, 11): 11 < 10? no             -> ans[1] = 5
t = 12:  top (5, 11): 11 < 12, pop
         top (100, 100)                       -> ans[2] = 100
t = 100: top (100, 100): 100 < 100? no        -> ans[3] = 100
t = 101: top (100, 100): 100 < 101, pop       -> ans[4] = -1
```

Minutes 9 aur 100 par "no" kehne wale do tests dekho. Yahi wo jagahein hain jahan `r <= t` ek chal rahe show ko pop kar deta. Minute 9 par `<=` version `(1, 9)` aur `(5, 9)` pop karta, aur 1 ki jagah 5 jawab deta.

### Asli index ke saath sorting

Step 1 ko har language me ek chhoti technique chahiye: visitors ko time se sort karo, par yaad rakho ki wo kaun the. Aam tareeka hai **indexes** `0, 1, ..., q - 1` ko aise comparator se sort karna jo `times[index]` dekhe, aur `times` ko khud na chhuna.

- **C++**: `iota` `0..q-1` bharta hai, phir lambda `times[a] < times[b]` ke saath `sort`.
- **Java**: indexes ka `Integer[]` aur comparator ke saath `Arrays.sort`. (Saada `int[]` comparator nahi le sakta.)
- **Python**: `sorted(range(q), key=lambda j: times[j])`.
- **C**: `int` array par `qsort`, aise comparator ke saath jo `times` ka global pointer padhe.
- **JavaScript**: `times.map((_, j) => j).sort((a, b) => times[a] - times[b])`. Numbers par bina comparator `sort()` kabhi mat chalao: wo unhe strings ki tarah sort karta hai.

Phir answer loop sorted indexes par chalta hai aur `ans[j]` likhta hai. Aakhri print `ans` par 0 se chalta hai. Ye pattern, "indexes sort karo, jawab do, wapas likho", har offline query problem ka dil hai.

### Wrong turns

**Wrong turn 1: sorted kram me print karna.** Visitors sort karne ke baad, har jawab ko list me jodkar list print karna aasaan hai. Par wo list **time** ke kram me hai. Pehle sample me ye `10 3 10 -1 1` print karta hai. Jawab hamesha asli index par rakho.

**Wrong turn 2: aakhri minute.** "5 se 9 tak ka show" minute 9 me chalta hai. Agar popping test `r < t` ki jagah `r <= t` ho, to show apne aakhri minute me phenk diya jaata hai. Doosra sample ise minute 9 par pakadta hai.

**Wrong turn 3: end se ordered heap.** Kai interval problems me heap end time se keyed hota hai, kyunki sawaal hota hai "kya kuch abhi chal raha hai?" ya "kaunsa room pehle khaali hota hai?". Yahan sawaal hai "kaunsa chal raha show sabse chhota hai?". End se keyed heap wo chal raha show lautata hai jo **pehle** khatam hota hai, jo bahut pehle shuru hua lamba show ho sakta hai. Shows `1 10` aur `5 20` ke saath, minute 6 par end-keyed heap 10 jawab deta hai, kyunki `1 10` pehle khatam hota hai; yahan ye sirf kismat se sahi hai, kyunki `5 20` lamba (16) hai. Ab shows `1 7` (lambai 7) aur `6 8` (lambai 3) lo: minute 6 par end-keyed heap 7 jawab deta hai, par sabse chhota 3 hai. Chhote examples kismat se mel kha sakte hain, isliye brute force se tulna zaroori hai.

**Wrong turn 4: beech se khatam hue shows hatana.** "Jab show khatam ho, use heap me dhoondho aur delete karo." Binary heap beech se jaldi delete nahi kar sakta, aur use zaroorat bhi nahi. Lazy deletion S5 ki standard chaal hai: sirf top se delete karo, aur sirf tab jab maayne rakhe.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya shows start se, aur visitors time se, apne indexes ke saath sorted hain? Haan.
- Kya show `l <= t` par judta hai? Haan, theek `t` par shuru hota show chal raha hai.
- Kya pop ki shart `r < t` hai? Haan, aakhri minute shaamil hai.
- Kya jawab `ans[j]`, asli index, me likha jaata hai? Haan.
- Kya khaali heap `-1` deta hai? Haan.

Languages par kuch baatein:

- **C++**: `priority_queue` default me max-heap hai. Min-heap ke liye pairs `(length, end)` ke saath `greater<>` use karo.
- **Java**: `PriorityQueue` default me min-heap hai. `long[]` elements ke saath index 0 par comparator do.
- **Python**: `heapq` tuples par min-heap hai; `(length, end)` pehle lambai se compare hota hai.
- **C**: standard library me heap nahi, to hum structs ke array par `heap_push` aur `heap_pop` likhte hain, aur sorting ke liye `qsort`.
- **JavaScript**: yahan bhi heap nahi; reference me arrays `[length, end]` ke saath ek chhota heap hai.

[[code-tabs]]

Code teen sorted chaalon ko saath bunta hai: shows start se, visitors time se, aur heap lambai se.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: visitors time ke kram me, shows heap me judte hue, khatam hue shows top se jaate hue, aur jawab apni input jagahon par aate hue.

[[visual:mela-shows-dry-run]]

### Time complexity kya hai?

Shows sort karna `O(n log n)` aur visitors sort karna `O(q log q)` hai. Har show ek baar push aur zyada se zyada ek baar pop hota hai, to saara heap kaam kul `O(n log n)` hai, chahe pops visitors me kaise bhi bante hon. Har visitor top ko ek baar padhta bhi hai. **Time complexity** `O((n + q) log(n + q))` hai. `n = q = 100000` par ye kuch million steps hai, brute force ke `10^10` ke against.

### Space complexity kya hai?

`O(n + q)`: sorted lists, zyada se zyada `n` shows ka heap, aur answer array.

### Yahan lazy deletion surakshit kyun hai

Lazy deletion tabhi chalta hai jab hataya gaya item **kabhi** phir valid na ho sake. Yahan ye sach hai kyunki visitors badhte time me process hote hain. `r < t` wala show is visitor aur har baad ke visitor ke liye khatam hai. Agar visitors random kram me aate, to minute 50 ke liye khatam show minute 30 ke visitor ke liye ab bhi chal raha ho sakta tha, aur hum use phenk nahi sakte the. Step 1 ka gehra kaaran yahi hai: queries sort karne se "khatam" hamesha ke liye ho jaata hai.

### Code ko ek baar phir padho

Do `while` loops ek tay kram me aate hain: pehle shuru hue shows push karo, phir khatam hue shows pop karo. Kya pehle pop kar sakte hain? Kar sakte hain, par jo show `t` se pehle shuru aur khatam ho, wo popping ke baad push hokar top par reh jaayega. Jaise show `3 5` aur 9 par visitor ke saath, popping ke baad push karna `(3, 5)` ko top par chhodta aur 3 jawab deta. Pehle push, phir pop, hamesha sahi hai.

Barabar times ko khaas dhyan nahi chahiye. Ek hi minute ke do visitors ek ke baad ek jawab paate hain; doosre ko push karne ko kuch naya nahi milta aur pop karne ko kuch naya nahi, aur use same jawab milta hai.

### Dheema idea sach me dheema kyun hai

Hamare sabse bade anti test me 36000 shows aur 72000 visitors hain. Scan har (visitor, show) pair par ek check karta hai: `36000 · 72000 ≈ 2.6 · 10^9` checks, har ek me do compares aur kabhi ek ghatana. Hamare C++ version ko wahan lagbhag 6 se 10 second lagte hain, 1 second ki limit ke against. Asli limits par, dono `10^5`, ye `10^10` checks hota. Usi test par heap tareeka lagbhag `36000` push, zyada se zyada `36000` pop aur top ke `72000` reads karta hai, plus do sorts: Python me bhi second ke dasve hisse se kaafi kam.

### Dilchasp observations

- Minute ke function ki tarah jawab sirf kisi show ke start ya end par badal sakta hai. To zyada se zyada `2n` "events" hain, aur koi aur tareeka events ke beech jawab pehle se nikaal sakta hai. Heap tareeke ko iski zaroorat nahi, par ye jaanna accha hai ki jawab ek step function hai.
- Agar hum sabse **lamba** chal raha show poochhte, to wahi code lambai ke max-heap ke saath chalta hai.
- Agar hum poochhte ki `t` par **kitne** shows chalte hain, to heap ki zaroorat nahi: starts aur ends ke do sorted arrays aur do binary searches jawab dete hain. Ye intervals chapter ki `night-market-stalls-open-count` problem hai.
- Heap me bahut pehle khatam hue shows andar gehre pade reh sakte hain. Ye bekaar memory hai, par zyada se zyada `n` items, to theek hai.

### Ek aur nazariya: events par ek sweep

Is tareeke ko events ki ek sorted list par ek sweep ki tarah bhi bata sakte ho. Har show minute `l` par ek "start" event deta hai, aur har visitor minute `t` par ek "question" event. Saare events minute se sort karo, same minute par starts questions se pehle (jo show `t` par shuru ho wo `t` par chal raha hai). Events par chalo: start `(length, end)` push karta hai, aur question khatam hue tops pop karke jawab padhta hai. Ye bilkul hamara code hai, do sorted lists ek me mila kar. Events me sochna tab madad karta hai jab problem me aur tarah ke badlav hon, jaise kisi minute par cancel hone wale shows: wo bas teesri tarah ka event ban jaate hain.

Hume "end" events ki zaroorat hi nahi. Khatam hua show tabhi dikhta hai jab wo heap ke top par aaye aur kisi sawaal ko wo top chahiye. Lazy deletion yahi bachat deta hai: un shows par koi kaam kharch nahi hota jo phir kabhi maayne nahi rakhte.

### Kisi bhi jawab ke tez checks

- Jawab ya to `-1` hai ya 1 se `10^9` tak ki lambai.
- Agar minute `t` ke liye `-1` print hua, to koi show `t` ko nahi rakh sakta. Chhote tests par brute force se check karo.
- Lambai `L` wale show ke minute `l` par aaye visitor ko zyada se zyada `L` jawab milna chahiye.
- Ek hi minute ke do visitors ko same jawab milna chahiye.

### Hamare anti tests kaise bane hain

- **36000 shows aur 72000 visitors**, 99999 tak minutes ke saath. Numbers chhote rakhe gaye taaki file 900 KB se kam rahe, aur phir bhi scan lagbhag `2.6 · 10^9` checks karta hai. C++ me ye kai second hai.
- **Kinaron par visitors**: kai visitors theek kisi show ke pehle ya aakhri minute par, ya ek minute bahar, aate hain. Ye `r <= t` aur `l < t` pakadta hai.
- **Kuch bahut lambe shows aur kai chhote**: jo show pehle khatam hota hai wo aksar lamba hota hai, jo end se ordered heap tod deta hai.
- Har jagah **unsorted visitor times**, sorted kram me print karne ke against.

### Apna code kaise test karo

Brute force likho (ye das lines ka hai) aur 1 se 20 tak minutes wale hazaaron random chhote tests par compare karo. Chhoti minute ranges kai barabariyaan, kai saajhe aakhri minutes aur kai khaali jagahein banati hain, jahan bugs chhupte hain. Phir speed ke liye ek bada test chalao.

### Aam galtiyan

Inme se zyaadatar doosri interval problems me bani aadaton se aati hain.

- Jawab sorted kram me print karna.
- Aakhri minute ko bahar maanna.
- Lambai ki jagah end time se keyed heap.
- C++ me `greater<>` bhoolkar max-heap.
- Push se pehle pop karna.
- Visitor times ko khud sort karke bhool jaana ki kisne kya poochha.
- JavaScript me numbers par bina comparator `sort()` chalana, jo unhe text ki tarah sort karta hai: `9` se pehle `10`.
- Har visitor ke liye saare shows scan karna: sahi, par bahut dheema.

### Hamare tests ke edge cases

Ek show aur ek visitor, bahut jaldi aaya visitor, ek minute wale show par theek pahuncha aur ek minute late visitor, sabse lamba sambhav show, minute `10^9` par dohraaye shows, teen barabar shows, andar-andar shows, shows ke beech khaali jagah, lambe show ke dono siron par chhote shows, ulte kram me visitors, barabar lambaiyon ki seedhi, show ke kinaron par visitors, saare jawab `-1`, aur sabke liye wahi lamba show.

### Asli duniya me ye kahan dikhta hai

Booking system jo "is pal ko dhakne wala sabse chhota khaali slot" sujhaaye, network router jo address ko use rakhne wali sabse specific (sabse chhoti) range se milaaye, aur calendar jo kisi time par sabse specific event dikhaaye, sab yahi sawaal poochhte hain. Heap ke saath offline sweep se inhe batch me jawab diya jaata hai.

Ghar ke paas, ek junction ki railway enquiry screen socho. Har train minutes ki ek range tak platform gherti hai, aur minute `t` par aaya passenger platform par khadi trains me wo chahta hai jo sabse jaldi nikle. Ye hamari samasya hai, "sabse chhota" ki jagah "sabse jaldi nikalne wali". Station ka computer har passenger ke liye har train scan nahi karta. Wo din ke sawaal sort karta hai, din me sweep karta hai, aur khadi trains ko heap me rakhta hai. Pattern wahi hai: sawaal sort karo, data ko ek disha me badalne do, aur sabse accha ummeedwaar top par rakho.

### Interview follow-ups

- "Visitors online aate hain, ek-ek karke, kisi bhi kram me." Lazy deletion ab nahi chalta. Compressed minutes par segment tree, jo minutes ki har range par sabse kam lambai rakhe, har query `O(log n)` me jawab deta hai.
- "Sabse chhote show ka index print karo, barabari par sabse chhota index." Heap me `(length, index, end)` rakho.
- "Har show ka ticket price bhi hai; sabse sasta chal raha show print karo." Price ko key banakar wahi code.
- "Visitors ke beech shows cancel ho sakte hain." Cancel hue shows mark karo aur unhe bhi khatam hue shows ki tarah lazily pop karo.
- "Visitor ke minute ke baad ya usi minute shuru hone wala sabse chhota show do, chal raha nahi." Ab kram palat jaata hai: minutes par **neeche** ki taraf sweep karo, jaise `t` kisi start se neeche jaaye show push karo, aur heap phir sabse chhoti lambai deta hai. Kai interval sawaal yahi sweep hain, ek disha me ya doosri me.
- "Wo visitors gino jinhe koi show nahi milta." `-1` jawab gino; ya, aur tez, minutes sort karke shows ke union se merge karo.

**Reflection: jab queries kisi bhi kram me jawab di ja sakti hain, to unhe aise sort karo ki data ek disha me badle. Tab "juda" aur "khatam" hamesha ke liye ho jaate hain, heap ummeedwaar rakhta hai, aur lazy deletion khatam hue ummeedwaaron ko tabhi phenkta hai jab wo top par aate hain.**
