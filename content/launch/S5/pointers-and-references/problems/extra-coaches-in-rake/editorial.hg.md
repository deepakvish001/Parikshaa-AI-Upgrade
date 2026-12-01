## Samasya

**`n` coaches ka ek rake chain ki tarah diya hai: `h` pehla coach hai aur `next[i]` coach `i` ke peeche wala coach (`0` = koi nahi). `q` extra coaches ek-ek karke jodo: coach `n + k` coach `x_k` ke theek peeche jaata hai, ya engine ke theek peeche jab `x_k = 0`. Engine se end tak rake print karo.**

```text
Input                 Output
4 4                   6 2 4 5 7 1 3 8
2
3 4 0 1
4 0 5 3
```

Rake `2 4 1 3` se shuru hota hai. Coach 5 coach 4 ke peeche jaata hai, coach 6 front par jaata hai, coach 7 coach 5 (ek extra coach) ke peeche jaata hai, aur coach 8 coach 3 ke peeche jaata hai, jo aakhri hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "kya `x` coach ka number hai, ya rake me uski jagah?" Do jawab do alag programs dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Rake **links ki ek chain** hai, kram me rakha array nahi. `h` pehla coach hai, aur `next[i]` batata hai ki coach `i` ke peeche kaun khada hai.
- Coach numbers **naam** hain, jagah nahi. Coach `1` kahin bhi khada ho sakta hai. Ye zaroori hai.
- Har order **ek naya coach** jodta hai, aur uska number pata hai: `k`-va order coach `n + k` jodta hai.
- `x ≥ 1` ka matlab "**coach number `x` ke theek peeche**". `x = 0` ka matlab "**front par**", to pehla coach badal jaata hai.
- Hum saare orders ke baad, ek baar, rake ke kram me **coach numbers** print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int insertAfter(vector<int>& nxt, int head, int x, int c) {
    // x == 0: c becomes the first coach
    // x >= 1: c goes between x and the coach behind x
    // return the first coach after the change
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, abhi ka pehla coach, order aur naya coach) aur bahar kya aata hai (naya pehla coach). Links khud `nxt` ke andar badalte hain.

### Input ke baare me sawaal

- Kya shuru me rake khaali ho sakta hai? **Nahi.** `n ≥ 1`.
- Kya coaches ka kram `1, 2, 3, …` hai? **Nahi.** Jo chain kehti hai wahi kram hai.
- Kya `x` pehle joda gaya extra coach ho sakta hai? **Haan.** Sample 1 coach 7 ko coach 5 ke peeche jodta hai.
- Kya do orders ek hi `x` bata sakte hain? **Haan.** Sample 2 yahi karta hai.
- Kya `x` aakhri coach ho sakta hai? **Haan.** Tab naya coach aakhri coach ban jaata hai.
- Kitna bada? **`5 · 10^4` coaches aur `5 · 10^4` orders tak.**

### Output ke baare me sawaal

- Kitne numbers print karne hain? **Theek `n + q`**: koi bhi rake se kabhi nahi nikalta.
- Kya do alag outputs sahi ho sakte hain? **Nahi.** Har order ke liye naye coach ki ek fixed jagah hai.
- Agar ek hi `x` ke peeche kai coaches jude to? **Sabse naya `x` ke sabse paas aata hai**, kyunki har naya coach `x` ke *theek* peeche jaata hai, purane extras ke aage.

> **Note:** Ye sawaal chhote lagte hain, par ek alag jawab hal badal deta hai. Agar `x` jagah hota, to har order ke liye `x` steps chalna padta. Kyunki `x` number hai, hum array se coach `x` par `O(1)` me koodh sakte hain.

### Kya store karein

Input pehle se links ko array ki tarah deta hai. Ye bilkul lesson wala **array pool** hai: coach `i` "node `i`" hai, aur `nxt[i]` `node->next` ka kaam karta hai. Value `0` `nullptr` ka kaam karti hai, isiliye coach numbers 1 se shuru hote hain.

Extra coaches ko bhi jagah chahiye. Aakhri coach number `n + q` hai, to hum shuru me hi `nxt` ka size `n + q + 1` rakhte hain aur use kabhi nahi badhate. Naya coach `c` bas index `c` hai; `new` se kuch allocate nahi karna.

