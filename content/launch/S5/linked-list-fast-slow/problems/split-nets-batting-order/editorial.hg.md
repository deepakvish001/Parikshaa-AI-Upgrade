## Samasya

**`n` players ka batting order ek chain hai: `h` opening karta hai aur `next[i]` `i` ke baad wala player (`0` = koi nahi). Ise do hisson me kaato, pehle hisse me `(n + 1) / 2` players, ek walk me `O(1)` extra memory ke saath, aur dono hisse print karo.**

```text
Input                       Output
2                           55 22 77 11
7 5                         66 33 44
11 22 33 44 55 66 77        24 8
6 7 4 0 2 3 1               32 16
4 3
8 16 24 32
4 0 1 2
```

Pehli team `5 2 7 1 6 3 4` ke kram me bat karti hai, numbers `55 22 77 11 66 33 44` ke saath. Saat players 4 aur 3 me bantte hain, to net 1 ko `55 22 77 11` milte hain. Doosri team `3 1 4 2` ke kram me bat karti hai, numbers `24 8 32 16` ke saath, aur 2 aur 2 me bantti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** "List ko aadhe me baanto" apne aap me problem kam aur ek building block zyada hai. Linked list par merge sort isi se shuru hota hai, palindrome check isi se shuru hota hai, aur "list ko dono siron se reorder karo" bhi. Sabko wahi do jawab chahiye: pehla hissa kahan khatam hota hai, aur kya doosra hissa saaf kata hai?

Chalo statement ko uske **key hisson** me todte hain:

- Har batting order **links ki ek chain** hai: `h` opening karta hai, `next[i]` `i` ke baad wala player.
- Pehla hissa pehle `(n + 1) / 2` players hain. Odd `n` ke liye isme extra player hai.
- Pehle hisse ka aakhri player jagah `(n + 1) / 2` par hai: **pehla** beech.
- Hum **kaatte** hain: us player ka `next` `0` banta hai, aur doosra hissa uske purane `next` se shuru hota hai.
- Ek walk, pehle ginti nahi, `O(1)` extra memory.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int splitHalves(vector<int>& nxt, int head) {
    // find the last player of the first half
    // remember who comes after him, then cut
    // return the first player of the second half (or 0)
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links aur opener) aur bahar kya aata hai (doosre hisse ka head). Pehla hissa ab bhi `head` se shuru hota hai.

### Input ke baare me sawaal

- Kya team me ek player ho sakta hai? **Haan.** Wo net 1 par jaata hai, aur net 2 `empty` hai.
- Kya team me do players ho sakte hain? **Haan.** Wo 1 aur 1 me bantte hain.
- Kya order `1, 2, 3, …` ki tarah store hai? **Hamesha nahi.** Kram chain tay karti hai.
- Kya registration numbers dohra sakte hain? **Haan.** Hum players hilate hain, numbers nahi.
- Kitna bada? **`10^4` teams tak, kul milakar zyada se zyada `5 · 10^4` players.**

### Output ke baare me sawaal

- Kya print karna hai? **Har team ke liye do lines**: pehla hissa, phir doosra hissa ya `empty`.
- Kya do jawab sahi ho sakte hain? **Nahi.** Size `(n + 1) / 2` aur `n / 2` tay hain.

### Kya store karein

Input ek **array pool** deta hai: player `i` node `i` hai, `reg[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Yahan dummy nahi chahiye, kyunki pehla hissa hamesha `h` ko apna pehla player rakhta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har order ko number se likhte hain aur jahan cut jaata hai wahan ek bar lagate hain.

```text
55 22 77 11 | 66 33 44        n = 7: 4 and 3
```

**Kyun ye example?** Ye odd case hai. Pehla hissa jagah 4 par khatam hota hai, jo akela beech hai. Jo bhi tareeka "beech" dhoondhta hai wo yahan sahi player paata hai.

```text
24 8 | 32 16                  n = 4: 2 and 2
```

**Kyun ye example?** Ye even case hai, jahan do beech hain, jagah 2 aur 3. Pehla hissa jagah 2 par khatam hota hai, **pehla** beech. Doosre beech ke liye bana tareeka (jaise is chapter ki hamari sabse pehli problem) jagah 3 ke baad kaatta hai aur 3 aur 1 deta hai.

```text
9 | (empty)                   n = 1: 1 and 0
```

**Kyun ye example?** Doosra hissa khaali hai. Cut akele player ka `next` `0` set karta hai, jo wo pehle se tha, aur function `0` lautata hai. Hume phir bhi doosri line par `empty` print karna hai.

Haath se chalane ke liye hum pehla sample lenge. Isme ek odd aur ek even team hai, aur player numbers mile-jule hain.

Kuch observations:

- Jahan pehla hissa khatam hota hai wo jagah `(n + 1) / 2` hai, jo theek wahi pehla beech hai jo lesson me mila.
- Kaatne ke liye hume pehle hisse ke aakhri player **par khada** hona hai, kyunki jo link hum badalte hain wo uska hai.
- To jo marker chahiye wo pehla beech hai, doosra nahi, aur hume uske pehle wala node nahi chahiye.

### Brute force

Sabse seedha idea order ko ek list me copy karke kaatta hai.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
m = (n + 1) // 2
print(" ".join(map(str, order[:m])))
print(" ".join(map(str, order[m:])) if order[m:] else "empty")
```

