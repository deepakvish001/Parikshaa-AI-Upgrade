## Samasya

**Relay list sabse tez runner `h` se sabse dheeme tak ek chain hai (`next[i]` = `i` se theek dheema runner, `0` = koi nahi). Ise in place relink karo is kram me: sabse tez, sabse dheema, doosra sabse tez, doosra sabse dheema, aur aise hi, `O(1)` extra memory ke saath, aur naya kram print karo.**

```text
Input                 Output
2                     5 4 2 3 7 6 1
7 5                   3 2 1 4
6 7 4 0 2 3 1
4 3
4 0 1 2
```

Pehli list, sabse tez se sabse dheeme tak, `5 2 7 1 6 3 4` hai. Hum `5` (sabse tez), `4` (sabse dheema), `2`, `3`, `7`, `6` lete hain, aur beech wala runner `1` aakhir me aata hai: `5 4 2 3 7 6 1`. Doosri list `3 1 4 2` badal kar `3 2 1 4` banti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me plan banane se pehle poochho ki kya allowed hai: "Kya main nodes ko ek array me copy kar sakta hoon?" Yahan jawab hai nahi: badlaav in place hona chahiye, `O(1)` extra memory ke saath. Array ke saath ye samasya ek two-pointer exercise hai; uske bina ye lists ko kaatne, ulta karne aur bunne ka sabak ban jaati hai.

Chalo statement ko uske **key hisson** me todte hain:

- List **links ki ek chain** hai, sabse tez se sabse dheeme tak.
- Naya kram runners ko **dono siron se baari baari** leta hai: aage, peeche, aage, peeche.
- **Pehla runner pehla hi rehta hai**. Sirf links badalte hain.
- Hume **in place** kaam karna hai, `O(1)` extra memory ke saath: nodes ka koi array nahi, koi doosri list nahi.
- List me **`10^5` runners** ho sakte hain, to jo bhi har runner ke liye ek baar peeche tak chalta hai wo bahut dheema hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void reorderLine(vector<int>& nxt, int head) {
    // relink the chain from head into L1, Ln, L2, Ln-1, ...
    // head stays the first runner, so nothing is returned
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links aur head) aur bahar kya aata hai: kuch nahi lautta, kyunki head nahi badalta; saara kaam `nxt` ke andar hai.

### Input ke baare me sawaal

- Kya list me ek runner ho sakta hai? **Haan.** Tab kuch nahi badalta.
- Kya do ho sakte hain? **Haan.** Tab kram sabse tez, sabse dheema hai, jo pehle jaisa hi hai.
- Kya `n` odd ho sakta hai? **Haan.** Tab beech wale runner ka koi saathi nahi aur wo aakhir me daudta hai.
- Kya list `1, 2, 3, …` hai? **Nahi.** Jo chain kehti hai wahi hai.
- Kitna bada? **`10^4` lists tak, kul `10^5` runners.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` runner numbers** naye kram me.
- Kya koi runner chhoot sakta hai? **Nahi.** Har output line me `n` numbers hain.
- Kya do jawab sahi ho sakte hain? **Nahi.** Kram poori tarah tay hai.

> **Note:** Upar ka har jawab ek test hai: `n = 1`, `n = 2`, odd `n` (ek runner bina saathi ke) aur even `n`. `n` ki ye do kism tay karti hain ki beech kahan hai, aur wahi jagah hai jahan zyaadatar bugs rehte hain.

### Kya store karein

Input ek **array pool** hai: runner `i` node `i` hai, `nxt[i]` uska arrow hai, aur `0` `null` hai. Asli nodes ke saath har runner ek `Node` hai jiska ek `next` pointer hai, aur steps wahi hain.

Hum kuch naam use karenge, sab sirf runner numbers (to `O(1)` memory):

- `slow`, `fast`: do walkers jo beech dhoondhte hain;
- `second`: doosre half ka pehla runner;
- `first`: bunte samay pehle half me hum kahan hain;
- `a_next`, `b_next`: `first` aur `second` ke save kiye agle runners.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
list 1 2, n = 2               ->  1 2
```

**Kyun ye example?** Do runners ke saath naya kram purana hi hai. Acche tareeke ko ise bina special case ke sambhalna chahiye.

```text
list 1 2 3 4 5 6, n = 6       ->  1 6 2 5 3 4
```

