## Samasya

**Batting order ek chain hai: `h` opening batter hai aur `next[i]` batter `i` ke baad wala batter (`0` = koi nahi). Relink karke pehle `k` batters ulte karo, baaki ko apni jagah rakho, aur naya order print karo.**

```text
Input                 Output
2                     5 1 6 3 4 2
6 4 3                 1 3 2
5 0 6 2 4 1
3 3 2
0 3 1
```

Pehla order `3 6 1 5 4 2` hai. Iske pehle 4 batters, `3 6 1 5`, ulte hokar `5 1 6 3` aate hain, aur `4 2` apni jagah rakhte hain. Doosra order `2 3 1` hai `k = 3` ke saath, to poora order `1 3 2` ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho: "Pehle `k` ke baad wale batters ka kya hota hai?" Wo rehte hain, usi kram me, aur unhe abhi bhi pahunchne layak rehna chahiye. Yahi ek vaakya wo step hai jo zyaadatar pehli koshishein bhool jaati hain.

Chalo statement ko uske **key hisson** me todte hain:

- Order **links ki ek chain** hai: pehle `h`, phir `next` ke baad `next`.
- Sirf **pehle `k`** batters ka kram badalta hai. Baaki unke peeche apni jagah rakhte hain.
- Hume **relink** karna hai, nayi list me copy nahi.
- **Opening batter badalta hai** (jab tak `k = 1` na ho): purana `k`-va batter opener ban jaata hai.
- Purana opener **`k`-va** ban jaata hai, aur use us pehle batter ki taraf point karna hai jo ulta nahi hua. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int reverseFirstK(vector<int>& nxt, int head, int k) {
    // turn the arrows of the first k batters around
    // join the old opener to the rest of the order
    // return the new opener
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, opener, `k`) aur bahar kya aata hai (naya opener). Pehle `k` batters ke links `nxt` ke andar badalte hain.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab kuch nahi badalta.
- Kya `k` `n` ho sakta hai? **Haan.** Tab poora order ulta hota hai aur koi "baaki" nahi.
- Kya order `1, 2, 3, …` hai? **Nahi.** Jo chain kehti hai wahi hai.
- Kya order me ek batter ho sakta hai? **Haan.** Tab `k = 1` aur kuch nahi badalta.
- Kitna bada? **`10^4` orders tak, kul `10^5` batters.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` jersey numbers**, naye kram me.
- Kya koi kabhi chhoot-ta hai? **Nahi.** Output me hamesha `n` numbers hote hain.
- Kya do outputs sahi ho sakte hain? **Nahi.** Naya order poori tarah tay hai.

> **Note:** Ye sawaal chhote lagte hain, par har edge jawab ek test hai: `k = 1` (kuch nahi badalta), `k = n` (jodne ko koi baaki nahi), aur `k = n − 1` (theek ek batter ka baaki). Accha hal teeno ko bina kisi `if` ke sambhalta hai.

### Kya store karein

Input ek **array pool** hai: batter `i` node `i` hai, `nxt[i]` uska arrow hai, aur `0` `null` hai. Asli nodes ke saath har batter ek `Node` hai jiska ek `next` pointer hai, aur steps wahi hain.

Hume teen chalte pointers chahiye honge. Lesson me har arrow badlaav ek line tha; yahan ek saath teen arrows maayne rakhte hain, to hum unhe saaf naam dete hain:

- `cur`: wo batter jiska arrow hum abhi ghuma rahe hain;
- `prev`: **purane** order me `cur` se pehle wala batter, jiski taraf ab `cur` ko point karna hai;
- `after`: purane order me `cur` ke baad wala batter, arrow ghumne se pehle save kiya hua.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
order 2 4 1 3, k = 1        ->  2 4 1 3
```

**Kyun ye example?** Ye sabse chhota badlaav hai: ek batter ulta karna kuch nahi karta. Sahi tareeke ko iske liye koi special case nahi chahiye.

```text
order 2 3 1, k = 3          ->  1 3 2
```

**Kyun ye example?** Poora order ulta hota hai. Ulta karne ke baad koi baaki nahi, to purane opener ko `0` ki taraf point karna hai.

```text
order 3 6 1 5 4 2, k = 4    ->  5 1 6 3 4 2
```

**Kyun ye example?** Ye sample 1 ka pehla order hai. Isme 4 ka ulta hissa aur 2 ka baaki hai. Purane opener 3 ko aakhir me batter 4 ki taraf point karna hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Pehle `k` ke andar har arrow ko **doosri taraf** point karna hai: agar `6` `3` ke baad aata tha, to ab `3` `6` ke baad aata hai, to `6` ko `3` ki taraf point karna hai.
- Purane order ke pehle batter ke pehle koi nahi, to ghumne ke baad wo thodi der "kuch nahi" ki taraf point karta hai. Phir use baaki se jodna hai.
- Ek arrow ghumana `O(1)` hai. Ghumane ko `k` arrows aur ek jod hai, to kaam `O(k)` hai plus print ke liye walk.