`n = 7` ke liye `m = 4`; `n = 4` ke liye `m = 2`; `n = 1` ke liye `m = 1` aur doosra slice khaali hai. Ye sahi hai aur chhote tests ka **checker** hai. Par ye list ko baantta nahi; use copy karta hai. Jab hisse asli lists ki tarah chahiye (jaise merge sort me), copy har level par `O(n)` memory leti hai.

Do-pass version `n` ginta hai, head se pehle hisse ke aakhri player tak `(n + 1) / 2 - 1` kadam chalta hai, aur wahan kaatta hai. Ye `O(1)` extra aur sahi hai, par list do baar padhta hai aur theek wahi rounding maangta hai jo hamara teesra galat solution galat karta hai.

### Optimal

**Pehle-beech** wala loop use karo. `slow` aur `fast` opener par shuru hote hain, aur har round `slow` ek player chalta hai aur `fast` do, jab tak `fast` ke baad ke do players dono hain:

```python
slow = head
fast = head
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

Yahan `fast` kabhi `0` nahi hota: wo ek asli player par shuru hota hai aur sirf aise player par koodta hai jo hai. To checks `fast.next` aur phir `fast.next.next` hain, paas se door.

**`slow` kahan rukta hai?** `r` rounds ke baad `slow` jagah `1 + r` par hai aur `fast` jagah `1 + 2r` par. Loop tab tak chalta hai jab tak jagah `2 + 2r` aur `3 + 2r` hain, yaani jab tak `3 + 2r ≤ n`. Ye `r = (n - 1) / 2` par rukta hai, to `slow` jagah `1 + (n - 1) / 2` par hai, jo `(n + 1) / 2` hai. Har `n` ke liye ye pehle hisse ka aakhri player hai:

```text
n   slow stops at place   halves
1   1                     1 + 0
2   1                     1 + 1
3   2                     2 + 1
4   2                     2 + 2
5   3                     3 + 2
6   3                     3 + 3
7   4                     4 + 3
```

Phir cut, isi kram me:

```python
second = nxt[slow]
nxt[slow] = 0
return second
```

Kram maayne rakhta hai. Agar hum pehle `nxt[slow] = 0` set karein, to doosre hisse ka akela link kho dete hain.

Isi rukne ko likhne ka ek doosra aam tareeka hai. `fast` ko ek player **aage**, `nxt[head]` par shuru karo, aur doosri loop condition use karo, `fast != 0 and nxt[fast] != 0`. Tab `fast` jagah `2 + 2r` par hai, aur loop tab tak chalta hai jab tak jagah `2 + 2r` aur `3 + 2r` hain, jo wahi test `3 + 2r ≤ n` hai. To `slow` usi jagah `(n + 1) / 2` par rukta hai. Dono versions theek hain. Ek chuno, uski table yaad karo, aur ek ki shuruaat ko doosre ki condition se mat milao: is chapter ke off-by-one bugs aise hi paida hote hain.

```python
def split_halves(nxt, head):
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0
    return second
