## Samasya

**Results board time ke hisaab se sorted ek linked list hai, sabse tez upar. Naye runners ek-ek karke aise insert karo ki list sorted rahe, aur tie hone par naya runner pehle se maujood runners ke baad jaaye, phir upar se bib numbers print karo.**

```text
Input            Output
1                22 11 12 21 13 23
3 3
11 1250
12 1310
13 1400
21 1310
22 1200
23 1500
```

Runner 21 ka 12 se tie hai aur wo 12 ke baad jaata hai. Runner 22 sabse tez hai aur head ban jaata hai. Runner 23 sabse dheema hai aur end par jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal code tay karte hain: "tie kahan jaata hai?" (pehle se maujood runners ke baad) aur "kya board khaali ho sakta hai?" (haan).

Chalo statement ko uske **key hisson** me todte hain:

- Board **time** ke hisaab se sorted ek **singly linked list** hai, sabse chhota pehle. **Head** sabse upar hai.
- Naye runners **ek baar me ek** aate hain, aur agla aane se pehle har ek apni jagah par rakh diya jaata hai.
- Naya runner **pehle dheeme runner se pehle** jaata hai, aur har us runner ke baad jo tez **ya barabar** hai. Ye zaroori hai: barabar times aane ka kram rakhte hain.
- Naya runner **head** (ab tak sabse tez) ya **aakhri node** (ab tak sabse dheema) ban sakta hai.
- Hum **bib numbers** print karte hain, times nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int insertSorted(const vector<int>& tm, vector<int>& nxt, int head, int node) {
    // find the last runner whose time is <= tm[node]
    // link node right after that runner
    // return the head, which may now be node
}
```

Har line abhi nahi pata. Par ye pata hai ki naya node pehle se bana hai (uska time `tm[node]` me hai), ki function sirf `nxt` me links badalta hai, aur ki use head lautana hai kyunki head badal sakta hai.

### Input ke baare me sawaal

- Kya board khaali shuru ho sakta hai? **Haan**, `n = 0`.
- Kya pehle `n` runners kram me hain? **Haan**, times kabhi ghat-te nahi.
- Kya do runners ka time barabar ho sakta hai? **Haan**, aksar.
- Kya naya runner sabse tez ho sakta hai? **Haan.** Sabse dheema? **Haan.**
- Ek board par kitne runners? **2000 tak.**

### Output ke baare me sawaal

- Times ya bibs? **Bibs.**
- Kya koi line khaali ho sakti hai? **Nahi.** Har board ko kam se kam ek naya runner milta hai.
- Kya jawab ek hi hai? **Haan.** Tie ka niyam har jagah tay karta hai.

> **Note:** "Ties baad me jaate hain" hi jawab ko ek bana deta hai. Iske bina, `12 21` aur `21 12` dono time ke hisaab se sorted hote. Jab bhi sorted kram me barabar keys hon, poochho ki unka kram kya hai.

### Kya store karein

Array pool me board ka har runner ek node hai, input ke kram me numbered: board par pehle se maujood `n` runners nodes `1 … n` hain, pehle se kram me jude hue, aur naye runners nodes `n + 1, n + 2, …` hain. Node `i` ke paas `bib[i]`, `tm[i]` aur `nxt[i]` hain. Hum `nxt` ke end me ek spare slot bhi jodte hain, ek **dummy** node ke liye.

### Runner theek kahan jaata hai?

Chalo ise ek aise niyam ki tarah kehte hain jise hum jaanch sakein. `x` insert karne ke baad:

- `x` se **pehle** har node ka time `<= tm[x]` hai, aur
- `x` ke **baad** har node ka time `> tm[x]` hai.

Pehla hissa ties ko `x` se pehle rakhta hai. Doosra hissa kehta hai ki `x` pehle strictly dheeme runner par rukta hai. Kyunki list pehle sorted thi, theek ek jagah hai jahan dono hisse sach hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har board ko hum `bib(time)` ki tarah likhte hain.

```text
board 1(2000), new 2(1000)          ->  2 1
```

**Kyun ye example?** Naya runner head se tez hai. Head ko badalna hai. Jo bhi plan sirf "kisi node ke baad" insert karta hai wo yahan fail hota hai.

```text
board 1(2000), new 2(2000)          ->  1 2
```

**Kyun ye example?** Sabse chhota tie. Naya runner runner 1 ke baad jaana chahiye, pehle nahi.

```text
board 1(1000), new 2(3000)          ->  1 2
```

**Kyun ye example?** Naya runner sabse dheema hai. Walk ko list ke end par rukna hai, uske bahar kadam rakhe bina.

```text
empty board, new 5(1800), 6(1700), 7(1800)   ->  6 5 7
```

**Kyun ye example?** Pehla insert khaali list par hota hai, doosra head badalta hai, aur teesra end par tie hai. Ek chhote board me teen alag cases.

Haath se chalane ke liye hum pehla sample lenge. Isme beech me ek tie, ek naya head aur ek naya tail hai.

Kuch observations:

- `x` ko kisi node `p` ke baad jodne ke liye hum `p.next` badalte hain. Isliye walk ko jagah se **pehle wale node par** rukna hai, baad wale par nahi. Ye wahi idea hai jo position se delete karne me tha.
- Jagah `<= tm[x]` time wale **aakhri** node ke theek baad hai. Walk tab tak chalti hai jab tak **agla** node dheema nahi hai.
- Head akela node hai jisse pehle koi node nahi. Aage rakha dummy use ek de deta hai.
- Insert board par pehle se maujood runners ka kram kabhi nahi badalta. Wo bas ek gap kholta hai.
- Bib number tay nahi karta ki runner kahan jaata hai. Sirf time aur aane ka pal maayne rakhte hain. Isiliye output bib ke hisaab se "unsorted" dikh sakta hai jabki board bilkul kram me hai.

### Brute force

Sabse saral sahi idea list use hi nahi karta. Runners ko ek array me rakho. Har naye runner ke liye use jodo aur poore array ko time ke hisaab se phir se sort karo:

```python
board.append((time, bib))
board.sort(key=lambda r: r[0])
```

Python ka `sort` **stable** hai: barabar keys apna kram rakhti hain. Naya runner sabse aakhir me joda gaya, isliye tie par wo pehle se maujood runners ke peeche rehta hai. Ye bilkul hamara niyam hai, aur hamara `brute.py` checker yahi karta hai.

Iska kharcha kitna hai? `m` runners ka sort `O(m log m)` hai, aur hum har `q` naye runner ke baad sort karte hain, isliye kul `O(q · m log m)`. Ek runner rakhne ke liye sab kuch dobara sort karna is baat ko bekaar kar deta hai ki board pehle se sorted tha.

> **Note:** Is problem ki limits ke saath (kul zyada se zyada 2000 runners) brute force kaafi tez hai, aur shift wala array insert bhi. Ye problem time limit harane ke baare me nahi hai. Ye list ki skill ke baare me hai: jagah se pehle wala node dhoondhna, node ko jodna, aur head aur end sambhalna. Agle chapters bilkul yahi steps wahan use karte hain jahan array bahut dheema hota.

Ek lalchane wala "tez" idea bhi hai: agar naya time head se chhota ya tail se bada ho to head ya tail par insert karo, warna "beech me kahin". Beech wale case me ye phir bhi ek walk hai, aur galat hone ke liye do special cases aur jod deta hai. Dummy wale plan me koi special case hai hi nahi.

### Optimal

Head ke aage ek **dummy** node rakho: `nxt[dummy] = head`. Ab har asli node se pehle, aur "head se pehle wali jagah" se pehle bhi, ek node hai.

Ek pointer `prev` ko dummy se chalao. Use tab tak aage badhao jab tak agla node maujood hai **aur** naye runner se dheema nahi hai:

```python
def insert_sorted(tm, nxt, head, node):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    while nxt[prev] != 0 and tm[nxt[prev]] <= tm[node]:
        prev = nxt[prev]
    nxt[node] = nxt[prev]
    nxt[prev] = node
    return nxt[dummy]
