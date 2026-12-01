## Samasya

**Ek bus stop `h` se shuru hoti hai aur stop `i` ke baad hamesha `next[i]` par jaati hai (`0` = depot). Boards kahin bhi point kar sakte hain. Tay karo ki bus hamesha ghoomti rehti hai (`YES`) ya depot pahunchti hai (`NO`), `O(1)` extra memory ke saath.**

```text
Input                       Output
2                           YES
5 2                         NO
5 4 2 1 4
4 3
4 3 1 0
```

Pehli bus `2 → 4 → 1 → 5 → 4 → 1 → 5 → …` jaati hai aur kabhi nahi rukti: `YES`. Stop `3` wapas `2` ki taraf point karta hai, par bus stop `3` par kabhi nahi jaati. Doosri bus `3 → 1 → 4 → depot` jaati hai: `NO`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye bus ke kapdon me wahi classic sawaal hai "kya is linked list me cycle hai?" Array `next` list hai; `0` null hai. Aasaan jawab har node par "dekh liya" ka nishaan lagata hai. Chapter ko wo sawaal chahiye jo interviewer uske baad poochte hain: **kya tum ise do variables se, bina extra array ke, kar sakte ho?**

Chalo statement ko uske **key hisson** me todte hain:

- `h` se route tay hai: har stop ka theek ek agla stop hai.
- Ya to route `0` tak pahunchta hai (wo **khatam** hota hai), ya kisi stop par doosri baar pahunchta hai, aur tab se hamesha dohrata hai (ek **loop**).
- Loop ka `h` se guzarna zaroori nahi. Route `mu` stops ki ek **tail** aur uske baad `lambda` stops ka loop ho sakta hai, jaise upar se bana ank "6".
- Jin stops tak bus kabhi nahi pahunchti unse fark nahi padta, bhale unke apne loops hon.
- Hum `YES` ya `NO` jawab dete hain, `O(1)` extra memory ke saath.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool hasLoop(const vector<int>& nxt, int head) {
    // two markers start at head
    // move them at speeds one and two
    // if fast reaches the depot: no loop; if they meet: loop
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (boards aur shuruaat) aur bahar kya aata hai (`true` ya `false`).

### Input ke baare me sawaal

- Kya board apne hi stop ki taraf point kar sakta hai? **Haan.** Wo ek stop ka loop hai.
- Kya board peeche, chhote number ki taraf point kar sakta hai? **Haan.** Peeche ka matlab loop nahi; route `3 → 2 → 1 → 0` har baar peeche point karta hai aur phir bhi khatam hota hai.
- Kya har stop route par hona chahiye? **Nahi.** Kuch stops par kabhi nahi jaate.
- Route kitna lamba ho sakta hai? **Zyada se zyada `n` alag stops**, phir wo khatam hota hai ya dohrata hai.
- Kitna bada? **`10^4` maps tak, kul milakar zyada se zyada `10^5` stops.**

### Output ke baare me sawaal

- Kya print karna hai? `YES` ya `NO`, har map ke liye ek.
- Kya koi tie ya choice hai? **Nahi.** Route ya to khatam hota hai ya nahi.

### Kya store karein

Input `nxt[1..n]` deta hai aur hum `nxt[0] = 0` rakhte hain, to stop `0` null node hai. Hamare do marker stop numbers hain. Asli nodes ke saath ye pointers ya references hain, aur depot `nullptr` ya `null` hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har route ko un stops ki tarah likhte hain jahan bus jaati hai.

```text
2 -> 4 -> 1 -> 5 -> 4 -> 1 -> 5 -> ...      tail 1 stop (2), loop 3 stops (4 1 5)
```

**Kyun ye example?** Loop me shuruaat shaamil nahi. Jo tareeka bus ke `h` par wapas aane ka intezaar karta hai wo hamesha intezaar karta hai, ya, agar `n` steps ke baad haar maan le, to galti se `NO` kehta hai. Ye "6" shakal hai: `mu = 1`, `lambda = 3`.

```text
3 -> 2 -> 1 -> depot                        every board points backwards
```

**Kyun ye example?** Ye shakki lagta hai, par khatam hota hai. "Chhote number ka link" "loop" ke barabar nahi. Sirf kisi stop par **do baar** jaana loop hai.

```text
1 -> 1 -> 1 -> ...                          a loop of one stop
```

**Kyun ye example?** Ye sabse chhota loop hai. Har tareeke ko yahan `YES` kehna chahiye, aur ye dikhata hai ki "fast do koodta hai" usi stop par utar sakta hai jahan se shuru hua.

Haath se chalane ke liye hum pehla sample lenge. Isme tail wala ek loop hai aur ek route jo khatam hota hai.

Kuch observations:

- Agar route khatam hota hai, to `n` steps ke andar khatam hota hai, kyunki wo bina dohraaye `n` se zyada alag stops par nahi ja sakta.
- Agar hum bas bus ke peeche chalein aur `n + 1` tak ginein, to jawab pata chal jaata hai. Ye `O(1)` memory use karta hai, par ise `n` chahiye, aur iska idea hume nahi batata ki loop kahan hai.
- Ek gol raaste par alag speeds ke do chalne wale zaroor milte hain: tez wala dheeme wale ko lap karta hai. Khatam hone wale raaste par tez wala bas pehle end tak pahunch jaata hai.

### Brute force

Sabse seedha idea har us stop ko mark karta hai jahan bus jaati hai.

```python
seen = [False] * (n + 1)
cur = head
while cur != 0:
    if seen[cur]:
        return True       # this stop again: a loop
    seen[cur] = True
    cur = nxt[cur]
return False              # reached the depot
```

Rukne se pehle ye har stop par zyada se zyada ek baar jaata hai, to ye `O(n)` time hai. Ye hamare tests ka **checker** hai, aur bilkul tez hai: `10^5` stops ke saath `seen` array chhota sa hai. Ek pichhle chapter ne aisi hi problem theek isi array se hal ki thi. Iski ek hi keemat `O(n)` extra memory hai. Asli nodes ke saath yahi idea node addresses ka hash set maangta hai, jo dheema aur bhaari hai. Yahan sawaal ye hai ki wo memory poori tarah kaise hatayein.

Ek doosre idea ko bhi array nahi chahiye: bus ke peeche `n` steps chalo. Khatam hone wala route `n` steps ke andar depot pahunchta hai, kyunki wo `n` se zyada alag stops par nahi ja sakta. To agar `n` steps ke baad bhi bus chal rahi hai, to usne koi stop dohraya hai, aur jawab `YES` hai. Ye sahi hai aur memory me `O(1)` hai, par ise `n` chahiye, loop par ye hamesha poore `n` steps chalta hai, aur ye loop ke baare me kuch nahi batata.

### Optimal

Floyd ka tareeka middle-node problems wali do speeds use karta hai. `slow` aur `fast` `h` par shuru hote hain. Har round `slow` ek stop chalta hai aur `fast` do:

```python
slow = head
fast = head
while fast != 0 and nxt[fast] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
    if slow == fast:
        return True
return False
```

**Agar route khatam hota hai**, to `fast` poore samay `slow` se aage hai, to `fast` pehle end tak pahunchta hai: ya to `fast` aakhri stop par utarta hai (aur `nxt[fast]` `0` hai) ya `0` par koodta hai. Loop condition ye dekhti hai aur hum `False` lautate hain. Kya usse pehle galti se `slow == fast` ho sakta hai? Nahi: bina loop wale route par har stop par zyada se zyada ek baar jaate hain, aur pehle round ke baad `fast` hamesha sakhti se aage hai, to wo kabhi ek hi stop par nahi hote.

**Agar route ghoomta hai**, to `fast` kabhi `0` tak nahi pahunchta, to `while` khud se kabhi nahi rukta. Hume dikhana hai ki `slow` aur `fast` milte hain. `mu` rounds ke baad `slow` loop ke pehle stop par kadam rakhta hai. `fast` pehle se loop par kahin hai. Ab **gap** napo: `fast` ko `slow` tak pahunchne ke liye loop me aage kitne stops chalne hain. Ye `0` aur `lambda - 1` ke beech hai. Har round `slow` 1 aage chalta hai aur `fast` 2 aage, to gap **theek 1 se ghatta hai**. Jo number har baar ek se ghatta hai wo 0 ko laangh nahi sakta. To zyada se zyada `lambda - 1` aur rounds me gap 0 hai, aur wo ek hi stop par khade hain. Kul milakar wo `mu + lambda` rounds ke andar milte hain, aur `mu + lambda` route ke stops ki ginti se zyada nahi, zyada se zyada `n`.

Ek tasveer madad karti hai. Do dost school ground ke gol track par daud rahe hain, ek doosre se dugni speed se. Wo shuru me kitne bhi door hon, tez wala har round doori ek step kam karta hai, to kisi pal wo theek dheeme wale ke bagal me hota hai. Wo bagal me aaye bina aage nahi nikal sakta, kyunki wo gap ek-ek step karke band karta hai. Ek seedhi sadak par jiska end hai, tez wala bas pehle end tak pahunch jaata hai aur dheeme wale ko phir kabhi nahi dekhta.

Dhyaan do comparison kahan baitha hai: moves ke **baad**. Dono marker `h` par shuru hote hain, to pehle move se pehle compare karna hamesha "wo mil gaye" kehta.

Chalo pehla sample haath se chalate hain. Map 1 me `nxt[1] = 5`, `nxt[2] = 4`, `nxt[3] = 2`, `nxt[4] = 1`, `nxt[5] = 4` hain, aur bus `2` se shuru hoti hai.

```text
map 1: start 2,  route 2 4 1 5 4 1 5 ...
round  slow  fast  same?
start  2     2     (not compared)
1      4     1     no
2      1     4     no
3      5     5     yes   -> YES
```

`slow` `mu = 1` round ke baad loop (stop `4`) par pahunchta hai. Us pal `fast` stop `1` par hai. Loop `4 → 1 → 5 → 4` me aage chalte hue, `1` par `fast` ko `4` par `slow` tak pahunchne ke liye 2 steps (`1 → 5 → 4`) chahiye: gap 2 hai. Round 2 ke baad gap 1 hai, aur round 3 ke baad 0. Wo stop `5` par milte hain.

Map 2 me `nxt[1] = 4`, `nxt[2] = 3`, `nxt[3] = 1`, `nxt[4] = 0` hain, aur bus `3` se shuru hoti hai.

```text
map 2: start 3,  route 3 1 4 depot
round  slow  fast  nxt[fast]  go on?
start  3     3     1          yes
1      1     4     0          no     -> NO
```

`fast` stop `4` par khada hai, depot se pehle ka aakhri stop. Wo do aur nahi kood sakta, to route khatam hota hai.

Ab doosra sample. Apni taraf point karne wala ek stop: `nxt[1] = 1`, to pehla round `slow` ko `1` aur `fast` ko `nxt[nxt[1]] = 1` par le jaata hai; wo barabar hain: `YES`. `0` ki taraf point karne wala ek stop: loop kabhi nahi chalta: `NO`. Ring `1 → 2 → 3 → 1`: round 1 ke baad `slow = 2, fast = 3`; round 2 ke baad `slow = 3, fast = nxt[nxt[3]] = 2`; round 3 ke baad `slow = 1, fast = nxt[nxt[2]] = 1`: `YES`. Route `3 → 2 → 1 → 0`: round 1 `slow = 2, fast = 1` deta hai, aur `nxt[1] = 0` loop rok deta hai: `NO`.

> **Note:** Floyd ka tareeka sirf ye batata hai ki loop **hai ya nahi**. Yahi milne ki jagah do aur sawaalon ki chaabi hai: loop kahan shuru hota hai (ek marker ko wapas `h` par rakho aur dono ko speed ek se chalao; wo shuruaat par milte hain) aur wo kitna lamba hai (milne ki jagah se chakkar lagao jab tak wapas na aao). Wo is chapter ki agli problems hain.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: bus ke `h` par wapas aane ka intezaar.**

```python
cur = nxt[head]
for _ in range(n):
    if cur == 0:
        return False
    if cur == head:
        return True
    cur = nxt[cur]
return False
```

Ye `h` se guzarne wali ring ke liye sahi hai, aur "loop" ki yahi tasveer hum me se zyadatar ke dimaag me hai. Par map 1 par bus kabhi stop `2` par nahi lautti; wo `4 1 5` ke chakkar lagati hai. `n` steps ke baad ye code haar maan kar `NO` kehta hai. **Seekh: cycle tail ke baad shuru ho sakti hai. "6" shakal se test karo, sirf "0" shakal se nahi.**

**Galat mod 2: sirf `fast` check karna.**

```java
while (fast != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}
```

Jab route khatam hota hai aur `fast` aakhri stop par utarta hai, `fast` null nahi par `fast.next` hai, aur `fast.next.next` `NullPointerException` phenkta hai. Map 2 par `fast` stop `4` par utarta hai aur agla round crash karta hai. **Seekh: do ki chhalaang se pehle `fast` aur phir `fast.next` check karo, wahi niyam jo middle node ke liye tha.**

**Galat mod 3: move se pehle compare karna.**

```cpp
while (fast != 0 && nxt[fast] != 0) {
    if (slow == fast) return true;
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
}
```

Dono marker `h` par shuru hote hain, to pehla comparison hamesha true hai, aur kam se kam do stops wala har route loop kehlata hai. Map 2 `YES` print karta hai. **Seekh: saath shuru hone wale do marker muft me "barabar" hain; sirf chalne ke baad milna kuch maayne rakhta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `slow` aur `fast` dono `head` par shuru hote hain? Haan.
- Kya loop `nxt[fast]` se pehle `fast` check karta hai? Haan.
- Kya comparison do moves ke baad hai? Haan.
- Kya khatam hua loop `false` lautata hai? Haan.
- Kya `nxt[0]` `0` ke barabar hai, taaki pool me ek asli null slot ho? Haan.

[[code-tabs]]

Paanchon versions wahi aath lines hain. C version `1` ya `0` lautata hai, aur caller `YES` ya `NO` print karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame ek round hai, aur har map ka aakhri frame milna ya bahar nikalna dikhata hai.

[[visual:bus-loop-dry-run]]

### Time complexity kya hai?

Khatam hone wale route par `fast` use uske stops ke lagbhag aadhe rounds me chal leta hai. Ghoomne wale route par wo `mu + lambda` rounds ke andar milte hain, aur `mu + lambda` route ke alag stops ki ginti hai. Har round constant kaam hai. To Time complexity har map ke liye `O(n)` hai aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`.

### Space complexity kya hai?

Do variables, `slow` aur `fast`: `O(1)` extra space. Visited-array brute force ko `n + 1` flags chahiye. In limits par dono aaraam se pass hote hain; Floyd ka matlab memory hai, speed nahi.

### Dilchasp observations

- Floyd ko `n` nahi chahiye, aur use list badalni nahi padti. Kuch "chatur" `O(1)` tricks dekhe hue nodes ko unke links badal kar mark karti hain; wo sabke liye list tod deti hain, aur Floyd nahi todta.
- Milne ka stop hamesha loop ki shuruaat nahi hota. Map 1 me loop stop `4` par shuru hota hai, par marker stop `5` par milte hain.
- `fast` har round theek ek stop kamata hai. 3 ki speed se wo do kamata, gap 1 se seedha 0 ke paar jaa sakta, aur even lambai wale loop par do marker shayad kabhi ek stop par na khade hon. Speeds 1 aur 2 wo saada jodi hai jo hamesha chalti hai.
- Array pool me `nxt[0] = 0` ka matlab hai ki galat solution chupchaap bina crash ke "0 par kadam" rakh sakta hai. Isiliye hamara ek galat solution asli nodes use karta hai: wahan gaayab check crash karta hai.
- Self-loop (`next[i] = i`) sabse chhoti cycle hai, aur pehla round hi use pakad leta hai: `fast` do steps koodta hai aur usi stop par utarta hai.

### Aam galtiyan

- Pehle move se pehle `slow == fast` compare karna.
- `fast.next.next` se pehle sirf `fast != null` check karna.
- Ye maan lena ki loop shuruaat par lautta hai.
- Kisi bhi peeche wale link ko loop kehna.
- Sirf `h` se route ki jagah har stop `1 … n` me cycle dhoondhna. Hamare tests me bina visit wale stops hain jo loop banate hain.
- Bhool jaana ki self-loop bhi loop hai.

### Brute force ke against testing

Visited-array brute force perfect saathi hai. Har shakal ke chhote maps banao: odd ginti ke stops ke saath khatam hone wale routes (gaayab-check wala crash), tail wale loops (wapas-shuruaat wala bug), do ya zyada stops ke saath khatam hone wale routes (pehle-compare wala bug), aur self-loops. Random boards wale bina visit ke stops bhi jodo, taaki jo solution route ki jagah poora array dekhta hai wo pakda jaaye.

Floyd ka sabse dheema case lambi tail ke baad lamba loop hai, jaise `5 · 10^4` stops ki tail aur `5 · 10^4` ka loop. Wo phir bhi `10^5` rounds ke andar milte hain. Hamare bade tests me `10^5` stops ka ek loop aur random tails wale loops hain, to jo solution usse kahin zyada chalta hai, jaise har step ke baad `h` se dobara shuru karne wala, wahan time se bahar ho jaata hai.

### Hamare tests kaunse edge cases check karte hain

Apni taraf ya `0` ki taraf point karta akela stop, ring me ya line me do stops, ek ki tail phir self-loop, teen ki tail phir teen ka loop, aisa route jiske saare links peeche point karte hain, turant khatam hone wala route jabki bina visit ke stops loop karte hain, wahi chaar stops jinka aakhri link `0` se `4` tak har ek par set hai, har shakal ke `10^4` chhote maps, aur ek bade loop ya ek lambi line ki tarah `10^5` stops ke akele maps.

### Interview follow-ups

- "Cycle kahan shuru hoti hai?" Milne ke baad ek marker ko head par le jao aur dono ko ek-ek step chalao; wo shuruaat par milte hain.
- "Cycle kitni lambi hai?" Milne ki jagah se tab tak chalo jab tak wapas na aao, steps ginte hue.
- "List bahut badi hai aur disk par hai; tum har node sirf links follow karke padh sakte ho." Floyd phir bhi chalta hai, kyunki use kabhi random access ya extra memory nahi chahiye.
- "`1 … n` ke `n + 1` numbers ke array me dohraayi value dhoondho." Array ko `i → a[i]` ki tarah padho; ye wahi tasveer hai, aur agli problems yahi karti hain.

**Seekh: speed ek aur do wale do marker ya to end tak pahunchte hain ya loop ke andar milte hain, kyunki gap har round theek ek se band hota hai; sirf chalne ke baad compare karo, aur `fast` ko `fast.next` se pehle check karo.**