**Kyun ye example?** Ye even hai aur padhne me aasaan. Jawab ki odd jagah dekho: `1 2 3`, pehla half kram me. Even jagah: `6 5 4`, doosra half ulta. Poora idea yahi hai.

```text
list 5 2 7 1 6 3 4, n = 7     ->  5 4 2 3 7 6 1
```

**Kyun ye example?** Ye odd aur shuffled hai. Odd jagah `5 2 7 1` rakhti hain, pehle **chaar** runners; even jagah `4 3 6` rakhti hain, aakhri teen ulte. To odd `n` par extra runner pehle half ko milta hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Jawab do lists ko bun kar banta hai: **pehla half kram me**, aur **doosra half ulta**.
- Jab `n` odd hai, pehle half me ek runner zyada hai. Aam taur par pehle half me `⌈n/2⌉` runners hain aur doosre me `⌊n/2⌋`.
- List ko in place ulta karna is chapter ka teen-pointer loop hai. Ek pass me beech dhoondhna pichhle chapter ka slow aur fast hai.
- Do lists bunna do sorted lists merge karne jaisa hai, bas hum compare nahi karte: baari baari dono se ek-ek lete hain.

To plan ke teen steps hain: **beech dhoondho, doosra half ulta karo, buno.** Har ek `O(n)` hai aur `O(1)` memory leta hai.

### Brute force

Sabse seedha in-place idea statement ko shabd shabd follow karta hai: sabse tez runner pehle se pehla hai; sabse dheema doosre number par aana chahiye. To list ke ant tak chalo, aakhri runner nikalo aur use pehle ke theek baad rakho. Phir theek karne wala agla runner uske baad wala hai, aur phir baaki me se sabse dheema uske theek baad aana chahiye.

```cpp
int cur = head;
while (cur != 0 && nxt[cur] != 0 && nxt[nxt[cur]] != 0) {
    int beforeLast = cur;
    while (nxt[nxt[beforeLast]] != 0) beforeLast = nxt[beforeLast];
    int last = nxt[beforeLast];
    nxt[beforeLast] = 0;
    nxt[last] = nxt[cur];
    nxt[cur] = last;
    cur = nxt[last];
}
```

Ye sahi hai aur `O(1)` memory leta hai. Par har round `cur` se list ke ant tak chalta hai. Pehli walk lagbhag `n` steps ki hai, agli lagbhag `n − 2`, aur aise hi: kul milakar lagbhag `n^2 / 4` steps. `n = 10^5` ke liye ye `2.5 · 10^9` steps hain. Ye time me khatam nahi hoga.

Ek aur brute force runners ko ek array me copy karta hai aur do indices se padhta hai, har sire se ek. Ye `O(n)` hai aur hamara **checker** hai, par ye `O(1)` extra memory ka niyam todta hai: ise `n` runners ka array chahiye. (Interview me ye ek theek pehla jawab bhi hai, bas phir batao ki iski keemat kya hai.)

Ye raha complexity check. Kya isse behtar ho sakta hai?

- `O(n)` sabse kam hai jiski ummeed kar sakte hain: pehle ke alawa har runner ko naya arrow chahiye ho sakta hai.
- Brute force dheema isliye hai kyunki wo baar baar "aakhri runner" dhoondhta hai. Agar doosra half **ulta** hota, to aakhri runner uske aage hota, phir doosra aakhri, aur aise hi. "Peeche se agla" lena `O(1)` ka hota. Yahi trick hai.

### Optimal

**Step 1: beech dhoondho.** Hum chahte hain ki `slow` **pehle half ke aakhri runner** par ruke, taaki pehle half me `⌈n/2⌉` runners hon. Dono walkers `head` se shuru karo. Jab tak `fast` do aur steps le sakta hai, `slow` ko ek step aur `fast` ko do steps chalao:

```python
slow = head
fast = head
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

Chhoti lists par gino. `n = 1` par loop nahi chalta: `slow` runner 1 hai. `n = 2` par bhi nahi chalta: `slow` runner 1 hai, aur halves 1 aur 1 ke hain. `n = 3` par ek baar chalta hai: `slow` runner 2 hai, halves 2 aur 1 ke. `n = 4` par ek baar chalta hai: `slow` runner 2 hai, halves 2 aur 2 ke. Aam taur par `j` rounds ke baad `slow` `(j+1)`-va runner hai aur `fast` `(2j+1)`-va, aur loop tab rukta hai jab `(2j+2)`-va ya `(2j+3)`-va runner na ho, yani jab `2j + 2 ≥ n`. To `j = ⌈n/2⌉ − 1`, aur `slow` runner number `⌈n/2⌉` hai: theek pehle half ka aakhri.

**Step 2: kaato aur ulta karo.** Doosra half `nxt[slow]` se shuru hota hai. Hum link kaat-te hain: `nxt[slow] = 0`. Ab do alag lists hain. Phir doosri ko usual loop se ulta karte hain aur **lautaya hua** head rakhte hain.

```text
before:  5 -> 2 -> 7 -> 1 -> 6 -> 3 -> 4 -> 0
                        slow