Agar tumhe asli nodes pasand hain, to pointers (ya references) ka ek array `node[1 … n + q]` rakho, taaki coach number `x` `O(1)` me apne node tak le jaaye. Us array ke bina har baar coach `x` ko dhoondhna padta.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rake: 1          order: 0       ->  2 1
rake: 1          order: 1       ->  1 2
```

**Kyun ye example?** Ye sabse chhota mumkin case hai, aur ye dono tarah ke orders saath-saath dikhata hai. `x = 0` par pehla coach badalta hai. `x = 1` par naya coach aakhri ban jaata hai.

```text
rake: 3 2 1      orders: 1 1    ->  3 2 1 5 4
```

**Kyun ye example?** Ye doosra sample hai. Yahan coach 1 **aakhri** coach hai, pehla nahi. Aur do coaches ek hi coach ke peeche jaate hain, to naya coach 5, 1 aur 4 ke beech aata hai.

```text
rake: 2 4 1 3    orders: 4 0 5 3  ->  6 2 4 5 7 1 3 8
```

**Kyun ye example?** Ye pehla sample hai. Isme beech me ek order hai, front par ek order, ek extra coach ke peeche ek order aur bilkul end par ek order. Samasya ka har case ek baar aata hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Coach jodne se koi doosra coach kabhi nahi hilta. Sirf **links** badalte hain.
- Coach `x` ke peeche `x` se nikalne wala theek ek link hai. `c` ko `x` ke peeche rakhne ka matlab: wo link ab `c` tak jaana chahiye, aur `c` ko us tak jaana chahiye jo pehle `x` ke peeche tha.
- Front par `head` "engine se nikalne wale link" ka kaam karta hai.
- To har order **theek do links** badalta hai: ye `O(1)` kaam hai, agar hum coach `x` ko `O(1)` me dhoondh sakein.

### Brute force

Sabse seedha idea: chain ko rake ke kram me ek saadi list bana do, aur list ka apna insert use karo.

```python
train = []
cur = head
while cur != 0:
    train.append(cur)
    cur = nxt[cur]
for k in range(1, q + 1):
    x = xs[k - 1]
    if x == 0:
        train.insert(0, n + k)
    else:
        train.insert(train.index(x) + 1, n + k)
```

Ye sahi hai aur jaanchna bahut aasan hai, to ye chhote tests ke liye ek accha **checker** hai. Par `train.index(x)` aur `train.insert(...)` dono list ki lambai tak ka kharcha karte hain. End me `10^5` coaches aur `5 · 10^4` orders ke saath, worst case me ye arabon steps hain: `O(n · q)`.

Ab complexity ki jaanch. Kya hum isse behtar kar sakte hain?

- `O(n + q)` ka matlab har order par `O(1)` aur end me print ke liye ek walk. Output me khud `n + q` numbers hain, to isse behtar nahi ho sakta.
- Har order `O(1)` me karne ke liye `x` ko search nahi karna, aur kuch shift nahi karna. Links ki chain dono nahi karti: coach `x` index `x` hai, aur insert sirf do links badalta hai.

To target `O(n + q)` hai.

### Optimal

Chalo boxes aur arrows se ek insert haath se karte hain. Rake `2 4 1 3` hai, aur coach 5 coach 4 ke peeche jaata hai.

```text
before:   head -> [2] -> [4] -> [1] -> [3] -> 0
                         [5] -> 0
```

Coach 4 coach 1 ki taraf point karta hai. Hume `4 -> 5 -> 1` chahiye. Do links badalne honge:

1. `nxt[5]` ko `1` banna hai, jo coach 4 ke peeche tha. Yani `nxt[5] = nxt[4]`.
2. `nxt[4]` ko `5` banna hai. Yani `nxt[4] = 5`.

```text
after:    head -> [2] -> [4] -> [5] -> [1] -> [3] -> 0
```

Ab do lines ka **kram**. Line 1 `nxt[4]` padhti hai. Line 2 `nxt[4]` likhti hai. Agar pehle likh diya, to line 1 nayi value 5 padhegi, aur `nxt[5] = 5`: coach 5 khud ki taraf point karega, aur coach 1 wala arrow hamesha ke liye chala gaya. To **purana link overwrite karne se pehle padh lo**: pehle line 1, phir line 2.

Front bhi wahi tasveer hai, bas `nxt[x]` ki jagah `head`:

```python
nxt[c] = head   # c takes over the old first coach
head = c        # then the engine points to c
```

Phir se, agar `head = c` pehle chala, to `nxt[c] = head` `c` ko khud ki taraf point karata hai.

Ye raha poora function:

```python
def insert_after(nxt, head, x, c):
    if x == 0:
        nxt[c] = head
        head = c
    else:
        nxt[c] = nxt[x]
        nxt[x] = c
    return head
