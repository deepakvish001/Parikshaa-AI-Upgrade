## Samasya

**Khaali line se shuru karo. `q` students me se har ek ke liye roll number `x` ko aise rakho ki wo left se `p`-th ban jaaye, aur aakhir me poori line print karo.**

```
Input:
5
1 41
1 17
2 33
4 8
1 25

Output:
25 17 33 41 8
```

41 pehle aata hai aur akela khada hota hai. 17 ko jagah 1 chahiye, to 41 right khisakta hai: `17 41`. 33 ko jagah 2 chahiye, to wo dono ke beech jaata hai: `17 33 41`. 8 ko jagah 4 chahiye, jo aakhri student ke theek baad hai: `17 33 41 8`. Aakhir me 25 ko jagah 1 chahiye, aur chaaron, yani 4 students right khisakte hain: `25 17 33 41 8`.

## Samasya samjho

Ye ek seedhi "jo kaha hai wo karo" wali samasya lagti hai. Hai bhi. Asli sawaal ye hain ki kaunsa container ise achhe se karta hai, aur har kadam ka kharcha kitna hai. Pehle dheere padhte hain.

> **Note:** Jab samasya kahe "left se p-th", to interview me hamesha poochho: "p 1 se gina jaata hai ya 0 se?" Yahan 1 se hai. Hamare containers 0 se ginte hain. Is samasya ke zyadatar bugs isi farak me rehte hain.

Statement ko tod kar dekho:

- **Line khaali shuru hoti hai.** Jab pehla student bahar aata hai tab koi khada nahi hai.
- **Har student ko ek jagah `p` milti hai, 1 se gini hui.** Jagah 1 left end hai.
- **Student `p`-th ban jaata hai.** Yani move ke baad uske left me `p − 1` students khade hote hain.
- **Koi jaata nahi.** Students sirf judte hain. Line har baar 1 se badhti hai.
- **Baaki right khisakte hain.** Jagah `p` ya uske baad wala har student 1 jagah right jaata hai. Unka order nahi badalta.

Hal pata nahi, par dhaancha pata hai:

```
line = empty
for each student (p, x):
    put x at spot p, shifting the rest right
print line from left to right
```

### Input ke sawaal

- Kitne students? **1 se 5 · 10^4 tak.**
- Kaunsi jagah allowed hai? **`i`-th student ke liye 1 se `i` tak.** Pehle se `i − 1` students hain, to jagah `i` right end ke theek baad hai. Jagah `i + 1` beech me khaali jagah chhod degi, isliye wo kabhi nahi aati.
- Roll numbers kitne bade? **1 se 10^6 tak, saare alag.** Ye `int` me aaram se aa jaate hain.
- Kya beech me kuch hataya ya poocha jaata hai? **Nahi.** Hum sirf ek baar, aakhir me print karte hain.

### Output ke sawaal

- Kitne numbers? **Theek `q`, 1 line me.**
- Kya jawab unique hai? **Haan.** Har insert ka 1 nateeja hai, isliye aakhri line fixed hai.

To kaam ye hai: "position par insert" achhe se karo, aur ek baar print karo. Chalo dekhte hain iska kharcha kitna hai.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain. Line kaagaz par likho aur numbers khiskao.

**Example 1:** `(1, 41)`, `(1, 17)`, `(2, 33)`, `(4, 8)`, `(1, 25)` → `25 17 33 41 8`.

**Kyun ye example?** Isme har tarah ki jagah hai. Jagah 1 front hai, jagah 2 beech hai, aur jagah 4 end ke theek baad hai. Jo hal sirf 1 tarah sahi karta hai, wo yahan fail hota hai.

**Example 2:** `(1, 5)`, `(2, 9)`, `(3, 2)`, `(4, 7)` → `5 9 2 7`.