cut:     5 -> 2 -> 7 -> 1 -> 0       6 -> 3 -> 4 -> 0
reverse: 5 -> 2 -> 7 -> 1 -> 0       4 -> 3 -> 6 -> 0
                                     second
```

**Step 3: buno.** `first = head` lo. Jab tak doosri list khaali nahi, doosri list ke aage wale runner ko `first` aur uske agle runner ke beech rakho:

```python
first = head
while second != 0:
    a_next = nxt[first]
    b_next = nxt[second]
    nxt[first] = second
    nxt[second] = a_next
    first = a_next
    second = b_next
```

`a_next` aur `b_next` dono koi bhi arrow badalne se **pehle** save hote hain, usi wajah se jaise reversal me: agli do lines unke akele arrows mita deti hain.

`while second != 0` kyun, `while first != 0 and second != 0` kyun nahi? Kyunki doosra half kabhi pehle se lamba nahi hota. Har round me pehli list me `first` ke liye ek runner hota hi hai. Jab doosri list khatam hoti hai, pehli list ka baaki (beech wala runner, jab `n` odd ho) pehle se aakhri bune runner ke baad `a_next` ke zariye juda hota hai. To kuch nahi khota aur koi extra jod nahi chahiye.

Ye raha poora function:

```python
def reorder_line(nxt, head):
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0
    second = reverse_chain(nxt, second)
    first = head
    while second != 0:
        a_next = nxt[first]
        b_next = nxt[second]
        nxt[first] = second
        nxt[second] = a_next
        first = a_next
        second = b_next
```

Chalo sample 1 ki pehli list haath se chalate hain. `next[1..7] = 6 7 4 0 2 3 1` aur `head = 5`, to list `5 2 7 1 6 3 4` hai.

Step 1, beech:

```text
round  slow  fast  nxt[fast]  nxt[nxt[fast]]
start  5     5     2          7
1      2     7     1          6
2      7     6     3          4
3      1     4     0          -      stop
```

`slow = 1`, chautha runner, aur `⌈7/2⌉ = 4`. Doosra half `second = nxt[1] = 6` se shuru hota hai, aur hum kaat-te hain: `nxt[1] = 0`.

Step 2, `6 3 4` ka ulta:

```text
cur  after  nxt[cur] = prev  prev
6    3      nxt[6] = 0       6
3    4      nxt[3] = 6       3
4    0      nxt[4] = 3       4
```

Ulta half `4 3 6` hai, aur `second = 4`.

Step 3, bunaai:

```text
first  second  a_next  b_next  links set
5      4       2       3       nxt[5] = 4, nxt[4] = 2
2      3       7       6       nxt[2] = 3, nxt[3] = 7
7      6       1       0       nxt[7] = 6, nxt[6] = 1
1      0       -       -       stop
```

`5` se walk `5 → 4 → 2 → 3 → 7 → 6 → 1 → 0` hai. Runner 1 kaat ki wajah se abhi bhi `0` ki taraf point karta hai. Hum `5 4 2 3 7 6 1` print karte hain. Match karta hai.

Doosri list, `3 1 4 2` (`next[1..4] = 4 0 1 2`): beech wala loop ek baar chal kar `slow = 1` par rukta hai, jo doosra runner hai. Kaat `3 1` aur `4 2` deti hai; ulta `2 4` deta hai. Bunaai `nxt[3] = 2`, `nxt[2] = 1`, phir `nxt[1] = 4`, `nxt[4] = 0` set karti hai. Hum `3 2 1 4` print karte hain.

Aur `n = 2`, list `1 2`: beech wala loop nahi chalta, `slow = 1`, `second = 2`, kaat `nxt[1] = 0` set karti hai, ek runner ka ulta kuch nahi badalta, aur bunaai `nxt[1] = 2`, `nxt[2] = 0` set karti hai. List phir se `1 2` hai, bina special case ke. `n = 1` par `second = nxt[1] = 0`, to ulta aur bunaai kuch nahi karte.

Chalo even example bhi shuru se chalate hain, `1 2 3 4 5 6` (`next[1..6] = 2 3 4 5 6 0`, `head = 1`), kyunki even `n` beech ko alag jagah rakhta hai.

```text
middle:  round  slow  fast        reverse of 4 5 6:   weave:
         start  1     1             nxt[4] = 0          nxt[1] = 6, nxt[6] = 2
         1      2     3             nxt[5] = 4          nxt[2] = 5, nxt[5] = 3
         2      3     5   stop      nxt[6] = 5          nxt[3] = 4, nxt[4] = 0