```

Ye `head` **lautata** kyun hai? Python, Java aur C me function ke andar `head` caller ki value ki ek **copy** hai. Lesson ne references ke saath yahi dikhaya tha: parameter ko hilane se caller ka variable nahi hilta. Isliye function naya pehla coach lautata hai aur caller likhta hai `head = insert_after(nxt, head, x, c)`. C++ me tum `int& head` bhi le sakte ho; lautana har language me chalta hai, to hum wahi karte hain.

Chalo pehla sample haath se chalate hain, pehle order se. Shuru me `head = 2`, aur links hain `nxt[1] = 3`, `nxt[2] = 4`, `nxt[3] = 0`, `nxt[4] = 1`.

```text
order  c  x  line 1              line 2          rake after
1      5  4  nxt[5] = nxt[4] = 1  nxt[4] = 5     2 4 5 1 3
2      6  0  nxt[6] = head = 2    head = 6       6 2 4 5 1 3
3      7  5  nxt[7] = nxt[5] = 1  nxt[5] = 7     6 2 4 5 7 1 3
4      8  3  nxt[8] = nxt[3] = 0  nxt[3] = 8     6 2 4 5 7 1 3 8
```

Phir ek walk: `cur = head = 6`, phir `nxt[6] = 2`, `nxt[2] = 4`, `nxt[4] = 5`, `nxt[5] = 7`, `nxt[7] = 1`, `nxt[1] = 3`, `nxt[3] = 8`, `nxt[8] = 0`, ruko. Output `6 2 4 5 7 1 3 8` match karta hai.

Order 4 dekho: coach 3 aakhri coach tha, to `nxt[3] = 0`, aur naya coach 8 wo `0` le leta hai. "End par insert" ke liye koi special case nahi chahiye tha: `0` copy karna bilkul sahi hai. Do-line insert ki ye acchi khoobi hai: chain ka end muft me sambhal jaata hai.

Ab doosra sample, jahan ek hi coach do baar aata hai. `head = 3`, `nxt[3] = 2`, `nxt[2] = 1`, `nxt[1] = 0`.

```text
order  c  x  line 1              line 2          rake after
1      4  1  nxt[4] = nxt[1] = 0  nxt[1] = 4     3 2 1 4
2      5  1  nxt[5] = nxt[1] = 4  nxt[1] = 5     3 2 1 5 4
```

Order 2 me `nxt[1]` pehle se 4 hai, to coach 5 coach 4 ko pakad leta hai. Naya coach coach 1 aur purane extra ke beech baithta hai, jaisa statement kehta hai.

> **Note:** "Overwrite karne se pehle padho" lagbhag har linked-list bug ke peeche ka ek niyam hai. Jab bhi koi line link likhe, poochho: "Kya kisi baad wali line ko is link ki purani value abhi bhi chahiye?" Agar haan, to pehle save karo ya lines ka kram badlo.

Ye tareeka hamesha sahi kyun hai? Har order se pehle links abhi ke rake ko `head` se `0` tak ek chain ki tarah batate hain, har coach ek baar. Ek order ek link kaatta hai (`x` se nikalne wala, ya `head`) aur us kat me `c` daalta hai: kat ke aage wala hissa abhi bhi `x` tak jaata hai, `x` ab `c` tak jaata hai, aur `c` us hisse tak jaata hai jo kat ke peeche tha. Aur kuch nahi badalta, to chain abhi bhi ek chain hai jisme har coach ek baar hai, ab `c` apni sahi jagah par. Saare orders ke baad, `head` se walk final rake print karta hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: lines ulte kram me.**

```cpp
nxt[x] = c;
nxt[c] = nxt[x];   // reads c, not the old follower
```

Pehle sample par order 1 `nxt[4] = 5` karta hai aur phir `nxt[5] = 5`. Walk `2 4 5 5 5 …` hamesha chalta rehta hai. Jo program theek `n + q` numbers print karta hai wo atakta nahi, par galat numbers print karta hai. **Seekh: jo link overwrite kiya wo gaya. Pehle padho.**

**Galat raasta 2: `head` ko sirf function ke andar hilana.** Jo function `nxt[c] = head; head = c;` karta hai aur kuch nahi lautata, wo apni `head` ki copy badalta hai. Caller walk abhi bhi coach 2 se shuru karta hai, aur coach 6 kabhi print nahi hota. Usse bura, baad ke order me coach 7 coach 6 ke peeche lag sakta hai aur uske saath kho jaata hai. **Seekh: parameter ko assign karna sirf copy hilata hai. Naya head lautao, ya reference se bhejo.**

**Galat raasta 3: `x` ko jagah samajhna.** "4th coach ke peeche coach lagao" aur "coach 4 ke peeche coach lagao" alag orders hain. Doosre sample par jagah 1 coach 3 hai, to jagah wala program `3 5 4 2 1` print karta hai. Ye dheema bhi ho jaata hai: `x`-va coach dhoondhne ke liye har order par `x` links chalne padte hain. **Seekh: jab node ka number ho, to wahi number uska address hai. Seedha koodo; gino mat.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt` har extra coach ke liye kaafi bada hai, size `n + q + 1`? Haan.
- Dono branches me, kya purana link **padhne** wali line use likhne wali line se **pehle** chalti hai? Haan.
- Kya function `head` lautata hai, aur caller use store karta hai? Haan.
- Kya `x` seedha index ki tarah use hota hai, bina walk ke? Haan.
- Kya output ek baar banta hai aur end me print hota hai? Haan. `10^5` tak numbers kuch languages me bahut saare chhote prints hain.