**Kyun ye example?** Har `p` line ka end hai. Kisi ko khisakna nahi padta. Ye sabse sasta case hai, aur bilkul `push_back` hai. Jo hal `p` ko ignore karke append karta hai, wo is example ko pass kar lega, isliye ye hamare liye jaal hai, jaanch nahi.

**Example 3:** `(1, 3)`, `(1, 6)`, `(1, 1)` → `1 6 3`.

**Kyun ye example?** Har student jagah 1 leta hai. Har baar poori line khisakti hai. Vector ke liye ye sabse mehenga case hai: k-th insert k − 1 items khiskata hai.

Har baar hamare haathon ne kya kiya? 2 kaam. Pehla, left se gin kar jagah `p` dhoondhi. Doosra, us jagah se aage sab kuch 1 jagah right sarkaya, aur khaali jagah me `x` likha.

Observations:

- 1 se gini jagah `p` 0 se gine **index `p − 1`** ke barabar hai.
- `s` students ki line me index `i` par insert karne se `s − i` students khisakte hain. End par ye 0 hai. Front par poore `s`.
- Khisakne wale students ka order kabhi nahi badalta. Wo sab saath sarakte hain, 1 block ki tarah.

Speed ke liye aakhri point zaroori hai, aage dekhenge.

### Brute force

Sabse seedha code har aagman ke liye 3 tukdon se bilkul nayi list banata hai:

```
for each student (p, x):
    before = copy of line[0 .. p-2]
    after  = copy of line[p-1 .. end]
    line   = before + [x] + after
```

Ye saaf taur par sahi hai. "Before" wo `p − 1` students hain jo left me rehte hain. Phir `x` aata hai. Phir baaki sab, usi order me.

Ye kitna dheema hai? `k`-th student `k − 1` students ki poori line item by item copy karta hai. Saare students me ye 0 + 1 + 2 + … + (q − 1) = q · (q − 1) / 2 copies hain. q = 5 · 10^4 ke liye ye lagbhag 1.25 · 10^9 copies hain. Agar har copy hamare apne loop ka alag kadam hai, to ye bahut dheema hai, khaas kar Python me.

Brute force likhna phir bhi faayde ka hai. Isme koi index trick nahi, isliye ispar bharosa karna aasaan hai. Hum ise chhote tests par chalate hain aur iska output tez hal se milate hain. Agar kabhi farak aaye, to tez hal me bug hai, sabse zyada chance `p − 1` me.

> **Note:** Dhyaan do ki brute force line copy karta hai tab bhi jab `x` end par jaata hai. Achha container us case me kuch bhi kaam nahi karta. Big-O dono ke liye "O(q^2)" kehta hai, par asli kharcha bahut had tak is par hai ki copy kaise hoti hai.

### Optimal

Container se humein 3 cheezein chahiye: items ko order me rakhna, index par insert karna, aur aakhir me left se right chalna. C++ ka `vector` aur Java ka `ArrayList` teeno, yani 3 kaam karte hain.

**C++:**

```cpp
vector<int> line;
line.reserve(q);
line.insert(line.begin() + (p - 1), x);
```

`line.begin()` pehle item ka iterator hai. `line.begin() + (p - 1)` index `p − 1` ka iterator hai. `insert` wahan `x` rakhta hai aur baaki ko khiskata hai. `reserve(q)` ek saath saare `q` students ki jagah maang leta hai, taaki insert karte waqt vector ko badhna aur khud ko copy karna na pade.

**Java:**

```java
ArrayList<Integer> line = new ArrayList<>(q);
line.add(p - 1, x);
```

`add(index, element)` bhi yahi karta hai: `index` se aage ke items ko 1 jagah right khiskata hai aur `x` ko `index` par rakhta hai. Constructor wala `q` starting capacity hai, `reserve` jaisa.