```

Chalo pehla sample haath se chalate hain. Team 1 `5 2 7 1 6 3 4` ke kram me bat karti hai: `nxt[5] = 2`, `nxt[2] = 7`, `nxt[7] = 1`, `nxt[1] = 6`, `nxt[6] = 3`, `nxt[3] = 4`, `nxt[4] = 0`.

```text
team 1: 5 2 7 1 6 3 4
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  5     5     2          7               yes
1      2     7     1          6               yes
2      7     6     3          4               yes
3      1     4     0          -               no
second = nxt[1] = 6;  nxt[1] = 0
net 1: 5 2 7 1 -> 55 22 77 11      net 2: 6 3 4 -> 66 33 44
```

Team 2 `3 1 4 2` ke kram me bat karti hai: `nxt[3] = 1`, `nxt[1] = 4`, `nxt[4] = 2`, `nxt[2] = 0`.

```text
team 2: 3 1 4 2
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  3     3     1          4               yes
1      1     4     2          0               no
second = nxt[1] = 4;  nxt[1] = 0
net 1: 3 1 -> 24 8      net 2: 4 2 -> 32 16
```

Dono mel khaate hain. Team 2 me `fast` ke theek baad wala player tha (player `2`), par uske baad wala nahi, to loop `slow` ko pehle beech par rakh kar ruka.

Ab doosra sample. Ek player: `nxt[1] = 0`, to loop nahi chalta; `second = 0`, cut kuch nahi badalta, aur hum `9` aur `empty` print karte hain. Do players `1 → 2`: `nxt[2] = 0`, to phir koi round nahi; `slow = 1`, `second = 2`, aur cut ke baad hum `5` aur `6` print karte hain. Teen players `3 → 2 → 1`: ek round `slow` ko `2` aur `fast` ko `1` par le jaata hai; phir `nxt[1] = 0` use rok deta hai. `second = 1`, aur hum `30 20` aur `10` print karte hain.

> **Note:** Split ke baad dono hisse sahi lists hain: har ek apne head se shuru hota hai aur `0` par khatam. Baad ke code ko yahi chahiye. Merge sort, jaise, har hisse ko alag sort karta hai aur agar cut gaayab ho to seedha doosre hisse me chala jaata.

Ye hamesha sahi kyun hai? Har round ki shuruaat me, **"`slow` jagah `1 + r` par hai aur `fast` jagah `1 + 2r` par."** Loop `r = (n - 1) / 2` par khatam hota hai, to `slow` pehle hisse ka aakhri player hai. `nxt[slow]` save karna doosra hissa bachata hai, aur `nxt[slow] = 0` set karna pehla hissa khatam karta hai. Koi aur link nahi badalta, to dono hisse apna batting order rakhte hain.

Array pool me loop test `nxt[nxt[fast]]` hamesha surakshit hai, kyunki `nxt[0]` ek asli slot hai jisme `0` hai. Asli nodes ke saath ye `fast.next.next` hai, aur ye sirf isliye surakshit hai kyunki theek pehle `fast.next != null` check hua. Array code me bhi dono checks isi kram me rakho, taaki nodes par jaane par wahi loop chale.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: doosre beech wala loop.**

```python
while fast != 0 and nxt[fast] != 0:
```

Ye wo loop hai jo **doosra** beech dhoondhta hai. Odd orders par ye usi jagah rukta hai, to team 1 sahi hai. Team 2 par ye ek round zyada chalta hai, `slow` player `4` par rukta hai, aur hisse `24 8 32` aur `16` nikalte hain: 3 aur 1. **Seekh: "aadhe me baanto, pehla hissa bada" ke liye pehla beech chahiye. Loop ko `n = 2` par check karo: use 1 aur 1 dena chahiye.**

**Galat mod 2: cut nahi.**

```java
return slow.next;      // slow.next is never set to null
```

Doosra hissa sahi milta hai, to doosri line sahi hai. Par pehla hissa ab bhi doosre me chalta jaata hai, aur head se print karna poora order print karta hai: `55 22 77 11 66 33 44`. **Seekh: kahan baantna hai ye dhoondhna aadha kaam hai. Split tab tak poora nahi jab tak pehla hissa null par khatam na ho.**

**Galat mod 3: ginte waqt neeche round karna.**

```cpp
int firstLen = len / 2;
```

Even `len` ke liye ye sahi hai. Odd `len` ke liye ye neeche round karta hai, to pehle hisse ko 7 me se 3 players milte hain aur extra wala net 2 par jaata hai. Team 1 par ye `55 22 77` aur `11 66 33 44` print karta hai. `len = 1` ke liye pehla hissa khaali hai. **Seekh: "pehle hisse ko extra milta hai" `(n + 1) / 2` hai. Code karne se pehle rounding ko ek chhote odd case ke saath likh lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `slow` aur `fast` dono `head` par shuru hote hain? Haan.
- Kya loop pehle-beech wala hai, paas wala check pehle? Haan.
- Kya hum `nxt[slow]` ko `0` set karne se pehle save karte hain? Haan.
- Kya hum pehla hissa `head` se aur doosra lautaye gaye player se print karte hain? Haan.
- Kya doosra hissa `0` hone par hum `empty` print karte hain? Haan.

[[code-tabs]]

Print karne wala helper dono hisson ke liye ek hi hai; sirf shuruaat badalti hai. C++ aur Java me ye ek output buffer me jodta hai, to `10^4` teams bhi tez print hoti hain.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame ek round hai, aur har team ka aakhri frame cut aur doosre hisse ki shuruaat dikhata hai.

[[visual:split-nets-dry-run]]

### Time complexity kya hai?

Loop lagbhag `n / 2` rounds chalta hai, har ek me constant kaam, aur cut do steps hai. To split ki Time complexity har team ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`. Dono hisse print karna ek aur walk hai.