```

Jab loop rukta hai, to do me se ek baat sach hai:

- `nxt[prev]` 0 hai: sab tez ya barabar hain, isliye naya runner end par jaata hai; ya
- `nxt[prev]` pehla strictly dheema runner hai, isliye naya runner theek usse pehle jaata hai.

Dono case me naya node `prev` ke theek baad jaata hai. Do link badlaav ye kar dete hain:

```text
before:   prev = [12|1310] -> [13|1400]            new node x = [21|1310]
step 1:   x.next = prev.next                       [21] -> [13]
step 2:   prev.next = x                            [12] -> [21] -> [13]
```

Yahan `prev` khud runner 12 ka node hai: walk runner 12 ke paar gayi kyunki `1310 <= 1310`. Yahi tie ka niyam kaam kar raha hai.

Do lines ka **kram** zaroori hai. Agar hum pehle `nxt[prev] = node` likhte, to `nxt[node] = nxt[prev]` abhi likhi value padhta aur node ko khud ko point karwa deta. Baaki list kat jaati, aur agli walk hamesha ghoomti rehti. **Hamesha pehle naye node ko baaki list se jodo, phir list ko naye node se.**

Jin teen cases ki chinta thi wo ab muft me sambhal gaye:

- **Naya sabse tez runner.** Loop bilkul nahi hilta, `prev` dummy hai, aur `nxt[dummy]` naya node ban jaata hai. Hum `nxt[dummy]` lautate hain, isliye caller ko naya head milta hai.
- **Khaali board.** `nxt[dummy]` 0 hai, loop nahi chalta, aur naye node ko `next = 0` milta hai aur wo `nxt[dummy]` ban jaata hai: ek node wali list ka head.
- **Naya sabse dheema runner.** Loop aakhri node tak chalta hai aur rukta hai kyunki `nxt[prev]` 0 hai. Naye node ko `next = 0` milta hai: wo naya aakhri node hai.

Chalo pehla sample haath se chalate hain. Board nodes 1, 2, 3 = runners 11(1250), 12(1310), 13(1400) hai. Naye runners nodes 4, 5, 6 = runners 21(1310), 22(1200), 23(1500) hain. `D` dummy hai.

```text
insert node 4 (21, 1310):
  prev = D;  next is 1 (1250 <= 1310)  ->  prev = 1
             next is 2 (1310 <= 1310)  ->  prev = 2
             next is 3 (1400 >  1310)  stop
  nxt[4] = 3, nxt[2] = 4               board: 11 12 21 13

