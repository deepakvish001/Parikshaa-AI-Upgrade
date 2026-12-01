## Samasya

**Parchiyan ek taar par chain ki tarah latki hain (parchi `i` parchi `i + 1` se pehle), har ek par ek room number. Chain ko room number se list par merge sort karke, relink karke sort karo, ek jaise room numbers ko taar ke kram me rakhte hue, aur parchi numbers sorted kram me print karo.**

```text
Input                 Output
2                     2 4 1 3
4                     1
305 112 305 112
1
7
```

Room `112` parchi 2 aur 4 par hai, room `305` parchi 1 aur 3 par. Room se sorted, aur har room ke andar taar ke kram me: `2 4 1 3`. Doosre taar par ek parchi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me sort ka plan banane se pehle do cheezein poochho: "Kya barabar keys ko apna kram rakhna hai?" (yahan haan: sort **stable** hona chahiye) aur "Kya main extra memory use kar sakta hoon?" (yahan hume list ko khud sort karna hai, links badal kar, array me copy karke nahi). Dono jawab ek hi algorithm ki taraf ishaara karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Taar ek **chain** hai: parchi `1`, phir parchi `2`, …, phir parchi `n`.
- Hum **room number** se sort karte hain, sabse chhota pehle.
- Barabar room numbers apna **taar wala kram** rakhte hain: sort **stable** hai.
- Hume parchiyon ko **relink** karna hai, array me copy nahi, aur library sort nahi bulana.
- Hum **parchi numbers** print karte hain, room numbers nahi. Output isi tarah stability dikhata hai.
- Ek taar par **`10^5` parchiyan** ho sakti hain, to `O(n^2)` sort bahut dheema hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int sortList(vector<int>& val, vector<int>& nxt, int head) {
    // a chain of 0 or 1 slips is already sorted
    // cut the chain into two halves
    // sort each half (the same function)
    // merge the two sorted halves and return the new head
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (room numbers, links, pehli parchi) aur bahar kya aata hai (sorted chain ki pehli parchi). `nxt` ke andar links badalte hain; `val` kabhi nahi badalta.

### Input ke baare me sawaal

- Kya taar par ek parchi ho sakti hai? **Haan.** Tab wo pehle se sorted hai.
- Kya room numbers dohra sakte hain? **Haan.** Kai parchiyan ek room ki ho sakti hain, aur kuch taaron par sirf ek room hai.
- Kya taar pehle se sorted, ya ulta ho sakta hai? **Haan.** Dono tests me aate hain.
- Kya room number `0` ho sakta hai? **Haan.** Room numbers `0` se `10^6` tak hain. Dhyan do: `0` `nxt` me hamara "koi parchi nahi" ka nishaan bhi hai, par `val` me kabhi nahi, to koi takraav nahi.
- Kitna bada? **`10^4` taar tak, kul `10^5` parchiyan.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` parchi numbers**, sorted kram me.
- Kya do jawab sahi ho sakte hain? **Nahi.** Sort stable hai, to barabari ke saath bhi kram poori tarah tay hai.

> **Note:** "Stable" kai sahi jawabon wale sort ko ek sahi jawab wala sort bana deta hai. Isiliye output parchi numbers hai: jo sort ek room ki do parchiyon ki jagah badal deta hai wo alag line print karta hai aur pakda jaata hai.

### Kya store karein

Chain ek **array pool** hai: parchi `i` node `i` hai, `val[i]` uska room number aur `nxt[i]` uska arrow, `0` `null` ki tarah. Ise banana har parchi ke liye ek line hai: `nxt[i] = i + 1`, aur `nxt[n] = 0`. Asli nodes ke saath har parchi ek `Node` hai jisme ek room number aur ek `next` pointer hai.

Slot `0` kabhi parchi nahi hota. k-group wali samasya ki tarah, hum use ek **dummy** ko de dete hain: merge apna nateeja `nxt[0]` ke peeche banata hai. Merges ek ek karke hote hain, to ek dummy kaafi hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rooms 9 9            ->  slips 1 2
```

**Kyun ye example?** Do barabar rooms. Stable sort ko inki jagah nahi badalni chahiye. Barabari par baad wali parchi lene wala koi bhi comparison yahan fail hota hai.

```text
rooms 450 420 410 402 401   ->  slips 5 4 3 2 1
```

**Kyun ye example?** Taar ghat-te kram me hai, kuch saral sorts ke liye sabse bura case. Jawab taar ko ulta padhna hai.

```text
rooms 305 112 305 112   ->  slips 2 4 1 3
```

**Kyun ye example?** Ye chhota hai, dono halves me barabari hai, aur do levels par merge chahiye. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- **Do sorted chains** ko merge karna aasaan hai aur har parchi par ek step leta hai: dono aage wale compare karo, chhota lo, aage badho. Ye humne pichhle chapter me kiya tha.
- **Ek parchi** ki chain sorted hai.
- To agar hum chain ko do halves me kaat sakein, har half sort karein, aur merge karein, to sorted chain milti hai. Har half usi tarah sort hota hai: ye **recursion** hai.
- Linked list par beech me kaatna slow aur fast ki ek walk leta hai, aur merge koi extra memory nahi leta: hum sirf relink karte hain. Kahin bhi array nahi chahiye.

### Brute force

List par sabse saral in-place sort **insertion sort** hai: parchiyan taar se ek ek karke uthao, aur har ek ko badhti hui sorted chain me rakho, us aakhri parchi ke baad jiska room number bada nahi. "Bada nahi" (`<=`) barabari ko taar ke kram me rakhta hai, to ye stable hai.

```cpp
int sortedHead = 0;
int cur = head;
while (cur != 0) {
    int after = nxt[cur];
    if (sortedHead == 0 || val[cur] < val[sortedHead]) {
        nxt[cur] = sortedHead;
        sortedHead = cur;
    } else {
        int p = sortedHead;
        while (nxt[p] != 0 && val[nxt[p]] <= val[cur]) p = nxt[p];
        nxt[cur] = nxt[p];
        nxt[p] = cur;
    }
    cur = after;
}
```

Ye sahi, stable hai aur `O(1)` memory leta hai. Par list par hum sorted hisse ke beech me kood nahi sakte, to har insert uske head se chalta hai. Pehle se sorted taar par har nayi parchi bilkul ant me jaati hai: `1 + 2 + … + (n − 1)` steps, `10^5` parchiyon ke liye lagbhag `5 · 10^9`. Random taaron par bhi ye lagbhag `n^2 / 4` hai. Bahut zyada dheema.

Hamara **checker** Python ka `sorted(range(1, n + 1), key=…)` hai, jo stable hai. Ye tez hai, par ye array sort hai, aur samasya list ko khud sort karne ko kehti hai.

Ye raha complexity check. Kya isse behtar ho sakta hai?

- Jo bhi sort sirf room numbers compare karta hai use worst case me lagbhag `n log2 n` comparisons chahiye. `10^5` parchiyon ke liye ye lagbhag `1.7 · 10^6` hai: bahut chhota.
- Merge sort is seema tak pahunchta hai, aur list par use koi extra array nahi chahiye: merge sirf relink karta hai. (Array par merge sort ko `n` items ka doosra array chahiye; list par nahi.)

### Optimal

Merge sort ke teen hisse hain: **base case**, **split**, aur **merge**.

**Base case.** Agar chain khaali hai (`head == 0`) ya usme ek parchi hai (`nxt[head] == 0`), to `head` lautao. Wo sorted hai.

**Split.** Hum chahte hain ki pehla half `slow` par khatam ho, aur halves jitne ho sake barabar hon. Hum `slow` ko `head` par aur `fast` ko `nxt[head]` par shuru karte hain, ek parchi aage:

```python
slow = head
fast = nxt[head]
while fast != 0 and nxt[fast] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
right = nxt[slow]
nxt[slow] = 0
```

Chhoti chains par gino. Do parchiyan: `fast` parchi 2 hai aur `nxt[2] = 0`, to loop nahi chalta, `slow` parchi 1 hai, aur halves ek aur ek ke hain. Teen parchiyan: wahi, `slow` parchi 1 hai, halves ek aur do ke. Chaar parchiyan: ek round, `slow` parchi 2 hai, halves do aur do ke. Kaat `nxt[slow] = 0` left half ko apni alag chain banati hai.

`fast` ko ek parchi aage kyun shuru karna hai? `fast = head` ke saath, do parchiyan `slow` = parchi 2 aur ek **khaali** right half deti. Tab left half wahi do-parchi chain hai jisse hum shuru hue the, aur function khud ko us par phir bulata hai, aur phir, hamesha ke liye. Split ko **dono halves chain se chhote** banane chahiye, aur `fast` ko aage shuru karna do ya zyada parchiyon ki har chain ke liye ye pakka karta hai.

**Merge.** Dummy `0` ke peeche ek `tail` rakho. Jab tak dono chains me parchiyan hain, chhote room number wala aage wala lo. **Barabari par left chain se lo**: left half me wo parchiyan hain jo taar par pehle thi, to isse sort stable rehta hai. Jab ek chain khatam ho, doosre ka poora baaki ek step me `tail` ke baad latka do.

```python
def merge(val, nxt, a, b):
    tail = 0
    while a != 0 and b != 0:
        if val[b] < val[a]:
            nxt[tail] = b
            tail = b
            b = nxt[b]
        else:
            nxt[tail] = a
            tail = a
            a = nxt[a]
    nxt[tail] = a if a != 0 else b
    return nxt[0]
```

Aur poora sort:

```python
def sort_list(val, nxt, head):
    if head == 0 or nxt[head] == 0:
        return head
    slow = head
    fast = nxt[head]
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    right = nxt[slow]
    nxt[slow] = 0
    left = sort_list(val, nxt, head)
    right = sort_list(val, nxt, right)
    merged = merge(val, nxt, left, right)
    return merged
```

Chalo sample 1 haath se chalate hain. `val[1..4] = 305 112 305 112` aur chain `1 → 2 → 3 → 4` hai. Ye raha recursion tree; har box ek call hai, jis chain ko wo leta hai aur jo chain lautata hai uske saath.

```text
                    sort(1 2 3 4) -> 2 4 1 3
                   /                        \
        sort(1 2) -> 2 1              sort(3 4) -> 4 3
         /        \                    /        \
   sort(1) -> 1  sort(2) -> 2    sort(3) -> 3  sort(4) -> 4
```

Calls tree me **neeche** leaves tak jaati hain, jo base cases hain, aur merges wapas **upar** aate hain. Ye rahe frames us kram me jisme wo hote hain:

```text
frame                 what happens
sort(1)  [1 2 3 4]    slow = 2, cut: left 1 2, right 3 4
  sort(1)  [1 2]      slow = 1, cut: left 1, right 2
    sort(1)  [1]      base case: returns 1
    sort(2)  [2]      base case: returns 2
  merge(1, 2)         112 < 305: take 2, then the rest 1: returns 2 (2 -> 1)
  sort(3)  [3 4]      slow = 3, cut: left 3, right 4
    sort(3)  [3]      base case: returns 3
    sort(4)  [4]      base case: returns 4
  merge(3, 4)         112 < 305: take 4, then the rest 3: returns 4 (4 -> 3)
merge(2, 4)           see the table below: returns 2 (2 -> 4 -> 1 -> 3)
```

Aakhri merge wo jagah hai jahan stability dikhti hai:

```text
a (room)   b (room)   rule              take  tail
2 (112)    4 (112)    tie: take a       2     2
1 (305)    4 (112)    112 < 305         4     4
1 (305)    3 (305)    tie: take a       1     1
0          3          a ran out         rest 3 hung after 1
```

Parchi 2 se walk `2 → 4 → 1 → 3 → 0` hai, to hum `2 4 1 3` print karte hain. Dono barabariyan left chain ko gayi, jisme pehle wali parchi thi: parchi 2 parchi 4 se pehle, aur parchi 1 parchi 3 se pehle. Match karta hai.

Doosre taar par ek parchi hai, to `sort_list` turant `1` lautata hai, aur hum `1` print karte hain.

Sample 2 me pehla taar bada hai, parchi 1 se 6 par `214 108 214 301 108 214`. Uske tree me ek level zyada hai, kyunki teen ka har half asamaan bant-ta hai, ek aur do:

```text
                      sort(1 2 3 4 5 6) -> 2 5 1 3 6 4
                     /                                \
          sort(1 2 3) -> 2 1 3                 sort(4 5 6) -> 5 6 4
          /          \                         /          \
   sort(1) -> 1   sort(2 3) -> 2 3      sort(4) -> 4   sort(5 6) -> 5 6
                   /      \                             /      \
                 2         3                           5        6
```

Chhe ki chain teen aur teen me bant-ti hai, aur har teen ek aur do me. `sort(2 3)` me rooms `108` aur `214` hain, pehle se kram me, to merge 2 leta hai phir 3 latkata hai. `sort(1 2 3)` me `1` (room 214) ka `2 3` ke saath merge 2 (108) leta hai, phir parchi 1 aur parchi 3 (dono 214) ke beech barabari hai aur left se parchi 1 leta hai: `2 1 3`. Right par `5 6 4`. Sabse upar ka merge 2 aur 5 leta hai (dono 108; left se parchi 2 pehle), phir 1, 3 (left se, 214) 6 (right se, 214) se pehle, phir 4 (301). Hum `2 5 1 3 6 4` print karte hain.

> **Note:** Barabari par left se lena hamare split ki wajah se sahi hai: left half ki har parchi taar par right half ki har parchi se **pehle** thi, aur har half ke andar sorted chains barabar rooms me taar ka kram rakhti hain (usi niyam se, ek level neeche). To "barabari par left pehle" ka matlab hamesha "barabari par taar par pehle wali pehle" hai.

Sort sahi kyun hai? **Lambai par induction** se. 0 ya 1 parchi ki chain waisi hi lautayi jaati hai, aur wo sorted aur stable hai. Lambi chain ke liye split do chains deta hai, har ek **sach me chhoti** (kyunki `fast` aage se shuru hota hai), to induction se har recursive call apna half sorted aur stable lautati hai. Merge har step par sabse chhota aage wala leta hai; dono chains sorted hain, to wo aage wala dono me bachi sabse chhoti parchi hai, isliye merged chain sorted hai. Barabari left ko jaati hai, jo note ke mutabik taar ka kram rakhti hai. Merge me har parchi theek ek baar judti hai (loop har step ek jodta hai, aur aakhri line poora baaki), to koi parchi khoti ya dohrati nahi.

Kya slot `0` me dummy nested calls me surakshit hai? Haan, kyunki koi merge kabhi tab nahi chalta jab doosra merge aadha ho. Har call apna merge shuru karne se **pehle** apni dono recursive calls khatam karti hai, aur merge kuch nahi bulata. To kisi bhi pal zyada se zyada ek merge `nxt[0]` use kar raha hota hai. Jab wo `nxt[0]` lautata hai, value `merged` me copy ho jaati hai, aur agla merge slot `0` ko aaram se overwrite kar sakta hai.

**`O(n log n)` kyun?** Tree ko levels se dekho. Sabse upar ek merge `n` parchiyan sambhalta hai. Ek level neeche do merges `n / 2` har ek: phir `n`. Har level kul `n` parchiyan split aur merge karta hai, aur har level chains ko aadha karta hai, to lagbhag `log2 n` levels hain (`10^5` ke liye 17). Split ki walks har level par merges jitni hi lagti hain, lagbhag `n / 2`. To kul lagbhag `n log2 n` steps, `10^5` parchiyon ke liye lagbhag `1.7 · 10^6`.

Is farak par numbers lagao. `10^5` parchiyon ke taar ke liye merge sort lagbhag `17` levels me `10^5` links karta hai: do million se kam steps, C++ me kuch milliseconds aur Python me ek second se kaafi kam. Usi sorted taar par insertion sort `1 + 2 + … + 99999` steps chalta hai, lagbhag paanch arab: C++ me bhi seconds, Python me minutes. Farak koi constant factor nahi; ye `n` ke saath badhta hai, isiliye ek bade taar wala test dono ko alag pehchaanne ke liye kaafi hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: right half ki taraf `<=`.** `if val[b] <= val[a]: take b` likhna bekhatar lagta hai, kyunki barabar room numbers "ek jaise" hain. Par ye har barabari par **baad wali** parchi leta hai. `305 112 305 112` par aakhri merge tab `4 2 3 1` deta hai, aur do parchiyon `9 9` par ye `2 1` print karta hai. Bade room numbers wale random test me barabari lagbhag kabhi nahi hoti, to ye bug chhupa rehta hai jab tak tests me bahut barabar rooms na hon. **Seekh: stable merge me sakht `<` hi poori baat hai; comparison likhne se pehle likho ki barabari kaun jeetega.**

**Galat raasta 2: baaki bhoolna.** Loop tab rukta hai jab ek chain khatam hoti hai, par doosri chain me abhi parchiyan hain. Jo merge nateeje ko `nxt[tail] = 0` se khatam karta hai wo unhe kho deta hai. Sample par pehla merge `merge(1, 2)` parchi 2 leta hai, phir parchi 1 ke intezaar karte hue ruk jaata hai, aur parchi 1 gayab. Level dar level parchiyan gayab hoti jaati hain, aur poora pehla taar sirf `2` print karta hai. **Seekh: har merge "baaki latkao" par khatam hota hai; ye ek line hai, aur yahi line har parchi bachati hai.**

**Galat raasta 3: aisa split jo chhota nahi karta.** `fast = head` ke saath do parchiyon ki chain khud me aur khaali me bant-ti hai, aur recursion kabhi khatam nahi hota. Java aur C++ me ye stack overflow hai, crash, galat jawab nahi. **Seekh: split ko do-parchi chain par haath se check karo; dono halves khaali nahi hone chahiye.**

**Galat raasta 4: kaat bhoolna.** Agar `nxt[slow] = 0` gayab hai, to "left half" abhi bhi right half me chalta hai, left call phir poori chain dekhti hai, aur phir recursion kabhi khatam nahi hota. **Seekh: split do cheezein hai, beech dhoondhna aur link kaatna.**

**Galat raasta 5: insertion sort.** Ye brute force hai: stable, in place, chhota, aur sahi. Chhote tests par pass hota hai. `10^5` parchiyon ke sorted taar par ye arbon steps leta hai. **Seekh: list par jo bhi sort head se jagah dhoondhta hai wo `O(n^2)` hai; merge sort wo sort hai jo lists ko suit karta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case 0 ya 1 parchi ke liye `head` lautata hai? Haan.
- Kya `fast` `nxt[head]` se shuru hota hai, taaki do parchiyan ek aur ek me bantein? Haan.
- Kya left half `nxt[slow] = 0` se kata hai? Haan.
- Kya hum dono recursive calls ke lautaye heads rakhte hain? Haan.
- Kya merge right se tabhi leta hai jab `val[b] < val[a]`? Haan.
- Kya merge `nxt[tail] = a if a != 0 else b` par khatam hota hai? Haan.
- Kya recursion depth theek hai? Ye lagbhag `log2 n` hai, 20 se kam, har language me.

C++ me merge ka naam `mergeChains` hai, `merge` nahi, kyunki `std::merge` hota hai aur `using namespace std` use chun sakta hai. C aur JavaScript me ye aadat ki wajah se `merge_chains` aur `mergeChains` hai. Python me recursion loop se dheema hai, par yahan kul lagbhag `2n` calls hi hain (har parchi ek baar leaf hai, aur `n − 1` merges hain), to `10^5` parchiyon ka taar second ke ek hisse me sort ho jaata hai. Recursion depth 20 se kam hai, to `sys.setrecursionlimit` nahi chahiye: default limit 1000 bahut door hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: neeche jaate hue har base case ke liye ek frame, aur wapas upar aate hue har merge ke liye ek.

[[visual:dhobi-dry-run]]

### Time complexity kya hai?

Calls ke lagbhag `log2 n` levels hain. Har level par splits lagbhag `n / 2` parchiyon par chalte hain aur merges `n` parchiyan jodte hain. To Time complexity har taar ke liye `O(n log n)` hai, aur poore input ke liye zyada se zyada lagbhag `10^5 · 17` steps. Padhna aur print karna `O(n)` hai. Insertion sort `O(n^2)` tha.

### Space complexity kya hai?

Parchiyon ka koi array nahi banta; sirf links badalte hain. Recursion stack par lagbhag `log2 n` frames rakhta hai, har ek me kuch numbers: `O(log n)` extra space. Ye depth bahut chhoti hai, to kisi language me stack ki pareshani nahi, recursive list reversal se alag, jiski depth `n` hai.

### Dilchasp observations

- List par merge sort ko extra array nahi chahiye. Array par merge ke liye `O(n)` extra memory chahiye. Isiliye linked lists sort karne ke liye ye aam chunaav hai.
- Quick sort singly linked list par asuvidhajanak hai (peeche nahi chal sakte, sorted input par kharab pivot) aur bina extra dhyan ke stable nahi. Heap sort ko positions par koodna padta hai. Merge sort sirf aage chalta hai, jisme list acchi hai.
- Split wahi slow aur fast walk use karta hai jo list ke beech ke liye, par `fast` ek parchi aage ke saath, to odd chain me left half ko chhota hissa milta hai: teen parchiyan ek aur do me bant-ti hain.
- **Bottom-up** merge sort recursion se bachta hai: 1 ke runs merge karo, phir 2 ke, phir 4 ke, har baar chain par chalte hue. Ye `O(1)` extra space leta hai, uljhe hue code ki keemat par.
- Pehle se sorted taar par har merge pehle poori left chain leta hai aur phir right chain ek step me latkata hai, to merges jaldi hote hain, par splits phir bhi har level par chalte hain: sorted input par merge sort `n log n` se tez nahi hota, jabki insertion sort **aur dheema** ho jaata hai. Kuch library sorts (jaise Python wala) pehle se sorted runs check karte hain aur behtar karte hain; saada merge sort nahi.
- Merge sort sorted hone ke baad ek hi half ki do parchiyon ko kabhi compare nahi karta, to barabari sirf merge tod sakta hai, aur merge use left ki taraf todta hai. Stability ka poora saboot yahi hai.
- Asli nodes ke saath merge `if (b->v < a->v) { tail->next = b; b = b->next; } else { tail->next = a; a = a->next; } tail = tail->next;` padhta hai aur `tail->next = a ? a : b;` par khatam hota hai.

Bottom-up merge sort par kuch shabd, kyunki interviewers ise poochhna pasand karte hain. Pehle parchiyan gino. Phir `width = 1, 2, 4, …` ke liye jab tak `width < n`: dummy se chain par chalo, `width` parchiyon ka ek run kaato, `width` parchiyon ka agla run kaato, dono merge karo, nateeje ko ho chuke hisse ke tail ke baad latkao, aur chain khatam hone tak dohrao. Har pass `O(n)` hai aur `log2 n` passes hain. Merge aur kaat upar jaise hi hain; sirf kaam ka kram badalta hai, "recursion se top-down" se "loops se bottom-up".

### Aam galtiyan

- Right half ke paksh me `<=`, jo stability todta hai.
- Merge loop ke baad chain ka baaki na latkana.
- `fast` ko `head` se shuru karna, to do parchiyan kabhi nahi bant-ti.
- Kaat `nxt[slow] = 0` bhoolna.
- Recursive calls ke lautaye heads chhodna (sort ke baad purana head aam taur par pehli parchi nahi hota).
- Room numbers ko array me copy karna, sort karna, aur wapas likhna: ye values sort karta hai, parchiyan nahi, aur kho deta hai ki kis parchi ka kaun sa room tha.
- C++ merge ka naam `merge` rakhna, jo `std::merge` se takra sakta hai.
- Sirf bade random room numbers se test karna, jahan barabari lagbhag kabhi nahi hoti, to unstable merge sahi dikhta hai.

### Brute force se milaan

Stable `sorted` checker natural saathi hai. **Chhote room range** (rooms `0` se `3`) wale kai chhote taar lo, kyunki unstable merge sirf barabari par dikhta hai, aur ek do taar jahan har parchi ka room ek hi ho. Sorted, ulte aur random taar jodo. Speed ke liye `10^5` parchiyon ka ek sorted taar insertion sort ka time khatam karta hai, aur `10^5` barabar rooms wala bhi.

### Hamare tests kaun se edge cases check karte hain

Ek parchi; do barabar parchiyan; do parchiyan jo jagah badalti hain; sabse chhote aur sabse bade room numbers barabari ke saath; ek room me paanch parchiyan; chhe ke sorted aur ulte taar; do baari baari aate rooms; dono halves me barabari; ek input me ek, do aur teen barabar parchiyan; rooms `0` se `3` wale `10^4` chhote taar; aur `10^5` parchiyon ke taar jo sorted, ulte, sab barabar, random, aur barabari se bhare hain.

### Interview follow-ups

- "Bina recursion ke sort karo." Bottom-up merge sort: chain par passes me lambai 1, 2, 4, … ke runs merge karo, usi merge se.
- "Ghat-te kram me sort karo, phir bhi stable." Right se tabhi lo jab `val[b] > val[a]`; barabari abhi bhi left ko.
- "`k` sorted lists merge karo." Unhe jodon me merge karo, round ke baad round, tree ke levels ki tarah: kul `N` parchiyon ke liye `O(N log k)`.
- "Room se sort karo, aur room ke andar bag ke wazan se." Merge me jode (room, wazan) ko compare karo, ya, kyunki sort stable hai, pehle wazan se sort karo aur phir room se: doosra stable sort har room ke andar wazan ka kram rakhta hai.
- "Sort ke baad dohraaye rooms hatao." Sorted chain me barabar rooms padosi hain, to ek pass jo pichhle ke barabar room wali parchi chhod de kaafi hai.

**Seekh: list kood nahi sakti, par muft me bant aur relink ho sakti hai, to wo sort jo sirf aage chalta hai, aadhe me bant-ta hai aur relink karke merge karta hai, lists ka natural sort hai, aur use stable rakhne ke liye merge me ek sakht `<` hi kaafi hai.**
