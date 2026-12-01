## Samasya

**Stall `i` din `s[i]` se `e[i]` tak khula hai. Riya ek din me zyada se zyada ek stall par jaati hai aur har stall se ek stamp leti hai. Wo zyada se zyada kitne stamps jama kar sakti hai, ye print karo.**

```text
Input      Output
1          4
5
1 3
1 1
2 2
2 3
5 6
```

Paanch stalls, par sirf chaar stamps. Din 1, 2 aur 3 ko chaar stalls chahte hain: windows `1..3`, `1..1`, `2..2` aur `2..3` sab din 3 tak khatam ho jaati hain. Chaar stalls teen dinon me fit nahi ho sakte, to unme se ek chhoot jaata hai. Din 5 stall `5..6` ko milta hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya ginti ka sawaal lagti hai, par asal me ye har din ka ek **chunaav** hai: aaj ka din kaunsa khula stall le? Agar wo chunaav ek system se samajh lo, to code chhota ho jaata hai.

> **Note:** Interview me jab har item ki dinon ki ek window ho aur har din ek item ko serve kar sake, to zor se bolo: "ye items aur dinon ke beech ek matching hai". Phir poochho ki aaj ka din kis item ko milna chahiye. Wahi sawaal seedha greedy tak le jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` stalls hain. Stall `i` ki dinon ki ek **window** `s[i] .. e[i]` hai, dono sire shaamil.
- Har din Riya **zyada se zyada ek** stall par jaati hai.
- Har stall **zyada se zyada ek** stamp deta hai. Dobara jaana bekaar hai.
- Hum stamps ki **ginti** print karte hain, plan nahi.
- Din `10^9` tak jaate hain. Saare fairs milakar stalls `4·10^4` tak hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def most_stamps(starts, ends):
    # starts[i], ends[i]: the first and the last open day of stall i
    # return: the largest number of stalls that can each get their own day
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek fair leta hai aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya window ek hi din ki ho sakti hai? **Haan**, jab `s[i] = e[i]`.
- Kya do stalls ki window same ho sakti hai? **Haan.**
- Kya stalls kisi bhi kram me aate hain? **Haan**, kisi bhi kram me. Hum unhe sort karenge.
- Din ka number kitna bada ho sakta hai? **`10^9` tak.**

### Jawab ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Nahi.** Kam se kam 1 stall hai, aur Riya uske pehle din us par ja sakti hai.
- Kya jawab `n` ho sakta hai? **Haan**, jab windows sabke liye jagah chhodti hain.
- Kya farak padta hai ki kisi din wo kaunse stall par gayi, jab tak ginti sahi hai? **Nahi.** Hum sirf ginti print karte hain.

### Slow ideas ke baare me sawaal

- Kya hum din 1 se aakhri din tak har din chal sakte hain? **Nahi.** Ek fair ke liye ye `10^9` din tak hai, aur fairs kai ho sakte hain.
- Kya hum har plan try kar sakte hain? **Nahi.** 20 stalls ke saath bhi plans ki ginti bahut badi hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
windows: 1..1, 1..1, 2..2     ->  2
```

**Kyun ye example?** Do stalls ko din 1 chahiye aur sirf din 1. Kuch bhi karo, unme se ek chhootega. Ye dikhata hai ki jawab `n` se kam ho sakta hai, tab bhi jab fair me aage khaali din hon.

```text
windows: 4..6, 4..4, 5..5     ->  3
```

**Kyun ye example?** Ye jaal hai. Stall `4..6` pehle khulta hai. Agar Riya din 4 ko us par jaaye, to stall `4..4` hamesha ke liye gaya. Sahi plan hai `4..4` din 4 ko, `5..5` din 5 ko aur `4..6` din 6 ko. Jis stall ke paas **zyada samay bacha** hai, use rukna chahiye.

```text
windows: 1..1000000000, 1000000000..1000000000     ->  2
```

**Kyun ye example?** Din bahut bade hain aur door-door hain. Din 1 se din `10^9` tak ek-ek karke chalna bahut slow hai. Hamara code khaali dinon par **jump** karna chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme ek chhoota stall hai, ek stall jiska samay khatam ho jaata hai, aur din 4 se din 5 par ek jump hai.

Kuch observations:

- Ek din ya to ek stall use karta hai ya wo bekaar jaata hai. Hum kaam ke din kam se kam bekaar karna chahte hain.
- Jo stall **jaldi** band hota hai uske paas der se band hone wale stall se kam mauke bache hain.
- Stalls ke khulne ke dinon ke beech kuch nahi badalta: koi naya stall nahi aata. Agar koi stall khula nahi hai, to agla kaam ka din agla khulne wala din hai.

Ek kaam ki **upper bound** se hum jawab haath se jaanch sakte hain. Dinon ka koi bhi hissa `A..B` lo. Har wo stall jiski poori window `A..B` ke andar hai, unhi `B - A + 1` dinon me se kisi din visit hona chahiye. To agar `B - A + 1` se zyada windows us hisse me fit hoti hain, to unme se kuch chhootengi. Pehle sample me hissa `1..3` chaar windows rakhta hai, `1..3`, `1..1`, `2..2` aur `2..3`, par din sirf teen hain: kam se kam ek stall chhootega, to jawab zyada se zyada `5 - 1 = 4` hai. Greedy 4 tak pahunchta hai, to wahi sabse accha hai. Interview me jawab samjhane ka bhi ye accha tareeka hai: bheed wala hissa dikhao, phir ek plan dikhao jo sirf utna chhodta hai jitna wo hissa majboor karta hai.

### Brute force

Pehla sahi idea hai sab kuch try karna. Har stall ko uski window se ek din do, ya koi din nahi, aise ki do stalls ek din share na karein, aur jin stalls ko din mila unhe gino. Samajhdaar search ke saath ye stalls aur dinon ke beech ek **matching** hai: stalls ko ek-ek karke lo, aur har ek ko ek khaali din dene ki koshish karo; agar uske saare din bhare hain, to unme se kisi din wale stall ko doosre din par khiskane ki koshish karo (ek augmenting path).

```python
def place(i, seen):
    for d in range(starts[i], ends[i] + 1):
        if d in seen:
            continue
        seen.add(d)
        if owner[d] is None or place(owner[d], seen):
            owner[d] = i
            return True
    return False
```

Ye sahi hai, aur hamara `brute.py` chhote tests par yahi use karta hai. Ek trick ise chhota rakhti hai: kisi stall ko `s[i] + n - 1` ke baad ka din kabhi nahi chahiye, kyunki usse pehle ke dinon par zyada se zyada `n - 1` doosre stalls baith sakte hain. Phir bhi ye har stall ke liye lagbhag `n` din aur har search me `n` stalls hai, karib `O(n^3)` kaam. `4·10^4` stalls ke liye ye bilkul bekaar hai.

Chalo ek chhote case se dekhte hain ki bound `s[i] + n - 1` kyun surakshit hai. 3 stalls lo, sabki window `1..1000`. Koi bhi plan aise khiskaya ja sakta hai ki wo din 1, 2 aur 3 use karein: har visit ko jitna pehle ho sake le jao, aur kisi stall ko din 4 ya baad ka din nahi chahiye. Aam taur par, agar koi best plan stall `i` ko `s[i] + n - 1` ke baad ke din par rakhta hai, to `n` dinon `s[i] .. s[i] + n - 1` me kam se kam ek khaali hai (sirf `n - 1` doosre stalls hain), aur stall `i` ko us khaali din par le jaane se plan valid rehta hai. To brute force ko har stall ke liye lagbhag `n` candidate din hi chahiye.

Doosra slow idea hai accha greedy rakhna (wo hum aage dhoondhenge) par din 1 se aakhri band hone wale din tak **har** din chalna. Ek fair jisme ek stall din 1 par aur ek din `10^9` par hai, usme loop `10^9` baar chalta hai aur sirf 2 dinon par kaam milta hai.

Ye asal me kitna slow hai? C++ me ek simple loop body acche din me shayad ek second me `10^9` baar chalti hai. Hamare tests ek file me aise 20 fairs rakhte hain, to din-dar-din loop ko lagbhag `2·10^10` steps chahiye: bees second ya zyada, ek second ki limit ke saamne. Ilaaj tez loop nahi hai. Ilaaj ye samajhna hai ki jis din koi stall khula nahi, us din **kuch ho hi nahi sakta**, to us din par khade hone ki zaroorat hi nahi.

### Optimal

Chalo **ek din** ke baare me sochte hain. Aaj din `D` hai. Kuch stalls aaj khule hain aur Riya abhi un par nahi gayi. Aaj ka din kise milna chahiye?