```

Loop `slow = 3` par rukta hai kyunki `nxt[5] = 6` hai par `nxt[6] = 0`. Halves `1 2 3` aur `4 5 6` hain, barabar size ke. Ulta half `6 5 4` hai, aur bunaai ke teen rounds `1 6 2 5 3 4` dete hain. Aakhri round me `a_next` `0` hai, to runner 4 ko `nxt[4] = 0` milta hai aur wo list khatam karta hai. Pehle half me koi runner baaki nahi, aur zaroorat bhi nahi.

Extra runner pehle half ko kyun, doosre ko kyun nahi? Dekho jawab ko kya chahiye. `n = 5` ke liye jawab `L1 L5 L2 L4 L3` hai: pehla half `L1 L2 L3` odd jagah par baithta hai, unme se teen, aur ulta doosra half `L5 L4` even jagah par, unme se do. Odd jagah hamesha even jagah se zyada ya barabar hoti hain, kyunki kram odd jagah se shuru hota hai. Agar pehla half `L1 L2` hota aur doosra `L3 L4 L5`, to ulta half `L5 L4 L3` hota, aur `L1 L5 L2 L4` ke baad pehla half khaali hai jabki `L3` abhi bhi intezaar me hai. Uske liye extra jod chahiye hota. Extra runner pehle half me ho to wo jod kabhi nahi chahiye: extra runner pehle se juda hai, pehle half ke ant me.

Split ko dekhne ka ek aur tareeka hai. Beech wala loop even `n` par `slow` ko **pehle** beech par rokta hai (6 me se runner 3) aur odd `n` par **asli** beech par (7 me se runner 4). Dono runner number `⌈n/2⌉` hain. Wahi shuruaat ke saath `while fast != 0 and nxt[fast] != 0` wala loop even `n` par ek runner baad rukta hai, doosre beech par. Reorder ke liye wo der wala stop bhi chalta hai agar tum `slow` ke **baad** kaato (tab pehle half me zaroorat se ek runner zyada hai, aur wo runner pehle half ke ant me baithta hai, jo phir bhi sahi hai); wo sirf tab fail hota hai jab tum `slow` se **pehle** kaato. To asli niyam "kaun sa loop" nahi, balki "pehla half doosre se chhota nahi hona chahiye" hai.

> **Note:** Kaat `nxt[slow] = 0` sajaavat nahi hai. Uske bina pehle half ka aakhri runner abhi bhi doosre half me point karta hai, aur ulta karne ke baad wo runner (ab ulte half ka aakhri) `0` ki taraf point karta hai, jabki pehla half uski taraf. Phir bunaai runners ko ek loop me jod deti hai, aur print wali walk kabhi khatam nahi hoti.

Nateeja hamesha sahi kyun hai? Pehla half `A1, A2, …, Am` ho jahan `m = ⌈n/2⌉`, aur ulta doosra half `B1, B2, …, Bk` jahan `k = ⌊n/2⌋`, to `B1 = Ln`, `B2 = Ln−1`, aur aise hi. Bunaai ke round `r` se pehle ye vaakya sach hai: **`head` se list `A1, B1, A2, B2, …, Ar−1, Br−1, Ar, Ar+1, …, Am` hai, phir `0`; `first = Ar` aur `second = Br`, aur B list ka baaki `Br, …, Bk` bina chhua hai.** Round `r` `Br` ko `Ar` aur `Ar+1` ke beech rakhta hai aur dono ko aage badhata hai, to vaakya `r + 1` ke liye sach rehta hai. `k` rounds ke baad list `A1, B1, …, Ak, Bk` hai, aur uske baad `Am` jab `m = k + 1`. Ye theek `L1, Ln, L2, Ln−1, …` hai, odd `n` par beech wala runner aakhir me.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: ulta head phenk dena.** `second = reverse_chain(nxt, second)` ki jagah `reverse_chain(nxt, second)` likhna bahut aam hai. Ulta kaam karta hai, par `second` abhi bhi doosre half ke purane pehle runner ka naam hai, jo ab uska **aakhri** runner hai aur `0` ki taraf point karta hai. Bunaai wo ek runner `head` ke baad rakhti hai aur ruk jaati hai. Pehli list par ye `5 6 2 7 1` print karta hai: runners `3` aur `4` kho jaate hain. **Seekh: jo function list ka head badalta hai use naya head lautana chahiye, aur bulane wale ko wo lena chahiye.**

**Galat raasta 2: beech se pehle kaatna.** Pichhle chapter me middle node delete karne ke liye beech se **pehle** wala runner chahiye tha, to kai learners wo aadat yahan le aate hain: wo `slow` ko beech par rokte hain aur theek usse pehle kaat-te hain. Odd `n` par pehla half doosre se ek runner **chhota** ho jaata hai. Bunaai pehle half se khatam ho jaati hai jabki doosre me ek runner baaki hai, aur wo runner kho jaata hai. `1 2 3` par jawab `1 3 2` `1 3` ban jaata hai. **Seekh: kagaz par tay karo ki extra runner kis half ko milega, phir apna loop `n = 3` aur `n = 4` par gino.**

**Galat raasta 3: kaat bhoolna.** Jaise upar wala note kehta hai, pehla half doosre half me point karta rehta hai aur bunaai ek loop bana deti hai. Print wali walk kabhi nahi rukti, jo galat jawab nahi, time limit jaisa dikhta hai. **Seekh: jab list ko do me baanto, pehle hisse ko turant `0` se khatam karo.**

**Galat raasta 4: har baar peeche tak chalna.** Ye upar wala brute force hai. Ye sahi hai, to chhote tests pass hote hain, aur phir `10^5` runners ki list arbon steps leti hai. **Seekh: agar tum baar baar "aakhri wala" la rahe ho, to list ko ek baar ulta karo taaki aakhri wala pehle aaye.**

**Galat raasta 5: galat taraf se bunna.** Kuch solutions bunaai ulte half se shuru karte hain, to sabse dheema runner pehle jaata hai: `1 6 2 5 3 4` ki jagah `6 1 5 2 4 3`. Kuch `a_next` save karne se pehle `nxt[first] = second` likhte hain, to line `a_next = nxt[first]` phir khud `second` padhti hai, aur agli line `second` ko khud ki taraf point karati hai: ek runner ka loop, aur print wali walk jo kabhi khatam nahi hoti. Dono tarah ki galti `1 2 3 4` par aasaani se dikhti hai: sahi jawab `1 4 2 3` hai, aur koi aur kram matlab bunaai galat hai. **Seekh: bunaai ki do lines kagaz par ek chhoti table me likho (kaun kiski taraf point karta hai, pehle aur baad me) aur table ko code me utaaro.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `slow` aur `fast` dono `head` se shuru hote hain, aur loop `nxt[fast]` aur `nxt[nxt[fast]]` check karta hai? Haan.
- Kya doosra half `nxt[slow]` hai, aur hum `nxt[slow] = 0` se kaat-te hain? Haan.
- Kya hum ulte ka return value rakhte hain? Haan.
- Bunaai me, kya koi arrow badalne se pehle dono nexts save hote hain? Haan.
- Kya bunaai `second` `0` hone par rukti hai? Haan.
- Kya hum `head` ko chhodte hain, kyunki wo pehla hi rehta hai? Haan.

Ulta karna har language me wahi chhota helper hai: teen pointers, `prev` lautao. Main function use ek baar bulata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har kaat ke liye ek frame aur har bune runner ke liye ek.

[[visual:relay-dry-run]]

### Time complexity kya hai?

Beech wala loop lagbhag `n / 2` rounds chalta hai. Ulta doosre half ke har runner ko ek baar chhoota hai: lagbhag `n / 2` steps. Bunaai `⌊n/2⌋` rounds chalti hai. Print `n` runners par ek baar chalta hai. To Time complexity har list ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`. Brute force har list ke liye `O(n^2)` tha.

