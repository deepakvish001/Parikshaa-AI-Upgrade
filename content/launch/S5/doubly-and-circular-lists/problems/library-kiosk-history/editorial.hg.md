## Samasya

**Library kiosk `home` se shuru hokar pages ki history rakhta hai. `q` commands (`visit x`, `back k`, `forward k`) chalao aur har ek ke baad screen par jo page hai wo print karo. History ko ek doubly linked list me rakho.**

```text
Input            Output
8                menu
visit menu       results
visit results    exams
visit exams      menu
back 2           results
forward 1        notices
visit notices    notices
forward 3        home
back 9
```

Teen visits se `home, menu, results, exams` bante hain. `back 2` menu dikhata hai, `forward 1` results. notices kholne se exams phenk diya jaata hai, to `forward 3` ke paas jaane ki jagah nahi. `back 9` ke peeche sirf 3 pages hain, to wo home par ruk jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab tay karte hain: "visit karne par aage wale pages ka kya hota hai?", "agar `k` bahut bada ho to?" aur "kya ek hi naam ki do visits ek hi entry hain?"

Chalo statement ko uske **key hisson** me todte hain:

- History pages ki ek **line** hai, aur unme se ek **current page** hai.
- `visit x` current page ke **theek baad** ek naya page rakhta hai aur wahan chala jaata hai.
- Visit aage wale har page ko **phenk deta** hai.
- `back k` aur `forward k` line par chalte hain, par **siron ke paar kabhi nahi**.
- **Har** command ke baad hum ek line print karte hain: current page.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
string visitPage(const string& page);   // returns the page now shown
string goBack(long long k);             // returns the page now shown
string goForward(long long k);          // returns the page now shown
```

Teeno ek hi shared pointer `cur` par kaam karte hain, jo screen wale page ka node hai. Har ek `cur` badalta hai aur uske page ka naam lautata hai.

### Input ke baare me sawaal

- Kya kisi visit se pehle `back` aa sakta hai? **Haan**, aur tab peeche kuch nahi hota: hum `home` par rehte hain.
- Kya `k` us taraf ke pages se bada ho sakta hai? **Haan.** Hum jitna ho sake utna jaate hain.
- Kya naam dohra sakta hai? **Haan.** Har visit ek **nayi** entry hai, naam same ho tab bhi.
- Kitni commands? **5 · 10^4 tak.**
- `k` kitna bada ho sakta hai? **10^6 tak**, par saare `k` ka **jod** zyada se zyada `10^6` hai.

### History ke baare me sawaal

- Kya history ke aakhir me ki gayi visit kuch phenkti hai? **Nahi.** Aage kuch hai hi nahi, to kuch nahi jaata.
- Kya `back` ya `forward` kabhi history ko badalte hain? **Nahi.** Sirf `visit` use badalta hai.
- Kya page `home` kabhi phenka ja sakta hai? **Nahi.** Visit sirf current page ke **aage** wale pages phenkti hai, aur `home` kabhi kisi ke aage nahi hota.

`home` wale jawab par ek line aur: history ka pehla page hamesha pehla hi rehta hai. Har visit current jagah par jodti hai aur daayan hissa kaatti hai, baayan kabhi nahi.

### Output ke baare me sawaal

- Kitni lines print karte hain? **Theek `q`**, har command ki ek.
- Page command se pehle print karte hain ya baad me? **Baad me.**
- Kya kabhi khaali jawab hota hai? **Nahi.** Hamesha ek current page hota hai, kam se kam `home`.
- Jab move 0 steps chale tab kya print karte hain? **Wahi page phir se.**

> **Note:** `k` ke **jod** ki seema maayne rakhti hai. Ye batati hai ki hum har step par ek page chal sakte hain. Iske bina, hazaar baar `back 1000000000` ke liye ek smart idea chahiye hota, jaise index wala array.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. History ko boxes ki tarah likhte hain aur current page ko brackets se mark karte hain.

```text
start            [home]
visit a          home  [a]
visit b          home  a  [b]
back 1           home [a]  b
visit c          home  a  [c]          (b is gone)
forward 1        home  a  [c]          (nothing ahead)
```

**Kyun ye example?** Ye samasya ka dil hai. `back 1` ke baad page `b` `a` ke aage hai. `c` ki visit `a` ke theek baad jaati hai, aur `b` gayab ho jaata hai. Baad ka `forward` ab `b` tak nahi pahunch sakta.

```text
start            [home]
back 3           [home]
forward 2        [home]
```

**Kyun ye example?** Dono moves ke paas bilkul jagah nahi. Jawab wahi page hai, phir se print hua. Ye dikhata hai ki "jitna ho sake" ka matlab 0 steps bhi ho sakta hai.

```text
visit lab        home  [lab]
visit lab        home  lab  [lab]
back 1           home  [lab]  lab
```

**Kyun ye example?** Do entries ka naam same hai. `back 1` se pehle aur baad print hua text same dikhta hai, par kiosk khisak chuka hai. Agar hum pages ko naam se rakhte (jaise ek set me), to dono mil jaate aur aage ke moves galat hote.

Haath se chalane ke liye hum pehla sample lenge: isme visits, dono moves, kata hua forward hissa, aur ek bahut lamba move hai.

Kuch observations:

- History hamesha pehle page se aakhri page tak **ek seedhi chain** hai.
- `back` aur `forward` sirf `cur` khiskaate hain; ye kabhi nodes jodte ya hatate nahi.
- `visit` sirf `cur` aur naye node ko chhoota hai. Kate hue pages par koi kaam nahi: hum bas unki taraf point karna band kar dete hain.
- Kisi page tak sirf `cur` se chal kar, ek-ek link karke, pahuncha ja sakta hai.

### Brute force

Sabse seedha idea naamon ki ek saadi list aur current page ka ek index `idx` hai:

```python
pages = ["home"]
idx = 0
# visit x:
del pages[idx + 1:]
pages.append(x)
idx = len(pages) - 1
# back k:
idx = max(0, idx - k)
# forward k:
idx = min(len(pages) - 1, idx + k)
```

Ye sahi hai, aur chhota hai. Sach to ye hai ki array me moves ko chalna bhi nahi padta: `max` aur `min` index ko turant seema me rakh dete hain. To linked list kyun? Kyunki ye chapter history ko do arrows wale nodes ki tarah **dekhne** ke baare me hai, aur yahi tasveer aage hume LRU cache aur text editor ka cursor deti hai, jahan array kaafi nahi. Array wala idea yaad rakho; follow-ups me hum us par wapas aayenge.

### Optimal

Har page ek node hai jisme teen fields hain: naam, `prev` (peeche wala page) aur `next` (aage wala page). Ek pointer `cur` screen wale page ko mark karta hai.

- **visit x:** naam `x` ka ek node `node` banao. Use `cur` ke baad jodo: `node.prev = cur`, `cur.next = node`. `node.next` khaali chhodo. Khisko: `cur = node`.
- **back k:** zyada se zyada `k` baar dohraao: agar `cur.prev` hai, to `cur = cur.prev`; warna ruko.
- **forward k:** wahi, `next` ke saath.

Visit ke baad forward hissa kyun gayab hai? Purana `cur.next` aage ka pehla page tha. Hum `cur.next` ko naye node se overwrite karte hain. Ab rakhe gaye hisse ka koi arrow purane pages ki taraf point nahi karta, aur koi walk unhe nahi pahunch sakti. Wo abhi bhi memory me (ya array pool me) hain, par **unreachable** hain, aur hume bas itna hi chahiye.

> **Note:** Hum purane next page ka `prev` kuch set nahi karte. Wo abhi bhi `cur` ki taraf peeche point karta hai, par us purane page tak koi nahi pahunch sakta, to uske arrows ab kabhi maayne nahi rakhte. Ek arrow, `cur.next`, kaatna kaafi hai.

Ye raha Python me `back k` ka walk, array pool ke saath (`prv[node]` peeche wala node hai, `-1` matlab koi nahi):

```python
steps = 0
while steps < k and prv[cur] != -1:
    cur = prv[cur]
    steps += 1