**1 insert ka kharcha kya hai?** Dono containers items ko memory ke 1 block me, ek ke bagal ek rakhte hain. Isi se `line[i]` O(1) hota hai. Par iska matlab ye bhi hai ki beech me koi khaali slot nahi hai. Index `i` par jagah banane ke liye `i` se end tak ke har item ko 1 slot right jaana padta hai. To 1 insert ka kharcha O(s − i) hai, jo sabse bure case me O(s) hai. Kul milake ye O(q^2) hai, kaagaz par brute force jitna hi.

Chalo Example 3 par shift dekhte hain. Line `3` hai. Doosra student, 6, index 0 chahta hai. Vector 3 ko slot 0 se slot 1 par le jaata hai, phir 6 ko slot 0 me likhta hai: `6 3`. Teesra student, 1, bhi index 0 chahta hai. Ab 2 items khisakte hain: 3 slot 1 se slot 2 par, aur 6 slot 0 se slot 1 par. Phir 1 slot 0 me likha jaata hai: `1 6 3`. Moves right end se peeche ki taraf hote hain, isliye koi item khisakne se pehle overwrite nahi hota. `memmove` ye dhyaan hamare liye rakhta hai.

To ye kaafi tez kyun hai? Kyunki shift 1 block copy hai. C++ tail ko 1 `memmove` se khiskata hai, aur Java 1 `System.arraycopy` se. Ye memory ko bade tukdon me copy karte hain, har kadam me kai bytes, har loop turn me 1 item nahi. Sabse bura case bhi, q = 5 · 10^4 ke saath Example 3, lagbhag 1.25 · 10^9 `int` values khiskata hai. Sunne me bahut lagta hai. Par ye har insert par average sirf lagbhag 10^5 bytes hai, data cache me rehta hai, aur hamari machine par C++ me lagbhag 0.1 seconds laga. Limit 1 second hai.

> **Note:** "Har insert O(n)" imaandaar baat hai, aur interview me ye kehna zaroori hai. Par ye bhi batao ki n kitna hai. 1 block me 5 · 10^4 items ke liye O(n) shift sasta hai. 10^6 items aur 10^6 inserts ke liye ye lagbhag 5 · 10^11 moves hoga, aur tab tumhe alag structure chahiye.

Ab lalchane wala galat mod. Hamari jagah 1 se ginti hai, aur bahut log likhte hain:

```cpp
line.insert(line.begin() + p, x);   // spot p as if it were an index
```

**Lekin ye galat jawab deta hai!** Example 1 lo. Doosra student `(1, 17)` hai. Line `41` hai. Index `p = 1` ke saath 17 41 ke baad jaata hai: `41 17`. Statement ko `17 41` chahiye tha. Yahan se har student 1 jagah zyada right girta hai. Isse bura, C++ me bhari line ka aakhri student index `p = s + 1` maangta hai, jo end ke bhi aage hai. Ye undefined behaviour hai. Python me `list.insert` bahut bade index par chupchaap append kar deta hai, isliye bug kai tests par chhupa rehta hai. Hamesha ek baar convert karo: index = p − 1.

**Linked list ka kya?** Tumne suna hoga: "linked list ke beech me insert O(1) hai". Java me wo `LinkedList` hai, aur C++ me `list`. Ye baat tabhi sach hai jab tum pehle se sahi node par khade ho. Shuru se wahan pahunchne ke liye `p − 1` links chalne padte hain, har baar 1 link. Java ka `LinkedList.add(i, x)` bilkul yahi chalta hai, jo end paas ho wahan se. Agar jagah beech me hain, to har walk lagbhag s / 2 kadam hai. Inserts ke liye ye lagbhag q^2 / 4 = 6.25 · 10^8 hops hain.

Print karte waqt aur bura hota hai. `for (i = 0; i < size; i++) print(line.get(i))` jaisa loop har `i` ke liye phir chalta hai, jo aur q^2 / 4 hops hain. Aur har hop memory me kahin aur pade node par koodta hai, isliye aksar cache miss hota hai. Hamari machine par ye hal 5 · 10^4 students par 4 seconds se zyada chala. ArrayList wala hal usi test par lagbhag 0.13 seconds me chala, start-up samet.