### Space complexity kya hai?

Chhe runner numbers (`slow`, `fast`, `second`, `first`, `a_next`, `b_next`) aur teen ulte ke andar: `O(1)` extra space. Array checker ko `O(n)` chahiye.

### Dilchasp observations

- Teen steps teen purane ideas hain: slow aur fast beech dhoondhte hain, teen pointers ulta karte hain, aur bunaai bina compare ka merge hai.
- Head kabhi nahi badalta, to function kuch nahi lautata. C++, Java aur Python me bulane wale ka `head` abhi bhi sahi hai.
- `n ≤ 2` par teeno steps chalte hain aur kuch nahi badalte. Chhoti lists ke liye koi `if` nahi chahiye.
- Bunaai kabhi runners compare nahi karti. Ye kinhi bhi do lists par waise hi chalegi jahan doosri pehli se lambi na ho.
- Nateeje par steps phir se chalana purani list wapas **nahi** deta. Reorder khud ka ulta nahi hai: `1 2 3 4` `1 4 2 3` banta hai, aur phir `1 3 4 2`.
- Asli nodes ke saath bunaai `aNext = first->next; bNext = second->next; first->next = second; second->next = aNext; first = aNext; second = bNext;` padhti hai.

### Aam galtiyan

- Ulte ka return value chhodna.
- Beech wale runner se pehle kaatna, jisse odd `n` par pehla half chhota ho.
- Kaat bhoolna aur loop banana.
- Galat split ke saath `while (first != 0 && second != 0)` use karna, aur doosre half ka aakhri runner khona.
- `nxt[first]` ko save kiye bina badalna, jisse pehle half ka baaki kho jaata hai.
- Har runner ke liye ek baar list ke peeche tak chalna.

