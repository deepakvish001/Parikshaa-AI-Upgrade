## Samasya

**Card `i` par ek number `value` hai aur uske baad wale card ka number `next` (0 matlab end). Card `h` se shuru karke, khoj jis order me cards par jaati hai usi order me unki values print karo.**

```
Input:
5 3
40 0
10 5
70 2
20 0
55 1

Output:
70 10 55 40
```

Khoj card 3 se shuru hoti hai, jis par 70 hai aur likha hai "card 2 par jaao". Card 2 par 10 hai aur likha hai "card 5 par jaao". Card 5 par 55 hai aur likha hai "card 1 par jaao". Card 1 par 40 hai, aur uska next 0 hai, to khoj khatam. Card 4 nakli hai: raaste ka koi card uski taraf ishara nahi karta.

## Samasya samjho

Turant code par mat koodo. Kaam aasaan lagta hai, aur hai bhi, par isme 2 chhote jaal hain. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me jab input me "agle item ka index" ho, to ek saath 2 cheezein poochho: "index 0-based hai ya 1-based?" aur "end ko kya batata hai?" Yahan wo 1-based hai, aur 0 end batata hai.

Statement ko tod kar dekho:

- **Ek card 2 numbers hai jo saath chalte hain.** `value` wo hai jo hum print karte hain. `next` wo hai jahan hum jaate hain.
- **Cards 1 se `n` tak numbered hain.** Card ka number input me uski line hai: pehli card line card 1 hai.
- **`next = 0` matlab ruko.** 0 kabhi card number nahi hota, isliye wo safely "koi agla card nahi" ka matlab de sakta hai.
- **Kuch cards par khoj kabhi nahi jaati.** Wo kahin bhi ishara kar sakte hain, ek doosre ki taraf ya raaste ke kisi card ki taraf bhi. Hum bas un tak kabhi nahi pahunchte.
- **Raasta kabhi card nahi dohraata.** To khoj zyada se zyada `n` cards ke baad khatam hoti hai.

Hal pata nahi, par dhaancha pata hai:

```
read n cards -> start at card h -> print and follow next until it is 0
```

Is dhaanche ka ek naam hai. Items ki aisi chain jisme har item jaanta hai ki agla kahan hai, **linked list** kehlati hai. Yahan link ek card number hai, array me ek index. S5 ke linked list chapter me link kisi doosre object ka pointer ya reference hoga. "End tak link follow karo" ka idea wahi hai.

### Input ke sawaal

- Kitne cards? **1 se 10^5 tak.**
- Khoj kahan se shuru hoti hai? **Card `h` se, 1 ≤ h ≤ n.**
- Value kitni badi? **0 se 10^9 tak.** Ye `int` me aa jaati hai. Value 0 ek normal value hai, end ka nishaan nahi.
- `next` kya ho sakta hai? **0 se `n` tak.** 0 end hai; baaki kuch bhi card number hai.
- Kya raasta wapas ghoom sakta hai? **Nahi.** Statement vaada karta hai ki koi card do baar nahi aata.

### Output ke sawaal

- Kitne numbers print karte hain? **Jitne cards par khoj jaati hai: kam se kam 1 (khud card `h`) aur zyada se zyada `n`.**
- Kya ye sirf 1 number ho sakta hai? **Haan,** jab card `h` ka next = 0 ho.
- Kya print karte hain, card numbers ya values? **Values.** Ye aam chook hai.

Ab kaam pata hai: cards ko aise rakho ki "card x par jaao" tez ho, aur chalo.

## Hal tak pahuncho

Chalo kuch khojein haath se follow karte hain.

**Example 1:** `n = 5, h = 3`, cards `(40, 0), (10, 5), (70, 2), (20, 0), (55, 1)` → `70 10 55 40`.

**Kyun ye example?** Raasta idhar udhar koodta hai: 3, 2, 5, 1. Ye card numbers ke order me nahi chalta, aur 1 card nakli hai. Jo hal cards ko bas input order me print karta hai, wo turant fail hota hai.

**Example 2:** `n = 3, h = 2`, cards `(5, 0), (8, 0), (9, 1)` → `8`.

**Kyun ye example?** Khoj ek hi card ki hai. Card 3 card 1 ki taraf ishara karta hai, par card 3 ki taraf koi ishara nahi karta, aur card 2 turant khatam ho jaata hai. Loop ko lambai 1 wala raasta sambhalna chahiye.

**Example 3:** `n = 4, h = 4`, cards `(11, 0), (22, 1), (33, 2), (44, 3)` → `44 33 22 11`.