### Brute force

Sabse seedha idea: order ko ek list me copy karo aur kaam list ko karne do.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
order = order[:k][::-1] + order[k:]
```

Ye sahi aur `O(n)` hai. Ye hamara **checker** hai. Par ye koi link nahi badalta: memory me chain pehle jaisi hai, aur sirf print hua kram sahi hai. Jab samasya kehti hai "list ulti karo", to khud list badalni chahiye, kyunki doosra code usme pointers pakde hue hai.

Ek aur lubhaane wala shortcut hai arrows ko chhod kar batters ke andar ki cheez **badal** dena: pehle aur `k`-ve node ka data adla-badli karo, phir doosre aur `k`-ve se pehle wale ka, aur aise hi aage. Asli list me har node data rakhta hai, to data adla-badli bahar se ulta karne jaisa dikhta hai. Par yahan nodes **hi** batters hain, aur aam taur par doosra code khaas nodes ke pointers pakad kar rakh sakta hai aur ummeed karta hai ki unka data wahi rahe. Andar ki cheez badalna un pointers ka dikhna badal deta hai. Relink karna har node ki pehchaan rakhta hai aur sirf kram badalta hai.

Ek dheema tareeka bhi hai jo relink karta hai: `i` 2 se `k` tak, `i`-ve batter tak chalo, use alag karo aur front par rakho. Har walk `k` steps tak hai, to ye `O(k^2)` hai: `k = 10^5` par `5 · 10^9` steps. Hume ek pass chahiye.

Ab complexity ki jaanch. Kya hum isse behtar kar sakte hain?

- `O(k)` relinks: pehle `k` arrows me se har ek ek baar badalta hai. Isse kam arrows nahi badal sakte, kyunki har ek ko doosri taraf point karna hai.
- Ek pass me karne ke liye har step par hume `cur` se pehle wala batter (jiski taraf point karna hai) aur `cur` ke baad wala batter (jis par aage jaana hai) chahiye. Wahi `prev` aur `after` hain.

### Optimal

Chalo ek arrow haath se ghumate hain. Order `3 6 1 5 4 2` hai, aur hum 3 ka arrow ghuma chuke hain. Ab `prev = 3`, `cur = 6`.

```text
before:  0 <- [3]    [6] -> [1] -> [5] -> [4] -> [2] -> 0
               prev   cur
after:   0 <- [3] <- [6]    [1] -> [5] -> [4] -> [2] -> 0
                      prev   cur
```

Chaar lines ye karti hain, isi kram me:

1. `after = nxt[cur]`: batter 1 yaad rakho, kyunki agli line uski taraf ka akela arrow mita deti hai.
2. `nxt[cur] = prev`: batter 6 ab wapas batter 3 ki taraf point karta hai.
3. `prev = cur`: batter 6 naya "pehle wala batter" hai.
4. `cur = after`: batter 1 par aage badho.

Kram zaroori hai. Agar line 2 line 1 se pehle chalti, to `nxt[6]` pehle hi 3 hota, aur batter 1 (aur uske peeche sab kuch) tak koi nahi pahunch pata. Ye phir se "overwrite se pehle padho" ka niyam hai: line 1 wo arrow padhti hai jise line 2 overwrite karti hai.

`k` rounds ke baad:

- `prev` purana `k`-va batter hai. Uska arrow ab ulte hisse me wapas point karta hai, to wo **naya opener** hai.
- `cur` pehla batter hai jo ulta nahi hua, ya `k = n` par `0`.
- `head` (purana opener) `0` ki taraf point karta hai, kyunki round 1 me `prev` abhi `0` tha.

To ek aur line dono hisson ko jodti hai: `nxt[head] = cur`. Phir hum `prev` lautate hain.

```python
def reverse_first_k(nxt, head, k):
    prev = 0
    cur = head
    for _ in range(k):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[head] = cur
    return prev
```

Chalo sample 1 ka pehla order haath se chalate hain. `next[1..6] = 5 0 6 2 4 1`, `head = 3`, `k = 4`, to order `3 6 1 5 4 2` hai.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      3    6                 nxt[3] = 0       3     6
2      6    1                 nxt[6] = 3       6     1
3      1    5                 nxt[1] = 6       1     5
4      5    4                 nxt[5] = 1       5     4
join   -    -                 nxt[3] = 4       5     4
```