insert node 5 (22, 1200):
  prev = D;  next is 1 (1250 >  1200)  stop
  nxt[5] = 1, nxt[D] = 5               board: 22 11 12 21 13   (new head)

insert node 6 (23, 1500):
  prev = D;  passes 5, 1, 2, 4, 3      next is 0, stop
  nxt[6] = 0, nxt[3] = 6               board: 22 11 12 21 13 23 (new tail)
```

Head se aakhri walk `22 11 12 21 13 23` print karti hai, jo mel khaata hai.

Doosra sample wo cases jaanchta hai jo pehla nahi jaanchta: ek board jo **khaali** shuru hota hai, aur list ke **end** par ek tie.

```text
board 1 is empty: head = 0. Runners 5, 6, 7 are nodes 1, 2, 3.
insert node 1 (5, 1800):  nxt[D] = 0, loop does not run   nxt[1] = 0, nxt[D] = 1   board: 5
insert node 2 (6, 1700):  next is 1 (1800 > 1700), stop    nxt[2] = 1, nxt[D] = 2   board: 6 5
insert node 3 (7, 1800):  passes 2 and 1 (both <= 1800)    nxt[3] = 0, nxt[1] = 3   board: 6 5 7
```

Aakhri line dekho: runner 7 ka runner 5 se tie hai, jo aakhri node hai. Walk `<=` ki wajah se node 1 (runner 5) ke paar jaati hai, `nxt[1] = 0` paati hai, aur end ke paar padhe bina wahin rukti hai. Naya node aakhri node ban jaata hai. Null check aur tie ke niyam, dono ne ek hi step me apna kaam kiya.

#### Board sorted kyun rehta hai

Maan lo insert se pehle board tie ke niyam ke saath sorted hai, aur us pal ko dekho jab loop rukta hai. Head se `prev` tak har node ke paar walk gayi, aur loop sirf `<= tm[node]` time wale nodes ke paar jaata hai, isliye wo sab sahi tarah naye runner se pehle aate hain. `prev` ke baad wala node, agar hai, to uska time `> tm[node]` hai, aur kyunki board sorted tha, uske baad ka har node kam se kam utna hi dheema hai. Isliye naye runner ke baad ka har node strictly dheema hai. Hamare niyam ke dono hisse sach hain, aur purane runners ka kram nahi badla. Induction se har insert ke baad board sorted hai.

### Galat mod jo dekhne chahiye

**Galat mod 1: `<=` ki jagah `<`.** `tm[nxt[prev]] < tm[node]` ke saath walk pehle **barabar ya dheeme** runner par ruk jaati hai. Pehle sample par runner 21 runner 12 se pehle ruk jaata hai aur board `22 11 21 12 13 23` ban jaata hai. Times abhi bhi sorted hain, isliye agar tum sirf times jaancho to ye galti chhootna aasan hai. **Seekh: walk ki tulna hi wo jagah hai jahan tie ka niyam rehta hai; `<=` nayi value ko uske barabar walon ke baad rakhta hai, `<` pehle.**

**Galat mod 2: dummy nahi.** Kai pehli koshishein walk head se shuru karti hain: `prev = head`. Ye har us runner ke liye chalta hai jo head ke baad aata hai. Par head se tez runner ko bhi code head ke **baad** jodta hai, doosre number par. Pehle sample me runner 22 doosre number par aata hai. Ilaaj ya to ek special case hai ("agar list khaali hai ya `tm[node] < tm[head]`, to aage jodo aur naya node lautao") ya dummy, jise koi special case nahi chahiye. **Seekh: jab head badal sakta hai, to dummy head ko ek aam node bana deta hai.**

**Galat mod 3: null check nahi.** Asli nodes ke saath, `while (cur.next.time <= x.time)` jaisi walk `cur.next.time` padhti hai tab bhi jab `cur.next` null ho. Ye sabse dheeme runner par crash karta hai, aur khaali board ke pehle runner par bhi. **Seekh: agle node se padhne se pehle jaancho ki wo maujood hai; ye check shart me pehle rakho taaki short-circuit ho.**

**Galat mod 4: links galat kram me.** `nxt[node] = nxt[prev]` se pehle `nxt[prev] = node` ek node ko khud ko point karwa deta hai, jaisa humne dekha. List `prev` ke baad ka sab kuch kho deti hai, aur agli walk ya aakhri print kabhi khatam nahi hota.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya walk **dummy** se shuru hoti hai, `nxt[dummy] = head` ke saath? Haan.
- Kya shart `nxt[prev] != 0` **pehle** jaanchi jaati hai? Haan.
- Kya tulna **`<=`** hai? Haan.
- Kya `nxt[node]` `nxt[prev]` se **pehle** set hota hai? Haan.
- Kya head `nxt[dummy]` se wapas padha jaata hai? Haan.
- Kya khaali board (`head = 0`) theek hai? Haan.

Pehle `n` runners seedhe `1 → 2 → … → n` ki tarah jode jaate hain, kyunki wo pehle se kram me hain. Sirf naye runners `insertSorted` se guzarte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `prev` har us runner ke paar chalta hai jo dheema nahi hai, phir links ki ek jodi naye runner ko jagah par rakh deti hai.

[[visual:race-board-dry-run]]

### Time complexity kya hai?

Ek insert zyada se zyada poore board par chalta hai, O(m), jahan `m = n + q`. `q` inserts ke saath Time complexity O(q · m) hai, yahan zyada se zyada lagbhag `2000 · 2000 / 2 = 2 · 10^6` steps. Brute force O(q · m log m) tha.

### Space complexity kya hai?

Nodes ke liye O(m), aur O(1) extra: dummy aur `prev`.

### Dilchasp observations

- Saare runners ko ek-ek karke ek khaali sorted list me insert karna **khud** ek sorting algorithm hai: linked list par insertion sort. `<=` ke niyam ke saath ye stable sort hai.
- Kharcha walk ka hai, link muft hai. Array me ulta hai: jagah dhoondhna binary search ho sakta hai, par gap kholna uske baad sab kuch khiskata hai.
- Linked list binary search nahi kar sakti, kyunki wo beech me kood nahi sakti. Isiliye sorted lists par chala jaata hai, search nahi kiya jaata.
- Wahi "pehle wala node dhoondho, phir jodo" step position se delete karta hai, kisi node ke baad insert karta hai, aur sorted kram me insert karta hai. Sirf rukne ka niyam badalta hai.
- Asli nodes ke saath code ki shakal wahi hai: `Node* prev = &dummy; while (prev->next && prev->next->time <= x->time) prev = prev->next; x->next = prev->next; prev->next = x;`. `&&` pehle null jaanchta hai, isliye doosra hissa kabhi null pointer par nahi padha jaata.

### Aam galtiyan

- `<=` ki jagah `<`: ties galat kram me.
- Na dummy, na special case: naya sabse tez runner doosre number par.
- `next` jaanche bina `next.time` padhna: end par ya khaali board par crash.
- Galat kram me jodna: ek node jo khud ko point karta hai.
- Head lautana bhool jaana, ya purana head lautana.

### Hum tie ka niyam kaise jaanchte hain

Jis test ke saare times alag hon wo `<=` aur `<` me fark nahi bata sakta. Isliye hamare kai tests times ki ek patli patti use karte hain, lagbhag 10 sauve hisse chaudi, jahan ties aam hain, aur kuch boards par har time barabar hai. Un boards par sahi jawab bas aane ka kram hai, aur jo bhi program naye runner ko barabar runner ke aage rakhta hai wo turant fail hota hai.

### Hamare tests kaunse edge cases jaanchte hain

Khaali board; har naya runner sabse tez (har baar head badalta hai); har naya runner sabse dheema; har time barabar; upar, beech me aur neeche ties; sabse tez aur sabse dheeme times `1000` aur `3000`; aur `2000` runners wala ek board.

### Interview follow-ups

- "Ties pehle se maujood runners se **pehle** jaane chahiye." `<=` ko `<` karo. Pehle galat mod se bas ek character ka fark.
- "Runners pehle se time ke kram me aate hain." Jahan pichhla gaya uska ek pointer rakho aur agli walk wahin se shuru karo; kul walks O(m) hain. Ye pichhle chapter ka merge wala idea hai.
- "Disqualify hue runner ko bib se hatao." `prev` pointer ke saath chalo aur jis node ka bib mile use unlink karo.
- "Har insert ke baad board dikhao." Har call ke baad print karo: har print O(m).

**Seekh: sorted list me insert karne ke liye jagah se pehle wale node tak chalo, `<=` ya `<` se tay karo ki barabar values kahan jaayein, aur dummy node ko head aur khaali list ko aam case banane do.**