**Greedy rule: us khule stall par jao jo sabse pehle band hota hai, sabse chhota `e`.**

Ye surakshit kyun hai? Chalo **exchange argument** use karte hain. Koi bhi best plan `P` lo. Maan lo greedy din `D` par stall `x` chunta hai, jiska end khule stalls me sabse chhota hai. Dekho `P` din `D` par kya karta hai:

1. `P` bhi din `D` par `x` par jaata hai. Tab `P` pehle se greedy ke saath hai.
2. `P` din `D` par kisi aur stall `y` par jaata hai, aur `x` par baad me, din `D2` par. Dono ko badal do: `x` din `D` par, `y` din `D2` par. Kya ye allowed hai? `x` din `D` par khula hai. Aur `D < D2 ≤ e[x] ≤ e[y]`, to `y` din `D2` par abhi bhi khula hai. Ginti wahi, aur ab plan din `D` par greedy ke saath hai.
3. `P` din `D` par `y` par jaata hai aur `x` par kabhi nahi. Din `D` par `y` ki jagah `x` rakh do. Ginti wahi.
4. `P` din `D` par kisi par nahi jaata. Din `D` par `x` rakh do (aur agar `P` baad me `x` par gaya tha, to wo baad wala din khaali kar do). Ginti wahi rehti hai ya 1 badh jaati hai.

Har case me hum ek best plan ko aise best plan me badalte hain jo din `D` par wahi karta hai jo greedy karta hai. Ye din-ba-din karne se dikhta hai ki greedy ka plan ek best plan hai.

Case 2 ko picture me dekho. Bars windows hain, `x` din 5 ko band hota hai aur `y` din 7 ko. Aaj din 2 hai.

```text
day:        1  2  3  4  5  6  7
x window:      [==========]           e[x] = 5
y window:   [=================]       e[y] = 7
plan P:        y        x             y on day 2, x on day 4
after swap:    x        y             x on day 2, y on day 4
```

Swap ke baad `y` din 4 par baithta hai. Uski window din 7 tak chalti hai, to din 4 theek hai. Swap tabhi fail ho sakta hai jab `y` us din se pehle band ho jaaye jo use milta hai, aur aisa nahi ho sakta, kyunki `y` `x` se pehle band nahi hota, aur `x` us din pehle se khush tha.

> **Note:** Exchange argument ka dhaancha hamesha ek jaisa hota hai: "ek best answer lo jo greedy se pehli jagah par alag hai; us jagah use greedy jaisa badlo; dikhao ki wo abhi bhi valid hai aur bura nahi hua." Yahan khaas line `D2 ≤ e[x] ≤ e[y]` hai: jo stall baad me band hota hai wo hamesha baad wala din le sakta hai.

Ab, "jo khula stall sabse pehle band hota hai" use din-ba-din tezi se kaise dhoondhein? Ye hai **ek key se sort, doosri se heap**:

- Stalls ko khulne ke din `s` se **sort** karo. Ek pointer `i` unpar chalta hai. Din `D` par, har stall jiska `s ≤ D` hai, heap me chala jaata hai.
- **Heap** band hone ke dinon `e` ka min-heap hai. Uska top wo khula stall hai jo sabse pehle band hota hai.
- Top use karne se pehle hum `e < D` wale stalls phenk dete hain. Wo aaj se pehle band ho gaye, to un par kabhi nahi jaaya ja sakta.
- Agar heap khaali hai, to aaj koi stall khula nahi. Hum `D` ko agle stall ke khulne ke din par **jump** karate hain. Beech ka koi din kaam ka nahi.

Ye raha loop:

```python
while i < len(order) or open_ends:
    if not open_ends and i < len(order) and day < starts[order[i]]:
        day = starts[order[i]]
    while i < len(order) and starts[order[i]] <= day:
        heapq.heappush(open_ends, ends[order[i]])
        i += 1
    while open_ends and open_ends[0] < day:
        heapq.heappop(open_ends)
    if open_ends:
        heapq.heappop(open_ends)
        stamps += 1
        day += 1
```

Loop ka har chakkar teen me se ek kaam karta hai: ek stall visit karta hai (din 1 aage badhta hai), ek mara hua stall phenkta hai, ya jump karta hai. Visits aur phenkna har ek zyada se zyada `n` baar hota hai, kyunki har stall heap me ek baar aata hai aur ek baar nikalta hai. Jump tabhi hota hai jab heap khaali ho, aur har jump ke baad kam se kam ek push hota hai. To loop zyada se zyada lagbhag `3n` baar chalta hai, din kitne bhi bade hon.