### Brute force se milaan

Array checker (index `i` aur index `j` se lo, dono ko ek doosre ki taraf badhao) stress test ka natural saathi hai. Shuffled lists lo, ek input me kai chhoti lists, aur odd aur even dono `n`, kyunki chhote-pehle-half wala bug sirf odd `n ≥ 3` par dikhta hai aur chhode gaye return wala bug har `n ≥ 3` par. `O(n^2)` walk ka time khatam karne ke liye `10^5` runners ki ek list jodo.

Ek chhota stress loop kaafi hai: ek generator likho jo 1 se 10 tak random `n` aur random kram print kare, apna solution aur array checker us par chalao, aur dono outputs milao. Hazaar rounds ek second lete hain aur dheeme wale ke alawa upar ka har galat raasta pakad lenge. Outputs alag hon to fail hua input print karo, aur use haath se chhota karo: is samasya ka lagbhag har bug teen ya chaar runners ki list par hi dikh jaata hai. Chhota karte samay `n` ki parity rakho: jo bug sirf odd `n` par dikhta hai wo ek runner zyada kaatne par gayab ho jaata hai.

### Hamare tests kaun se edge cases check karte hain

Ek runner; do runners; teen runners do kramon me; chaar aur paanch runners kram me aur ulte; aath aur nau shuffled runners; ek input me `1, 2, 3, 4` runners ki lists; kram me saat ke saath ulte chhe; do ya teen runners ki `10^4` lists; aur lagbhag `10^5` runners ki akeli lists, odd aur even, shuffled aur kram me.

### Interview follow-ups

- "Reorder ko undo karo." Odd jagah ke runners ek list aur even jagah ke doosri list ki tarah lo (ek pass, odd aur even me baantne jaisa), even list ulti karo, aur use odd list ke baad jodo.
- "Ulte ki jagah recursion se karo." Recursive helper list ke peeche tak pahunch kar wapas aate hue runners ke jode bana sakta hai, par uski depth `n` hai, jo kuch languages me `10^5` runners ke liye bahut gehri hai.
- "Sabse tez, sabse dheema, doosra sabse dheema, doosra sabse tez…" Bunaai badlo taaki wo har doosre runner ke baad ulte half se do le; kaat aur ulta wahi rehte hain.
- "`O(n)` memory ke saath par bina naye nodes ke karo." Nodes ko ek array me rakho, phir `arr[i]` ko `arr[n − 1 − i]` se aur use `arr[i + 1]` se jodo, dono siron se.

**Seekh: jab list ko ek saath dono siron se padhna ho, to use beech se kaato aur peeche wala half ulta karo, aur peeche wala hissa kram se, ek link ek baar me, tumhare paas aata hai.**