**Kyun ye example?** Raasta aakhri card se pehle card tak neeche chalta hai. Har link "mujhse pehle wala card" hai. Is tarah ke test me index ki galtiyan saaf dikh jaati hain.

Humne haath se kya kiya? Humne **current card** par ek ungli rakhi. Uski value padhi, phir uska next dekha, aur ungli us card par le gaye. Jab next 0 tha, ruk gaye. Baaki cards ko dekhne ki kabhi zaroorat nahi padi.

Observations:

- Har kadam par humhe sirf 1 cheez chahiye: "mujhe card number x do". Agar wo turant ho, to har kadam turant hai.
- Chalna har card par zyada se zyada ek baar jaata hai, to zyada se zyada `n` kadam hain.
- Har card ke 2 numbers saath chalte hain, to unhe saath rakhna chahiye, 1 object ki tarah.

### Brute force

Seedha tareeka hai cards ko ek list me rakhna aur har kadam par chahiye wala card dhoondhna:

```
cards = list of (number, value, next)
want = h
while want != 0:
    for each (number, value, next) in cards:
        if number == want:
            print value
            want = next
            stop searching
```

Ye sahi hai. Ye har baar sahi card dhoondhta hai, kyunki har card apne number ke saath list me hai. Par har search saare `n` cards dekh sakti hai, aur khoj `n` cards lambi ho sakti hai. Sabse bure case me n = 10^5 par ye n · n = 10^10 checks hain. C++ ko bhi iske liye kai seconds chahiye.

> **Note:** "Is number wala item poori list me dhoondho" is baat ka ishara hai ki number ek index hona chahiye. Jab numbers 1 se `n` hon, to array O(1) me seedha access deta hai.

Brute force chhote tests ke liye phir bhi achha checker hai.

### Optimal

Card `i` hamesha input ki `i`-vi card line hai. To agar card `i` ko array ke index `i` par rakhein, to "mujhe card x do" bas `nodes[x]` hai. Koi search nahi.

**Type.** Ek card 2 `int` fields hai, `value` aur `next`. C++ me:

```cpp
struct Node {
    int value;
    int next;
};
vector<Node> nodes(n + 1);   // nodes[0] is never used
```

Java me record theek baithta hai: `record Node(int value, int next) {}`, aur ek array `Node[] nodes = new Node[n + 1]`. Yahan record sahi hai kyunki padhne ke baad card kabhi nahi badalta. Python me reference `__slots__ = ("value", "next")` wali ek chhoti class leta hai, jo har object ko chhota aur tez rakhti hai.

**Size n + 1 kyun?** Arrays index 0 se shuru hote hain, par cards 1 se. Humare paas 2 chunav hain:

- Array ko 1 lamba banao aur `nodes[0]` khaali chhodo. Tab card `i` index `i` par hai, aur link `next` bilkul jaisa hai waisa use hota hai.
- Array theek `n` lamba banao, card `i` ko index i − 1 par rakho, aur jo **har** index use karo usme se 1 ghatao: head aur har link.

Dono sahi hain. Pehla safe hai, kyunki bhoolne ko kuch nahi. Iska kharch 1 khaali slot hai. Reference yahi use karta hai.

**Chalna.** 1 variable, `cur`, yani current card, wala ek loop:

```
cur = h
while cur != 0:
    print nodes[cur].value
    cur = nodes[cur].next
```

Chalo Example 1 par chalate hain. cur = 3: 70 print karo, cur = 2. 10 print karo, cur = 5. 55 print karo, cur = 1. 40 print karo, cur = 0. Ruko. Output: 70 10 55 40. Sahi.

Chalo Example 3 bhi jaanchte hain, jahan har link peeche ki taraf hai. Array me nodes[1] = (11, 0), nodes[2] = (22, 1), nodes[3] = (33, 2) aur nodes[4] = (44, 3) hain. cur = 4: 44 print karo, cur = 3. 33 print karo, cur = 2. 22 print karo, cur = 1. 11 print karo, cur = 0. Ruko. Output: 44 33 22 11. Phir sahi, aur kahin ek bhi − 1 ki zaroorat nahi padi.

Loop ka khatam hona pakka kyun hai? Har kadam naye card par jaata hai, kyunki koi card do baar nahi aata. Sirf `n` cards hain, to zyada se zyada `n` kadam ke baad next 0 hona hi chahiye. Yahi baat running time bhi deti hai: zyada se zyada `n` kadam, har ek O(1).