### Space complexity kya hai?

Do markers aur ek save kiya link, `second`. Ye `O(1)` extra space hai, aur hisse wahi nodes hain jo pehle the, ek link badla hua.

### Dilchasp observations

- Ye problem aur beech-delete wali problem dono pehle-beech wala loop use karti hain. Fark shuruaat ka hai: yahan `slow` head par shuru hokar pehle beech **par** rukta hai; wahan wo dummy par shuru hua aur uske **pehle** ruka.
- Agar problem chahti ki **doosre** hisse ko extra player mile, to cut jagah `n / 2` ke baad jaata. Dono markers head ke aage ek dummy par shuru karo aur pehle-beech wala loop rakho: tab `slow` theek jagah `n / 2` par rukta hai. Ise `n = 4` aur `n = 5` par check karo.
- Linked list par merge sort me doosre beech se baantna asli bug hai: 2 nodes ki list par "pehla hissa" dono nodes hain, aur recursion kabhi chhota nahi hota.
- Odd team par `fast` aakhri player **par** khatam hota hai; even team par doosre-aakhri par. Dono tarah wo list se bahar kabhi nahi jaata, isiliye is loop me `fast` ko khud null check nahi chahiye.
- Split koi naya node use nahi karta. Dono hisse wahi players hain ek link badal kar, to kisi bhi language me allocate ya free karne ko kuch nahi.
- Cut wahi idea hai jo pehle ki odd-even regroup problem me tha: jab list baanto, har tukde ka aakhri node null par khatam hona chahiye, warna tukde ab bhi jude hain.

### Aam galtiyan

- Doosre beech wala loop, jo even `n` par pehle hisse ko `n / 2 + 1` players deta hai.
- Cut bhool jaana, to pehla hissa poora order print karta hai.
- Save karne se pehle kaatna: pehle `nxt[slow] = 0` doosra hissa kho deta hai.
- Ginne wale solution me `(n + 1) / 2` ki jagah `n / 2`.
- `fast` ko `nxt[head]` par shuru karna par pehle-beech wali condition rakhna: ye odd lambai par ek round pehle rukta hai (5 players 2 aur 3 me bantte hain), aur asli nodes ke saath ek-player team `null.next` padhti hai.
- Ek player wali team ke liye `empty` print na karna.
- Player number ko jagah maan lena.

### Brute force ke against testing

Slicing wala brute force stress test ka saathi hai. Bahut saare chhote orders banao, odd aur even, mile-jule numbers ke saath. Doosre-beech wala loop even lambai par fail hota hai, rounding bug odd lambai par, aur gaayab cut do ya zyada ki har lambai par. Hamare `anti` tests me `10^4` chhoti even teams aur `10^4` chhoti odd teams hain.

Kisi bhi stress test se pehle `n = 1, 2, 3, 4` ke expected hisse haath se likho: `1 + 0`, `1 + 1`, `2 + 1`, `2 + 2`. Phir apna loop un chaaron par chalao aur milao. Doosre-beech wala loop `n = 2` aur `n = 4` par fail hota hai, rounding bug `n = 1` aur `n = 3` par, aur gaayab cut 2 se har `n` par. Chaar chhote cases teeno ko pakadte hain.

### Hamare tests kaunse edge cases check karte hain

Ek player (doosri line `empty`), lagataar teen ek-player teams, ulte store hue do players, teen players, ek input me 1 se 6 players ki teams, kram me aur ulte store hue orders, dohraaye numbers, sabse chhote aur sabse bade numbers, aur `49999` aur `5 · 10^4` players ki akeli teams.

### Interview follow-ups

- "Linked list ko `O(n log n)` me sort karo." Is function se baanto, har hissa sort karo, merge karo. Split ko pehla beech use karna hoga, warna 2 ki list kabhi chhoti nahi hoti.
- "Kya list palindrome hai?" Baanto, doosra hissa ulta karo, hisson ko node-dar-node compare karo. Ulta karna agla chapter hai.
- "List ko `k` hisson me baanto jinke size me zyada se zyada ek ka fark ho, bade hisse pehle." Ek baar gino; phir har hisse me `n / k` nodes hain, aur pehle `n % k` hisson ko ek extra milta hai. Yahan ginna do pointers se aasaan hai, aur wo theek hai.
- "List ko pehla, aakhri, doosra, doosra-aakhri, … ki tarah reorder karo." Baanto, doosra hissa ulta karo, phir dono hisson ko bun do.

**Seekh: list ko aadhe me baantne ke liye, extra node aage rakh kar, dheeme pointer ko pehle beech par roko, uska `next` save karo, aur wahan kaato; tab dono hisse asli lists hain jo null par khatam hoti hain.**