Chalo pehle sample par haath se chalate hain. Khulne ke din se sort karke stalls hain `1..3`, `1..1`, `2..2`, `2..3`, `5..6`.

```text
day  pushed           heap (ends)   action                  stamps
0    -                -             jump to day 1           0
1    3, 1             1 3           visit the one ending 1  1
2    2, 3             2 3 3         visit the one ending 2  2
3    -                3 3           visit one ending 3      3
4    -                3             3 < 4: throw it away    3
4    -                -             jump to day 5           3
5    6                6             visit the one ending 6  4
```

Chaar stamps. Din 4 par phenka gaya stall un do windows me se ek hai jo din 3 ko khatam hoti hain; din 1, 2 aur 3 sab use ho chuke the, to use kabhi mauka mila hi nahi.

Chalo doosre sample ka teesra fair bhi chalate hain, windows `4..6`, `4..4`, `5..5`. Khulne ke din se sort karke: `4..6`, `4..4`, `5..5`.

```text
day  pushed   heap (ends)   action                  stamps
0    -        -             jump to day 4           0
4    6, 4     4 6           visit the one ending 4  1
5    5        5 6           visit the one ending 5  2
6    -        6             visit the one ending 6  3
```

Din 4 par do stalls khule hain. Heap `4..4` ko top par rakhta hai, kyunki wo pehle band hota hai, aur lamba stall `4..6` rukta hai. Din 6 ko, jab uski baari aati hai, wo abhi bhi khula hai. Teen stamps, saare stalls serve hue.

Aur doosra fair, windows `1000000000..1000000000` aur `1..1000000000`. Sort ke baad lambi wali pehle aati hai. Shuru me heap khaali hai, to code din 1 par jump karta hai, lamba stall push karta hai aur us par jaata hai. Ab heap phir khaali hai aur `day` 2 hai. Agla stall din `10^9` ko khulta hai, to code seedha wahan jump karta hai, use push karta hai aur us par jaata hai. Loop ke do chakkar wo kaam kar dete hain jo din-dar-din chalna ek arab dinon me failata hai.

Ek **galat mod** dekhne laayak hai: "stalls par unke khulne ke din ke kram me jao, har ek ko uski window ke pehle khaali din par". Ye nyaypoorn lagta hai: pehle aao, pehle pao. `s` se sort karo (aur tie par `e` se), aakhri use hua din yaad rakho, aur har stall ko din `max(last + 1, s)` do agar wo abhi bhi uski window me hai.

```python
order = sorted(range(n), key=lambda i: (starts[i], ends[i]))
day = 0
for i in order:
    d = max(day, starts[i])
    if d <= ends[i]:
        stamps += 1
        day = d + 1
```

Windows `4..6`, `4..4`, `5..5` par ye fail hota hai. Tie rule `4..4` ko pehle rakhta hai, aur use din 4 milta hai. Phir `4..6` din 5 le leta hai, aur `5..5` ko apna akela din bhara milta hai: jawab 2, 3 nahi. Ek aur case: `1..3`, `1..3`, `2..2`. Sort ke baad do lambe stalls pehle aate hain aur din 1 aur 2 le lete hain. Stall `2..2` ko din 2 bhara milta hai aur kuch nahi milta: jawab 2. Sahi jawab 3 hai: `1..3` din 1 ko, `2..2` din 2 ko, `1..3` din 3 ko. **Seekh: stalls jis kram me khulte hain, wo wo kram nahi jisme unhe serve karna chahiye. Jaldi ka maap band hone ka din hai, aur faisla har din ka hota hai, har stall ka nahi.**

Ek aur galat mod hai mare hue stalls phenkna bhool jaana. Agar heap me abhi bhi ek stall hai jo din 3 ko band hua aur aaj din 4 hai, to uska end sabse chhota hai, to wo top par baitha hai. Use pop karke ginna ek band stall ka stamp deta hai. Windows `1..1`, `1..1`, `1..1`, `2..2` ye dikhati hain: sahi jawab 2 hai, par phenkne wale step ke bina code saare 4 gin leta hai.