Ab lalchane wala galat mod. Maan lo tum cards doosre tareeke se rakhte ho, card `i` index i − 1 par, aur h − 1 se shuru karna yaad rakhte ho. Par loop ke andar `cur = nodes[cur].next` likh dete ho, − 1 bhool kar. Ye theek lagta hai, aur Example 2 bhi pass kar leta hai, jahan khoj ek hi card ki hai. **Lekin ye galat jawab deta hai!** Example 1 dekho. Hum index 2, yani card 3 se shuru karte hain aur 70 print karte hain. Uska next 2 hai, matlab card 2. Par code **index** 2 par jaata hai, jo phir card 3 hai. Wo 70 baar baar print karta hai. Agar code me bahut der chalne ke khilaaf guard ho, to wo kuch der baad rukta hai aur `70 70 70 70 70 70` print karta hai. Guard ke bina wo kabhi nahi rukta. 0-based storage ko 1-based links ke saath milana is samasya ka classic off-by-one bug hai.

Doosra galat mod recursion hai. Chalna recursion se likhna aasaan hai:

```
def walk(cur):
    if cur == 0: return
    print nodes[cur].value
    walk(nodes[cur].next)
```

Ye sahi hai, aur samples par chalta hai. Par har card 1 nested call jodta hai, aur khoj 10^5 cards lambi ho sakti hai. Python default me lagbhag 1000 nested calls par ruk jaata hai aur `RecursionError` deta hai. Tum `sys.setrecursionlimit` se limit badha sakte ho, aur naye Python versions aksar bach jaate hain. Par purane versions asli call stack khatam hone par poora program crash kar sakte hain, aur har call memory leti hai. Java me 10^5 gehri recursion chhote default stack par `StackOverflowError` par khatam ho sakti hai. C++ me ye aksar stack me aa jaati hai, par lambi chain nahi aayegi. Loop ko 1 variable chahiye, lambai kuch bhi ho. Yahan recursion ki koi wajah nahi.

> **Note:** Agar recursion sirf ek taraf jaati hai, ek call ke baad doosri, bina branching ke, to wo bhes badla hua loop hai. Loop likho.

**Value ya reference?** C++ reference me line `const Node& node = nodes[cur];` dekho. `&` `node` ko vector ke andar wale card ka doosra naam bana deta hai, to kuch copy nahi hota. `&` ke bina `Node node = nodes[cur];` 2 fields copy karta. 8 bytes ke liye ye sasta hai, par bade struct ke liye nahi, aur aadat maayne rakhti hai. Java me `Node node = nodes[cur];` hamesha ek **reference** copy karta hai: `node` aur `nodes[cur]` ek hi object ke 2 naam hain. Kuch copy nahi hota, aur record badal nahi sakta, isliye doosre naam se kuch galat nahi ho sakta.

**Objects ka 1 array, ya numbers ke 2 arrays?** Tum 2 saade arrays bhi rakh sakte ho, `value[]` aur `next[]`, bina kisi type ke. Ye chalta hai, aur Java me memory bhi bachata hai: `Node[]` 10^5 references plus 10^5 alag objects rakhta hai, har ek ka apna header, jabki 2 `int[]` arrays sirf numbers rakhte hain. C++ me aisa koi kharch nahi: `vector<Node>` har card ke 2 fields bagal bagal rakhta hai, 8 bytes per card, 10^5 cards ke liye 800 KB. Type saafgoi me jeetta hai. `nodes[cur].next` wahi kehta hai jo uska matlab hai, aur baad me teesra field, jaise rang ya time, 1 line hai, saath me chalane ke liye naya array nahi.

**Index links aur pointer links.** Yahan `next` ek number hai, aur array memory hai. Linked list chapter me `next` ek pointer (C++ me `Node* next`) ya reference (Java me `Node next`) hoga. Contest code me index links ke asli fayde hain. Poori list 1 array hai, har node ke liye `new` ke bina bani. List copy karna array copy karna hai. Aur array save ya bhejne par bhi links sahi rehte hain. Isiliye ye style tumhe aksar dikhega, trees aur graphs ke liye bhi.

## Code likho

Plan chhota hai. Code se pehle sanity checks:

- Kya card `i` **index `i`** par rakha hai, size **n + 1** wale array me?
- Kya chalna **loop** se hai, recursion se nahi?
- Kya ye **next = 0** par rukta hai, value = 0 par nahi?
- Kya ye **values** print karta hai, card numbers nahi?
- Kya input fast padha jaata hai? 10^5 lines ho sakti hain. Kya output 1 string me banta hai?

[[code-tabs]]

C++ aur Java code line by line same hai: saare cards array me padho, phir `h` se 1 loop. C wahi struct aur loop leta hai. JavaScript size n + 1 ke array me chhote objects `{ value, next }` rakhta hai; 10^9 tak ki values `Number` me exact hain. Har language me chalna 3 lines ka hai.