C aur JavaScript versions ek `int` array par wahi function hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har frame ek order hai jo do links badalta hai, aur phir engine se walk.

[[visual:rake-dry-run]]

### Time complexity kya hai?

Har order do assignments chalata hai, to saare orders milkar `O(q)` lete hain. Input padhna `O(n + q)` hai, aur aakhri walk `n + q` coaches me se har ek ko ek baar dekhta hai. Time complexity `O(n + q)` hai: zyada se zyada lagbhag `2 · 10^5` saade steps.

### Space complexity kya hai?

Array `nxt` me `n + q + 1` jagah hain, to `O(n + q)`. Output me bhi `n + q` numbers hain. Iske alawa hum kuch variables use karte hain.

### Dilchasp observations

- Insert `x` ke aage wale coaches ko kabhi nahi dekhta. Chain ka yahi bada tohfa hai: tum baaki ko chhue bina beech ko badal sakte ho. Array me beech me insert karne se uske peeche sab kuch shift hota hai.
- Chain ki keemat ye hai ki tum "4th coach" `O(1)` me nahi bol sakte. Yahan samasya hume coach **numbers** deti hai, aur pool array number ko turant node bana deta hai. Asli pointer list ke saath tum isi wajah se ek `node[]` array rakhte.
- Rake ke end ko koi special case nahi chahiye, par front ko chahiye. Kyunki front ke aage koi coach nahi jiska link hum badal sakein; `head` hi link hai. Agle chapter me hum **dummy node** se milenge, engine ke theek peeche ek nakli coach jo front ko beech jaisa bana deta hai.
- Agar kai orders ek hi coach `x` batayein, to extras aane ke ulte kram me nikalte hain. Yahi tab hota hai jab tum list ke front par kai nodes jodte ho: har naya wala shuru ke sabse paas jaata hai.

### Aam galtiyan

- `nxt[c] = nxt[x]` se pehle `nxt[x] = c` likhna: naya coach khud ki taraf point karta hai.
- Front par `nxt[c] = head` se pehle `head = c` karna: wahi bug.
- `head` ko function ke andar hilana aur use na lautana.
- `x` ko jagah samajh kar `x` steps chalna.
- `nxt` ka size sirf `n + 1` rakhna: extra coaches end ke paar likhte hain.

### Brute force ke saath testing

List wala brute force ek **stress test** ka perfect saathi hai. Ek random chhota rake banao (`1 … n` ka shuffled kram links me badla hua), random orders (kabhi `0`, kabhi koi extra coach), dono programs chalao aur compare karo. Shuffled kram zaroori hai: agar rake hamesha `1, 2, 3, …` ho, to jagah wali galti pass ho jaati hai, kyunki tab number `x` wala coach sach me `x`-va coach hota hai. Accha generator un sanyogon ko todta hai jo bugs chhupaate hain.

### Hamare tests kaunse edge cases jaanchte hain

Ek coach jiske saath ek order front par aur ek end par, ek rake jisme coach 1 aakhri hai, har order front par, har order abhi ke aakhri coach ke peeche, ek hi coach ke peeche teen orders, extra coaches ke peeche orders, aur full-size tests `5 · 10^4` coaches aur `5 · 10^4` orders ke saath, unme se ek me rake `1 … n` ke kram me.

### Interview follow-ups

- "Ab coach `x` ke **aage** insert karo." Sirf `next` links ke saath tum peeche nahi ja sakte, to tumhe `x` ke aage wala coach chahiye. Ya to saath me ek `prev[]` array rakho (doubly linked list, is module me aage) ya chal kar dhoondho.
- "Ab coach `x` ko hatao bhi." Hatane ke liye bhi isi wajah se `x` ke aage wala coach chahiye; `prev[]` array ke saath ye phir se do link badlaav hai.
- "Asli pointers se karo." `Node* node[n + q + 1]` rakho, har node `new` se banao, aur wahi do lines ban jaati hain `c->next = x->next; x->next = c;`.

**Reflection: chain me insert karna do link badlaav hai, aur unka kram hi poori samasya hai: purana link padho, phir overwrite karo, aur jab front badal sake to head lautao.**