Teesra galat mod hai **galat heap**. Python me `heapq` min-heap hai, jo hume chahiye. C++ me `priority_queue` default me max-heap hai, aur Java me `PriorityQueue` min-heap hai. Agar C++ me `greater<long long>` bhool gaye, to top wo stall hai jo **sabse baad** me band hota hai. Windows `4..6`, `4..4`, `5..5` par max-heap din 4 ko `4..6` par jaata hai, phir din 5 ko kuch nahi phenkta (top `5..5` hai, abhi khula), us par jaata hai, aur din 6 ko `4..4` ko kab ka mara hua paata hai: 3 ki jagah 2 stamps. Code compile hota hai, tez chalta hai aur galat hai. **Seekh: heap use karo to zor se bolo ki top par kaunsa item hona chahiye, phir jaancho ki language ka default wahi item deta hai.**

Hamare proof ke alawa hume kaise pata ki greedy sahi hai? Humne ise waise jaancha jaise har greedy ko jaanchna chahiye: brute force likho, hazaaron chhote random fairs banao (8 stalls tak, din lagbhag 12 tak, bahut saare ties aur bahut saari ek din ki windows), aur dono jawab milao. Har fair par dono milte hain. Khulne ke din wala galat greedy pehle kuch darjan fairs me hi alag ho jaata hai, aur waise hi counter-example `1..3`, `1..3`, `2..2` mila. Chhote cases par brute force tumhara sabse sasta proof checker hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum **khulne** ke din se sort karte hain aur band hone ke dinon ka **min-heap** rakhte hain? Haan.
- Kya hum top use karne se **pehle** `e < day` wale stalls phenkte hain? Haan.
- Kya hum sirf tab jump karte hain jab heap **khaali** ho? Haan. Agar heap me khula stall hai, to aaj ka din kaam ka hai.
- Kya `day` kaafi bada hai? Ye `10^9 + 4·10^4` tak pahunch sakta hai, jo abhi bhi 32-bit `int` me aata hai, par hum ise 64-bit `long long` / `long` me rakhte hain taaki `day + 1` ki kabhi chinta na ho.
- Kya loop khatam hota hai? Har chakkar ya push karta hai, ya pop, ya aise din par jump karta hai jahan agla kaam push hai, to haan.

[[code-tabs]]

C version apna chhota min-heap khud likhta hai, kyunki C me priority queue nahi hai. JavaScript version ek chhoti class se yahi karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to ek visit hai (heap ka top aaj ka din leta hai) ya phenkna (aaj se pehle band hua stall heap chhodta hai).

[[visual:stamp-a-day-dry-run]]

### Time complexity kya hai?

Sorting `O(n log n)` leti hai. Har stall ek baar push aur ek baar pop hota hai, har baar `O(log n)` me. Jumps zyada se zyada `n` hain. To Time complexity har fair ke liye `O(n log n)` hai, aur saare fairs par `O(N log N)`, jahan `N ≤ 4·10^4` kul stalls hain. Ye din ke numbers kitne bade hain is par nirbhar nahi karti.

### Space complexity kya hai?

Sorted order aur heap zyada se zyada `n` items rakhte hain: `O(n)`.

Sabse bade fair ke liye ye order array me `4·10^4` numbers aur heap me zyada se zyada utne hi hain, zyada se zyada kuch megabytes. Iske ulat brute force `n^2` tak candidate dinon ki table rakhta hai, jo ek aur wajah hai ki wo sirf chhote tests par chalta hai.

### Dilchasp observations

- Jawab sirf is par nirbhar hai ki **kaunse din use hue**, is par nahi ki kis stall ne use kiye. Isiliye proof me do stalls ko badalna muft hai.
- Yahi greedy kuch aur bhi kehta hai: agar kisi pal heap me `h` stalls hain jo sab din `X` tak band hote hain, aur `X` tak `h` se kam din bache hain, to unme se kuch chhootenge hi. Hamara code theek wahi chhodta hai jo majboori me chhootte hain.
- Heap ko kabhi khulne ke din jaanne ki zaroorat nahi. Stall khul gaya, to sirf uska band hone ka din maayne rakhta hai.
- Stamps ki ginti har visit par theek 1 badhti hai aur kabhi kam nahi hoti. Yahan koi undo nahi: ek baar stall visit hua, to exchange argument batata hai ki wo chunaav hamesha ke liye surakshit tha.
- Ek doosra sahi greedy bhi hai: stalls ko **band** hone ke din se sort karo, aur har ek ko `s[i]` se pehla khaali din do. "Pehla khaali din" tezi se dhoondhne ke liye ek khaas structure chahiye (dinon par disjoint set union, din compress karke). Heap wala version zyada simple hai.