> **Note:** Pehle sab padho, phir chalo. Head card input me baad me aane wale card ki taraf ishara kar sakta hai, isliye padhte padhte chal nahi sakte.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain: 5 cards, head 3. Hum `cur` aur har card ki value dekhte hain.

[[visual:chain-dry-run]]

Chalna cur = 3 se shuru hota hai aur 70 print karta hai. Link cur ko 2 par le jaata hai, jo 10 print karta hai. Phir cur = 5 55 print karta hai, aur cur = 1 40 print karta hai. Card 1 ka link 0 hai, to cur 0 ban jaata hai aur loop khatam. Card 4, nakli wala, kabhi chhua nahi gaya. 4 cards par gaye, to loop 4 baar chala.

**Time complexity:** cards padhne ke liye O(n), aur chalne ke liye O(k), jahan k ≤ n khoj ki lambai hai. Kul O(n).

**Space complexity:** cards ke array aur output ke liye O(n).

Dilchasp observations:

- **Card number hi pata hai.** Cards 1 se `n` tak numbered hain, isliye number khud batata hai ki card kahan rakha hai. Isse O(n) search O(1) lookup ban jaati hai.
- **End ka nishaan aisi value honi chahiye jo kabhi asli card na ho.** 0 chalta hai kyunki cards 1 se shuru hote hain. 0-based cards ke saath end ka nishaan aksar −1 hota hai.
- **Chain ke liye loop recursion se behtar.** Wahi logic, koi depth limit nahi.

Humne kaise test kiya:

- Brute force ne, jo har kadam par list me dhoondhta hai, har chhota test jaancha.
- 10^5 cards ki chains, order me, ulte order me aur random order me, speed jaanchti hain aur recursive chalna pakadti hain. 2000 cards ki chain Python ki default limit todne ke liye kaafi hai.
- Idhar udhar koodne wale links ke chhote tests off-by-one pakadte hain. Raaste me ya khud ki taraf ishara karne wale nakli cards jaanchte hain ki sirf raasta print ho.

Aam galtiyan:

- Array 0-based ho to `next` ko bina − 1 ke follow karna.
- Recursion se chalna.
- Values ki jagah card numbers print karna.
- next 0 hone ki jagah value 0 hone par rukna.
- Input padhte padhte chalne ki koshish karna.

Is chapter ki related samasyayein: `edge-list-sort` (3 fields wala ek aur chhota type jo 1 array me rakha jaata hai) aur `duplicate-point-pairs` (ek type jahan "barabar" ka matlab barabar fields hona chahiye, same object nahi).

Interview follow-ups:

- **Agar raasta loop kar sakta?** `n + 1` flags ka ek `visited` array rakho. Card par jaane se pehle uska flag dekho; agar pehle se laga hai, to raaste me loop hai. Ye O(n) time aur O(n) extra memory hai. 2 ungliyon wala ek tareeka bhi hai, ek 1 kadam chalti hai aur ek 2, jise extra memory nahi chahiye; wo linked list chapter me aata hai.
- **Agar head na diya ho?** Head raaste ka akela card hai jiski taraf koi card ishara nahi karta. Har card ke liye gino ki kitne cards uski taraf ishara karte hain. Saare cards se guzarne wali ek chain me head wo card hai jiski ginti 0 hai.
- **Agar khoj ulti print karni ho?** Aage chalo aur values ek list me jamaa karo, phir list ko end se print karo. Recursion ki zaroorat nahi.
- **Agar inaam raaste ki saari values ka total ho?** Usi loop me jodte jaao. Par total 10^5 · 10^9 = 10^14 tak ja sakta hai, `int` se bahut upar, to sum ko C++ me `long long` aur Java me `long` chahiye. Har value 32 bits me aati hai; unka total nahi.
- **Card x ke baad naya card kaise daalein?** Naye card ko index n + 1 par rakho, uska next `nodes[x].next` rakho, aur `nodes[x].next` ko n + 1 rakho. Ye 2 link badlav hain, O(1), aur koi card hilta nahi. Saade arrays par linked lists ki yahi sabse badi taakat hai.

**Revision card:** size n + 1 ke array me Node(value, next), card i index i par; cur = h; jab tak cur ≠ 0, print karo aur next follow karo; O(n); 10^5 gehri recursion kabhi nahi; 0-based storage ko 1-based links ke saath kabhi mat milao.

**Har card ko wahin rakho jahan uska number kehta hai, aur khoj khud chal padti hai: 1 ungli, 1 loop, har card ka 1 kadam.**