> **Note:** Container un operations se chuno jo tum sach me karte ho, aur chhupe hue bhi gino. "Index i dhoondho" bhi ek operation hai. Vector use O(1) me dhoondhta hai aur tez block copy se O(n) me khiskata hai. Linked list O(1) me khiskati hai par O(n) me dhoondhti hai, har baar 1 dheemi pointer hop.

`deque` ka kya? C++ ka `deque` dono ends par tez hai. Par beech me insert phir bhi items khiskata hai, isliye wo bhi O(n) hai, aur vector se thoda dheema. Java ke `ArrayDeque` me index par insert hai hi nahi. Hamari jagah kahin bhi ho sakti hai, isliye vector sahi tool hai.

Line ko 1 block me rehna hi kyun chahiye? Kyunki isi se vector ko O(1) `line[i]` milta hai: item `i` ka address start address plus `i` guna item size hai. Beech me khaali jagah is rule ko tod degi. To har insert block ko poora rakhne ki keemat chukata hai, aur har read ko inaam milta hai.

**Print karna.** Aakhir me hum for-each loop se line par ek baar chalte hain: C++ aur Java me `for (int x : line)`. Ye andar se iterator use karta hai aur kul O(q) hai. Har number ko 1 string me jodte hain aur ek baar print karte hain.

## Code likho

Code chhota hai. Likhne se pehle ye points jaancho:

- Kya har jagah **`p − 1`** se index me badli gayi?
- Kya C++ `insert` ke pehle argument me `line.begin() + (p - 1)`, yani iterator, use karta hai?
- Kya Java **`add(p - 1, x)`** call karta hai, 2-argument wala roop, `add(x)` nahi?
- Kya C++ me `reserve(q)` ya Java me initial capacity hai? Sahi jawab ke liye zaroori nahi, par dobara badhne se bachata hai.
- Kya input tez padha jaata hai? 5 · 10^4 lines zyada nahi, par C++ reference phir bhi poora input 1 `fread` se padhta hai, aur Java reference `Scanner` ki jagah bytes padhta hai.
- Kya output 1 string me bana aur ek baar print hua, numbers ke beech spaces aur end me 1 newline ke saath?

[[code-tabs]]

C++ aur Java ka code line by line milta hai: `p` aur `x` padho, `p − 1` par insert karo, aur for-each loop se print karo. Java list `Integer` objects rakhti hai, to har `x` box hota hai. Isme kuch memory lagti hai, par 5 · 10^4 items ke liye farak nahi padta. C me vector nahi hai, to wo `int` array aur size counter rakhta hai, aur shift khud 1 `memmove` se karta hai. JavaScript `splice(p - 1, 0, x)` use karta hai, jiska matlab hai "index p − 1 par 0 items hatao aur x daalo". Python `list.insert(p - 1, x)` use karta hai. Paanchon, yani 5 languages andar tez block copy ke saath wahi O(size) shift karti hain.

## Jaancho aur seekho

Chalo pehle sample par Python reference chalate hain. Line ko badhte dekho, aur dekho har student kahan girta hai.

[[visual:photo-line-dry-run]]

Line `41` hoti hai, phir `17 41`, phir `17 33 41`, phir `17 33 41 8`, phir `25 17 33 41 8`. Chautha student, jagah 4 wala, dhyaan maangta hai: line me 3 students the, to index 3 end ke theek baad hai, aur insert asal me append hai. Phir for-each walk 5 numbers order me print karta hai.

**Time complexity:** sabse bure case me O(q^2) element moves, jab har student front par jaata hai. Har insert unhe 1 block copy me karta hai, isliye sabse bura test C++ me lagbhag 0.1 seconds me chalta hai. Jab students end par jaate hain, har insert O(1) hai. Print karna O(q) hai.