```

Loop ke paas rukne ki **do** wajah hain: `k` steps ho gaye, ya peeche koi page nahi. Dono saadharan ant hain, aur dono me current page hi jawab hai.

Chalo pehla sample haath se chalate hain. Node numbers pool ke indexes hain; node 0 `home` hai.

```text
command          what happens                         chain (current in [ ])         print
visit menu       node 1 after node 0                  home [menu]                    menu
visit results    node 2 after node 1                  home menu [results]            results
visit exams      node 3 after node 2                  home menu results [exams]      exams
back 2           2 steps: 3 -> 2 -> 1                 home [menu] results exams      menu
forward 1        1 step: 1 -> 2                       home menu [results] exams      results
visit notices    node 4 after node 2; nxt[2] = 4      home menu results [notices]    notices
forward 3        nxt[4] = -1: 0 steps                 home menu results [notices]    notices
back 9           3 steps: 4 -> 2 -> 1 -> 0, then stop [home] menu results notices    home
```

`visit notices` wali row dekho. Usse pehle `nxt[2]` 3 (exams) tha. Uske baad `nxt[2]` 4 hai. Node 3 pool me abhi bhi hai, aur `prv[3]` abhi bhi 2 hai, par rakhi gayi chain se koi walk ab kabhi node 3 tak nahi pahunchti.

Output `menu, results, exams, menu, results, notices, notices, home` hai, expected jaisa hi.

Chalo doosra sample bhi chalate hain, kyunki ye sire aur dohraaye naam jaanchta hai:

```text
command      what happens                          chain (current in [ ])     print
back 1       prv[0] = -1: 0 steps                  [home]                     home
visit lab    node 1 after node 0                   home [lab]                 lab
visit lab    node 2 after node 1                   home lab [lab]             lab
back 1       1 step: 2 -> 1                        home [lab] lab             lab
forward 5    1 step: 1 -> 2, then nxt[2] = -1      home lab [lab]             lab
back 2       2 steps: 2 -> 1 -> 0                  [home] lab lab             home
forward 1    1 step: 0 -> 1                        home [lab] lab             lab
```

Lagaatar chaar lines `lab` print karti hain, par pointer node 1, 2, 1 aur 2 par hai. Sirf print hua text nahi batata ki hum kahan hain; node batata hai. Isiliye dohraaye naamon wala test achha test hai: jo solution do `lab` entries ko mila deta hai wo kuch der tak `lab` hi print karta hai, aur sirf `back 2` ya `forward 1` par galat hota hai.

### Kaatna kaafi kyun hai

Daawa "`cur.next` ko overwrite karna poora forward hissa hata deta hai" dhyaan se jaanchna chahiye, kyunki ye bahut sasta lagta hai.

Is program ki har walk `cur` se shuru hoti hai aur `prev` ya `next` links par chalti hai. Wo kin nodes tak pahunch sakti hai? Peeche jaate hue wo `prev` links par chalti hai. Rakhe gaye node ka har `prev` link ek rakhe gaye node ki taraf point karta hai, kyunki rakhe gaye node ka `prev` uski visit ke waqt set hua tha, aur us pal uske peeche wala page current page tha, jo rakha gaya hai. `cur` se aage jaate hue walk `next` links par chalti hai. Kaatne ke baad `cur.next` naya node hai, aur naye node ka `next` khaali hai. To forward walk sirf naya node dekhti hai.

Baad me peeche aur phir aage jaane ka kya? Naye node se peeche jaana rakhe gaye nodes se guzarta hai. Har rakhe gaye node ka `next` agle rakhe gaye node ki taraf point karta hai, sivaay purane `cur` ke, jiska `next` humne abhi overwrite kiya. To koi forward walk kabhi purane pages me nahi ghusti. Purane pages ek ped ki us daal jaise hain jis par ab koi nahi chadhta.

> **Note:** Purane forward pages ab bhi rakhi gayi chain ki taraf **peeche** point karte hain. Ye nuksaan nahi karta: unreachable node se **bahar** jaane wale arrows maayne nahi rakhte, sirf **andar** aane wale. Jab bhi list kaato, ye jaanchne ki aadat achhi hai.

Ek galat mod jo dekhna chahiye: "visit ek insert hai, to naye node ko `cur` aur `cur.next` ke beech daal dete hain".

```python
node = new_node(x)
after = nxt[cur]
prv[node] = cur
nxt[node] = after        # keeps the old forward pages!
if after != -1:
    prv[after] = node