### Jump surakshit kyun hai

Jump `day` ko uski abhi ki value se seedha agle khulne ke din par le jaata hai, shayad laakhon din chhod kar. Kya un chhode gaye dinon me se koi kaam ka ho sakta tha? Koi din tabhi kaam ka hai jab us din koi bina visit kiya stall khula ho. Jab hum jump karte hain, heap khaali hai, to ab tak khula har stall ya to visit ho chuka hai ya band ho chuka hai. Har stall jo abhi nahi khula, wo agle khulne ke din ya uske baad khulta hai. To har chhode gaye din par koi bina visit kiya stall khula nahi, aur use chhodne me kuch nahi jaata.

### Aam galtiyan

- Stalls ko **khulne** ke din ke kram me serve karna: sample 2 ka jaal aur `1..3`, `1..3`, `2..2` wala case.
- Min-heap ki jagah **max-heap**: ye sabse zyada samay wale stall ko serve karta hai aur jaldi wale bekaar kar deta hai.
- Band stalls phenkna bhool jaana: pehle se band stalls ke stamps gin leta hai.
- Din 1 se har din chalna: sahi, par door-door windows wale fair par `10^9` steps.
- Heap khaali na ho tab bhi jump karna: wo din chhod deta hai jin par koi khula stall visit ho sakta tha.

### Tests har galti ko kaise pakadte hain

Anti tests upar ke slow aur galat ideas ke liye bane hain. Bees fairs, jinme aadhe stalls din 1 ke paas aur aadhe din `10^9` ke paas hain, din-dar-din chalne ko kai second tak chalate hain. Jaal pattern se bane bade fairs (kuch lambi windows jo utne hi ek din wale stalls se ek din pehle khulti hain) khulne ke din wala kram todte hain. Jin fairs me bahut saare ek din wale stalls ek hi din share karte hain, wo heap ke top par mare hue stalls chhodte hain, to jo code unhe phenkna bhoolta hai wo zyada ginta hai. Aur alag-alag dinon par `4·10^4` ek din wale stalls ka ek fair jaanchta hai ki sabse bada jawab sahi aata hai.

### Edge cases jo hamare tests jaanchte hain

Ek akela stall; same window wale bahut stalls; ek hi din par bahut saare ek din wale stalls; ek lambi window ke andar ghusi windows; jaal jahan lambi windows pehle khulti hain; ek hi fair me din 1 aur din `10^9` ke stalls; `4·10^4` ek din wale stalls jinhe sabko stamp milta hai; aur ek file me hazaaron chhote fairs.

### Interview follow-ups

- "Batao kaunse stall ko kaunsa din mila." Heap me band hone ke din ke saath stall ka number rakho, aur har visit par `(day, stall)` note karo.
- "Har stall par `c[i]` baar alag-alag dinon par jaana hai." Jab tak stall khula hai, use ek kam visit ke saath wapas push karo: wahi greedy chalta hai.
- "Riya ek din me do stalls par ja sakti hai." Har din heap se do tak stalls pop karo; exchange argument nahi badalta.
- "Har stamp ki ek value hai, kul value sabse zyada karo." Niyam poora badal jaata hai: ab band hone ke din se sort karo aur **values** ka min-heap rakho, jab dinon ke liye bahut stalls lad rahe hon to sabse sasta chhod do. Ye lesson ka deadline-aur-fee wala idea hai, par der se shuru hone wali windows ke saath isme zyada dhyan chahiye.
- "Stalls online aate hain: stall `i` ke baare me tumhe din `s[i]` ko hi pata chalta hai." Hamara code pehle se aise hi chalta hai. Ye kabhi kisi stall ko uske khulne ke din se pehle nahi dekhta, to ye chhupa hua online algorithm hai.
- "Kitne din Riya kisi stall par nahi jaati jabki koi stall abhi aane wala hai?" Jumps se chhode din aur heap khaali hone par gaye din gino; wahi loop ek aur counter se ye de deta hai.

**Reflection: jo greedy tay karta hai "ye din kise mile", wo tab surakshit hai jab wo sabse jaldi wale item ko pehle serve kare; heap sabse jaldi wale item ko top par rakhta hai, aur khaali dinon par jump karna kaam ko calendar ke size se azaad rakhta hai.**