Naya opener `prev = 5` hai. Walk: `5 → nxt[5] = 1 → nxt[1] = 6 → nxt[6] = 3 → nxt[3] = 4 → nxt[4] = 2 → nxt[2] = 0`. Ye `5 1 6 3 4 2` print karta hai. Match karta hai.

Ab doosra order, `2 3 1` `k = 3` ke saath. `next[1..3] = 0 3 1`.

```text
round  cur  after  turn            prev  cur
1      2    3      nxt[2] = 0      2     3
2      3    1      nxt[3] = 2      3     1
3      1    0      nxt[1] = 3      1     0
join   -    -      nxt[2] = 0      1     0
```

Yahan loop ke baad `cur` `0` hai, to jod `nxt[2] = 0` likhta hai, jo wo pehle se tha. `k = n` ke liye koi special case nahi chahiye tha. 1 se walk `1 3 2` print karta hai.

Aur `2 4 1 3` par `k = 1`: ek round `after = 4`, `nxt[2] = 0`, `prev = 2`, `cur = 4` set karta hai; jod `nxt[2] = 4` wapas set karta hai. Hum 2 lautate hain, aur kuch nahi badla. Phir se, koi special case nahi.

Aakhir me, sample 2 ka doosra order: `5 4 3 2 1` `k = 2` ke saath, jahan `next[1..5] = 0 1 2 3 4`.

```text
round  cur  after  turn            prev  cur
1      5    4      nxt[5] = 0      5     4
2      4    3      nxt[4] = 5      4     3
join   -    -      nxt[5] = 3      4     3
```

Naya opener 4 hai, phir 5, aur jod 5 ko 3 par aage bhejta hai, to walk `4 5 3 2 1` print karta hai. Sirf do arrows ghume, aur ek arrow juda; batters 3, 2 aur 1 ne apne purane links rakhe.

> **Note:** Jod `nxt[head] = cur` isliye chalta hai kyunki `head` me abhi bhi purana opener hai. Loop ke dauraan humne `head` kabhi nahi hilaya; sirf `prev` aur `cur` hile. Purane head ko apne variable me rakhna hi jod ko ek line banata hai.

Ye hamesha sahi kyun hai? Round `r` se pehle (1 se gin kar) ye vaakya sach hai: **purane order ke pehle `r − 1` batters `prev` se wapas purane opener tak ek chain banate hain, jo `0` ki taraf point karta hai; `cur` `r`-va batter hai, aur `cur` se purana order bina chhue aage chalta hai.** Round `r` `cur` ka purana arrow save karta hai, `cur` ko `prev` ki taraf point karata hai, aur dono ko aage badhata hai, to vaakya `r + 1` ke liye bhi sach hai. `k` rounds ke baad ulta hissa `prev` se `head` tak chalta hai, aur `cur` bina chhue baaki ko shuru karta hai; jod unhe jodta hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: save karne se pehle ghumana.** `nxt[cur] = prev; cur = nxt[cur];` `cur` ko **peeche**, `prev` par le jaata hai. Pehle round me `prev` `0` hai, to loop "kuch nahi" me chala jaata hai aur order ka baaki hissa kho jaata hai. **Seekh: jab tum kisi cheez ki taraf ka akela arrow overwrite karo, to pehle use save karo.**

**Galat raasta 2: jod bhoolna.** `nxt[head] = cur` ke bina purana opener round 1 me mila `0` rakhta hai. Pehle order par output `5 1 6 3` hai, aur batters 4 aur 2 gayab ho jaate hain. Ye `k = n` par pass hota hai, isiliye baaki wale tests chahiye. **Seekh: jab ek hisse par kaam karne ke liye chain ko do me kaato, to shuru karne se pehle soch lo ki wapas kaise jodoge.**

**Galat raasta 3: ek round zyada.** Loop `for (step = 1; step <= k + 1; …)`, ya "khatam karne ke liye ek round aur", `k + 1` batters ulte karta hai. Pehle order par ye `4 5 1 6 3 2` deta hai. **Seekh: rounds ek chhote case par gino: `k = 1` ko theek ek round chalna chahiye.**

**Galat raasta 4: purana head lautana.** `return head` wo batter deta hai jo ab `k`-va hai. Pehle order par walk `3 4 2` print karta hai: pehle `k − 1` batters tak koi nahi pahunchta. **Seekh: ulta karne ke baad head wo aakhri node hai jise tumne chhua, `prev`.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `prev` `0` se aur `cur` `head` se shuru hota hai? Haan.
- Kya har round arrow ghumane se pehle `after` save karta hai? Haan.
- Kya loop theek `k` baar chalta hai? Haan.
- Kya jod `nxt[head] = cur` hai, `head` bina badle? Haan.
- Kya hum `prev` lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har frame ek ghumaya hua arrow hai, aur phir wo jod jo ulte hisse ko baaki se baandhta hai.