nxt[cur] = node
cur = node
```

Ye ek bilkul sahi O(1) insert hai, aur yahan galat hai. Pehle sample par ye notices ke baad exams rakh leta hai, to `forward 3` rukne ki jagah exams par chala jaata hai. **Seekh: visit "insert aur kaato" hai, sirf "insert" nahi. Padho ki command baaki list ke saath kya karti hai, sirf ye nahi ki naya node kahan jaata hai.**

Doosra galat mod: "agar peeche `k` se kam pages hain, to move namumkin hai, to ruke raho". Statement iska ulta kehta hai: jitna ho sake utna jao. Pehle sample par `back 9` ko `home` tak pahunchna chahiye, `notices` par rukna nahi.

Teesra galat mod crash hai. Ek learner har move ko ek saade `for` loop se likhta hai (yahan back wala move; forward wala `next` ke saath wahi hai):

```java
for (long s = 0; s < k; s++) cur = cur.prev;
```

Pehle sample par notices ki visit ke theek baad `forward 3` aakhri page par `cur = cur.next` chalata hai, aur `cur` `null` ban jaata hai. Agla step `null.next` padhta hai aur program `NullPointerException` phenkta hai. Array pool ke saath yahi bug index `-1` padhta hai. **Seekh: list par har walk ko ek rukne ka niyam chahiye jo link follow karne se pehle use dekhe.**

### Kya sentinels chahiye?

Lesson ne do sentinel nodes, `head` aur `tail`, use kiye the taaki insert aur delete kabhi `null` se na milein. Yahan pehla node, `home`, kabhi delete nahi hota, aur hum uske pehle kabhi insert nahi karte. Aakhri node badalta hai, par visit hamesha naye node ka `next` "koi nahi" set karti hai, to hatane layak koi special case nahi. "Koi nahi" sirf do loops me maayne rakhta hai, aur wahan hum use dekhna **chahte** hain: "koi nahi" hi rukne ka signal hai. To saadi doubly list simple choice hai. Agar koi follow-up history se pages delete karne ko kehta, to sentinels phir kaam aate.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya visit `cur.next` ko overwrite karti hai (forward hissa kaat kar)? Haan.
- Kya naye node ka **koi** next nahi? Haan, `-1` / `null`.
- Kya loops **dono** sharton par rukte hain, `k` steps ya link nahi? Haan.
- Kya `k` 64-bit type me hai? Ye zyada se zyada `10^6` hai, to `int` theek hai, par `long long` ka koi kharcha nahi.
- Kya hum **har** command ke baad print karte hain, 0 steps wale move ke baad bhi? Haan.
- Kya naam strings ki tarah compare hote hain, kabhi keys ki tarah use nahi hote? Haan: hum kabhi page ko naam se nahi dhoondhte.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har visit `cur` ke baad ek node jodti hai, aur har move ginta hai ki apne `k` me se kitne steps wo sach me chal paaya.

[[visual:kiosk-dry-run]]

### Time complexity kya hai?

Visit O(1) hai: ek naya node aur teen link updates. `k` steps ka move zyada se zyada `k` link walks leta hai, aur saare `k` ka jod zyada se zyada `10^6` hai. Time complexity `O(q + K)` hai, jahan `K` saare `k` ka jod hai, to zyada se zyada lagbhag `5 · 10^4 + 10^6` saade steps.

Ye array wale brute force se kaise milta hai? Yahan dono kaafi tez hain. Array version ka `del pages[idx + 1:]` utna kharcha karta hai jitne pages wo hatata hai, par har page zyada se zyada ek baar hatta hai, to saari commands par ye bhi `O(q)` hai. Fark moves me hai: array index ko O(1) me seema me rakhta hai, jabki list chalti hai. `k` ke jod ki seema hi walk ko surakshit banati hai.

### Space complexity kya hai?

Har visit ka ek node aur `home` node: zyada se zyada `q + 1` nodes, to `O(q)`. Kate hue nodes pool me rehte hain; zyada se zyada `5 · 10^4 + 1` nodes ke saath ye koi dikkat nahi.

### Dilchasp observations

- Kate hue pages hamare pool me kabhi free nahi hote. Lambe chalne wala program `new` nodes ko `delete` karta; is program ke ek run ke liye ye maayne nahi rakhta.
- Pehla node, `home`, kabhi kat nahi sakta: kaatna sirf `cur` ke daayen hota hai.
- History bina sentinels ki doubly list hai. Yahan ye theek hai kyunki hum beech me kabhi delete nahi karte; hum sirf `cur` ke baad jodte hain aur daayen kaatte hain.

### Aam galtiyan

- Visit par forward hissa rakhna (insert aur kaatne ki jagah saadharan insert).
- `k` bahut bada ho to chalne se mana karna, jitna ho sake utna chalne ki jagah.
- Ant jaanche bina `k` steps chalna: pointer `null` ban jaata hai aur agla step crash hota hai.
- Pages ko naam se set ya map me rakhna: `lab` ki do visits do entries hain.
- History ko `home` ki jagah khaali shuru karna: sabse pehle `back 1` ke paas dikhane ko koi page nahi hoga.
- Sirf moves ke baad, ya sirf visits ke baad print karna.

### Edge cases jo hamare tests jaanchte hain

Bilkul shuru me `back` aur `forward`, `k = 10^6`, `home` naam ke page ki dobara visit, pehle page tak peeche jaane ke theek baad visit, us taraf ke pages se ek zyada `k`, bahut se dohraaye naam, aur sabse bade output ke saath `5 · 10^4` commands.

### Interview follow-ups

- "`back k` ko O(1) banao, chahe `k` ka jod bahut bada ho." History ko ek array me index `idx` aur ek `last` index ke saath rakho. Visit `pages[idx + 1] = x` aur `last = idx + 1` set karti hai; back `idx = max(0, idx - k)` hai; forward `idx = min(last, idx + k)` hai. Har command O(1) hai.
- "Poori history current page mark karke dikhao." Pehle node se ant tak ek baar chalo: O(lambai).
- "History ko aakhri 100 pages tak seemit karo." Jab chain 100 se lambi ho, pehla node hata do: `prev` aur `next` ke saath ye bhi O(1) hai.
- "Do kiosk kuch share nahi karte, par ek teacher ek history ko doosre me copy karna chahti hai." Chain par chalo aur naye nodes banao; kate hue pages copy nahi hote, kyunki wo reachable nahi.
- "Bina chale gino ki aage kitne pages hain." Ek counter `ahead` rakho: visit use 0 karti hai, back chale gaye steps jodta hai, forward unhe ghataata hai. Yahi idea peeche ke steps bhi deta hai.

**Reflection: doubly list tumhe pakde hue node se dono taraf chalne deti hai, aur ek overwrite kiya hua arrow list ka poora hissa kaat sakta hai; hamesha poochho ki command jo node jodti hai uske aas-paas ke nodes ke saath kya karti hai.**