**Space complexity:** line aur output ke liye O(q).

Dilchasp observations:

- **Ek jaisa big-O 30 guna farak chhupa sakta hai.** Vector aur linked list dono yahan O(q^2) hain. Vector data blocks me khiskata hai; linked list pointers 1-1 karke chalti hai.
- **Sabse sasta insert end par hai.** Isiliye zyadatar code lists `push_back` se banata hai aur front se bachta hai.
- **1-based se 0-based bas 1 subtraction hai.** Padhne ke turant baad ek baar karo, aur phir kabhi socho mat.

Humne kaise test kiya:

- Brute force, jo har baar nayi list banata hai, ne har chhota test jaancha.
- Tests jahan sab front par jaate hain, end par, ends ke paas aur beech me. Front case vector ke liye sabse bura hai. Beech wala case linked list ke liye sabse bura hai.
- Edge tests jahan 2 alag inputs ek hi output dete hain: sab end par versus sab front par, dono `5 4 3 2 1` dete hain.
- 5 · 10^4 students wale 2 bade tests, beech me aur random jagahon par, linked list ko pakadne ke liye.

Aam galtiyan:

- `p − 1` ki jagah `p` ko index banana.
- `push_back` ya `add(x)` call karna aur jagah bhool jaana.
- "insert O(1) hai" sochkar `LinkedList` chunna, aur phir loop me `get(i)` call karna.
- Trailing space ke saath par newline ke bina print karna, ya har number ko apni alag `print` call se print karna.

Is chapter ki related samasyayein: `josephus-with-deque` (alag operation, ek circle se hatana, jahan `deque` sahi container hai) aur `choose-the-container` (ek samasya jo poori operations ko containers se milane ke baare me hai).

Interview follow-ups:

- **Agar har insert ke baad koi poochhe "jagah k par kaun khada hai?"** Vector ke saath ye `line[k - 1]` hai, O(1). Linked list phir se k − 1 links chalegi.
- **Agar student jagah p se chala bhi ja sake?** C++ me `line.erase(line.begin() + (p - 1))` ya Java me `line.remove(p - 1)` use karo. Ye tail ko left khiskata hai, O(size), usi block copy se. Java me dhyaan rakho: `ArrayList<Integer>` ke saath `remove(int)` index se hatata hai, par `remove(Integer)` value se.
- **Agar q 10^6 ho?** Tab O(q^2) lagbhag 5 · 10^11 moves hai, block copies ke saath bhi bahut dheema. Ek trick hai students ko ulte order me process karna: aakhri student ko apni jagah pakki milti hai, aur har pehle wala student bachi hui khaali jagahon me p-th jagah leta hai. p-th khaali jagah jaldi dhoondhne ke liye aage ke chapter ka ek tree structure chahiye.
- **Linked list sach me har insert par O(1) kab hai?** Jab tum line par ek baar chalo aur chalte chalte insert karo. Jaise: "even roll number wale har student ke baad ek naya student rakho". Tab Java ka `ListIterator`, ya C++ me `std::list` ka iterator, pehle se sahi node par khada hai, aur har insert O(1) hai. Vector har baar tail khiskayega. To linked list tabhi jeetti hai jab ek walk kai inserts me baanta jaaye.
- **Aakhir me sort kyun nahi?** Sort karne ke liye kuch hai hi nahi. Aakhri order inserts ke itihaas se aata hai, roll numbers se nahi.

**Revision card:** vector `insert(begin() + p − 1, x)` ya ArrayList `add(p − 1, x)`; har insert O(size) 1 block copy ke roop me, 5 · 10^4 ke liye theek; jagah ko p − 1 se badlo; linked list ko pehle index tak chalna padta hai.

**Container ko har us kadam se chuno jo use lena padta hai, jagah tak ki walk samet. Yahan vector tez blocks me khiskata hai, aur wo node by node chalne wali linked list ko hara deta hai.**