[[visual:batters-dry-run]]

### Time complexity kya hai?

Loop chaar `O(1)` lines ke `k` rounds chalata hai, aur jod ek aur line hai: order badalne ke liye `O(k)`. Print saare `n` batters par chalta hai. Input padhna `O(n)` hai. To time complexity har order ke liye `O(n)` hai, poore input ke liye `O(sum of n)`, zyada se zyada `10^5`.

### Space complexity kya hai?

Teen variables (`prev`, `cur`, `after`) aur purana `head`: `O(1)` extra space. Brute force ko `n` batters ki list chahiye thi.

### Dilchasp observations

- `k = n` par ye classic "linked list ulti karo" hai, aur jod `0` likhta hai, jo nuksaan nahi karta.
- Order ka baaki hissa kabhi nahi chhua jaata. Batter 4 abhi bhi 2 ki taraf point karta hai, bilkul pehle jaisa.
- Teeno pointers ek chhoti khidki ki tarah saath chalte hain: `prev` hamesha `cur` se ek batter peeche hai, aur `after` thodi der ke liye ek aage.
- Groups of `k` me ulta karna (pehle `k` ulte, phir agle `k`, aur aage) yahi loop `cur` se dobara chalana hai, har group ke liye ek jod ke saath. Tum ise reversal chapter me miloge.
- Asli pointers ke saath chaar lines padhti hain `after = cur->next; cur->next = prev; prev = cur; cur = after;` aur jod hai `head->next = cur;`.
- Loop kabhi `k` ko `n` se compare nahi karta. Use order ki lambai jaanne ki zaroorat nahi; use sirf `k ≤ n` chahiye, jiska vaada input karta hai. Agar `k` `n` se bada ho sakta, to `cur` loop ke andar `0` tak pahunchta aur `nxt[0]` padha jaata: asli pointers ke saath crash. Tab tum loop ki shart me `cur != 0` jodte.

### Aam galtiyan

- `next` save kiye bina arrow ghumana.
- Jod bhoolna, jisse baaki gayab ho jaata hai.
- `k + 1` ya `k − 1` rounds chalana.
- `prev` ki jagah `head` lautana.
- Loop ke andar `head` hilana, jisse jod ke liye purana opener nahi bachta.
- Nayi list banana aur use ulta karna kehna.
- Kuch na lautana aur ummeed karna ki caller ka `head` badal gaya: Java, Python aur C++ me saade `int` ya `Node*` parameter ke saath function ke paas sirf `head` ki copy hai, to naya opener return value ki tarah wapas aana chahiye.

### Brute force ke saath testing

List-slicing wala brute force stress test ka swabhavik saathi hai. Shuffled orders use karo (taaki jersey numbers jagah ka ishaara na dein), ek input me kai chhote orders, aur `k = 1`, `k = n`, aur beech ke `k` ka mel. Chhoota jod sirf `k < n` par dikhta hai, extra round sirf `k < n` par, aur galat return sirf `k > 1` par, to har tarah ka `k` aana chahiye.

### Hamare tests kaunse edge cases jaanchte hain

Ek batter, do batters `k = 2` aur `k = 1` ke saath, `k = n`, `k = n − 1`, shuffled order me `k = 2`, ulte order par `k = 3`, wahi order `k = 1, 2, 3` ke saath, ulta prefix aur uske baad ek batter ka order, sabse bade number wale ek batter ka baaki, ek input me `10^4` chhote orders, aur `10^5` batters ke akele orders `k = n`, `k = 1` aur chhote `k` ke saath.

### Interview follow-ups

- "Jagah `l` se jagah `r` tak batters ulte karo." `l` se pehle wale batter tak chalo, wahi loop `r − l + 1` rounds chalao, aur ek ki jagah do jod banao.
- "Groups of `k` me ulta karo." `cur` se loop dohraao, har group ke purane pehle batter ko agle group ke naye pehle batter se jodte hue. Us jod ke liye pichle group ka purana pehla batter ek variable me rakho.
- "Recursion se karo." `reverse(cur, k)` pehle baaki ko ulta karta hai aur wapas aate hue ek arrow ghumata hai. Saaf hai, par depth `k` hai, kuch languages me `10^5` ke liye bahut gehri.

**Reflection: chain ulti karna ek-ek karke arrows ghumana hai, aur har ghumaav aage ka ek raasta mita deta hai, to pehle `after` save karo, jod ke liye purana head rakho, aur `prev` lautao.**
