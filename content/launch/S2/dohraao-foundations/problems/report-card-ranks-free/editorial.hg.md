## Samasya

**Hume `n` students ke marks milte hain, har ek 0 se 100 tak. Ek student ki rank 1 plus un students ki ginti hai jinke marks strictly zyada hain. Har student ki rank input ke kram me print karo.**

```text
Input              Output
5                  3 2 3 1 5
78 92 78 100 65
```

78 se upar do students hain (92 aur 100), isliye dono 78 ko rank 3 milti hai. 92 se upar sirf 100 hai, isliye 92 ko rank 2. 100 se upar koi nahi. 65 se upar chaar students hain, isliye use rank 5 milti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Values ki range dekho: marks **0 se 100 tak** ke poore numbers hain. Itni chhoti value range poore problem ka sabse bada ishaara hai. Ye har sambhav value ke ek box ki taraf ishaara karti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` marks milte hain, **attendance register** ke kram me.
- Student ki rank hai **1 + un students ki ginti jinke marks strictly zyada hain**. "Strictly zyada" matlab barabar marks **nahi** gine jaate.
- Barabar marks ko **barabar ranks** milti hain, aur tie ke baad wali rank **chhoot** jaati hai: `100 78 78 65` se `1 2 2 4` milta hai, `1 2 2 3` nahi.
- Hum ranks **input ke kram** me print karte hain, topper se neeche ki taraf nahi. Ye zaroori hai.
- Saari ranks **ek line** me jaati hain, single spaces ke saath.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read n and the n marks
    // for each student: find how many students have strictly more marks
    //     rank = 1 + that number
    // print the ranks in input order, on one line
    return 0;
}
```

Formula hume pata hai. Jo abhi nahi pata wo ye hai ki har student ke liye "kitno ke marks zyada hain" tezi se kaise nikle.

### Students ke baare me sawaal

- Kitne? **`2·10^5` tak.**
- Kya sirf ek student ho sakta hai? **Haan**, aur tab rank 1 hai.
- Kya sabke marks same ho sakte hain? **Haan**, aur tab sabki rank 1 hai.

### Marks ke baare me sawaal

- Range? **0 se 100 tak ke poore numbers.** Sirf **101** alag values sambhav hain.
- Kya marks dohra sakte hain? **Haan**, bahut baar: `2·10^5` students aur 101 values ke saath zyaadatar marks kai baar aate hain.
- Kya input sorted hai? **Nahi**. Ye register ke kram me hai.

> **Note:** "Kitni alag values ho sakti hain?" har problem me poochhne laayak sawaal hai. Yahan jawab 101 hai, jabki students `2·10^5` hain. Jab values items se kahin kam hon, to values ginna aksar tez plan hota hai.

### Output ke baare me sawaal

- Rank ki range kya hai? **1 se `n` tak.** Rank `n` tabhi sambhav hai jab ek student baaki sab se neeche ho.
- Kya output kabhi khaali hota hai? **Nahi**, kam se kam ek student hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
78 92 78 100 65  ->  3 2 3 1 5
```

**Kyun ye example?** Isme ek tie hai (do 78), marks kram me nahi hain, aur sabse kam marks ko sabse badi rank milti hai. Niyam ka har hissa dikhta hai.

```text
0 0 100 100 100 50  ->  5 5 1 1 1 4
```

**Kyun ye example?** Ye range ke dono sire, 0 aur 100, use karta hai. Teen toppers rank 1 share karte hain, aur agli rank 4 hai, to ye tie ke baad chhootne wali rank jaanchta hai.

```text
55 55 55  ->  1 1 1
```

**Kyun ye example?** Sab barabar hain. Kisi ke marks strictly zyada nahi, isliye sabki rank 1 hai. Jo hal "zyada ya barabar" ginta hai wo `3 3 3` print karta hai.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, sorted nahi hai, aur isme tie hai.

Kuch observations:

- Student ki rank **sirf marks par** nirbhar hai, student par nahi. 78 wale do students ko hamesha ek hi rank milti hai.
- To zyada se zyada **101 alag jawab** hain, har marks ka ek.
- "`v` se zyada marks wale students ki ginti" hai `v + 1` wale, plus `v + 2` wale, aur aise hi 100 tak.
- Agar hume pata ho ki har marks kitne students ko mila, to ye jod aasaan hai.

### Brute force

Niyam khud ek plan hai: har student ke liye saare students par chalo aur strictly zyada marks walon ko gino.

```python
ranks = []
for k in range(n):
    above = 0
    for j in range(n):
        if marks[j] > marks[k]:
            above += 1
    ranks.append(1 + above)
```

Ye sahi hai, aur chhote tests ke liye ek perfect checker hai: ye Python me likha hua statement hi hai. Par iski keemat `n · n` comparisons hai. `n = 2·10^5` ke liye ye `4·10^10` hai, kisi bhi language ke liye bahut zyada.

Barbaadi: student 1 ka 78 aur student 3 ka 78 unhi students ko do baar ginte hain. 101 sambhav marks ke saath zyaadatar kaam dohraaya jaata hai.

### Optimal

Chalo observations ek-ek karke use karte hain.

**Kadam 1: har marks gino.** Har marks `0..100` ke ek box wala `cnt` banao, aur har student ke liye `cnt[v]` me 1 jodo. Ye frequency chapter ka count array hai.

**Kadam 2: pehla tez idea.** Marks `v` wale student ke liye upar walon ki ginti `cnt[v + 1] + cnt[v + 2] + ... + cnt[100]` hai. Ye har student ke liye zyada se zyada 100 jod hain, to kul `100 · n = 2·10^7` kadam. Ye pehle se kaafi tez hai. Par ye phir bhi wahi boxes baar-baar jodta hai: har 78 `cnt[79..100]` ek baar aur jodta hai.

**Kadam 3: jod rakh lo.** Maan lo `more[v]` un students ki ginti hai jinke marks `v` se zyada hain. Tab:

- `more[100] = 0`, kyunki 100 se zyada kisi ke nahi ho sakte;
- `more[v] = more[v + 1] + cnt[v + 1]`: `v` se upar wale students hain `v + 1` se upar wale, plus theek `v + 1` wale.

To hum `more` ko upar se bharte hain, `v = 99` se neeche `0` tak, har box par ek jod. Ye **aakhir se chalaya gaya chalta total** hai, jise hum **suffix sum** kehte hain. Phir har student ki rank ek lookup hai: `1 + more[marks[k]]`.

```python
cnt = [0] * 102
for v in marks:
    cnt[v] += 1
more = [0] * 102
for v in range(99, -1, -1):
    more[v] = more[v + 1] + cnt[v + 1]
ranks = [1 + more[v] for v in marks]
```

Dono arrays ko 102 boxes dete hain taaki `v = 100` ke liye `cnt[v + 1]` bhi array ke andar rahe; loop 99 se shuru hota hai, to wo kabhi padha bhi nahi jaata.

Chalo pehle example par ise haath se chalate hain, index 0 se.

Ginti: `78` → `cnt[78] = 1`; `92` → `cnt[92] = 1`; `78` → `cnt[78] = 2`; `100` → `cnt[100] = 1`; `65` → `cnt[65] = 1`. Baaki har box 0 hai.

Suffix sums, upar se:

- `more[100] = 0`.
- `more[99] = more[100] + cnt[100] = 0 + 1 = 1`. Ye `more[92]` tak 1 rehta hai, kyunki `cnt[93..99]` 0 hain.
- `more[91] = more[92] + cnt[92] = 1 + 1 = 2`. Ye `more[78]` tak 2 rehta hai.
- `more[77] = more[78] + cnt[78] = 2 + 2 = 4`. Ye `more[65]` tak 4 rehta hai.
- `more[64] = more[65] + cnt[65] = 4 + 1 = 5`, aur `more[0]` tak 5.

Ranks, input ke kram me:

- Student 1, marks 78: `1 + more[78] = 1 + 2 = 3`.
- Student 2, marks 92: `1 + more[92] = 1 + 1 = 2`.
- Student 3, marks 78: `1 + 2 = 3`.
- Student 4, marks 100: `1 + more[100] = 1 + 0 = 1`.
- Student 5, marks 65: `1 + more[65] = 1 + 4 = 5`.

Hum `3 2 3 1 5` print karte hain, expected output. Ek jhatpat sanity check: `more[0] + cnt[0]` `n` hona chahiye, yaani students ki kul ginti. Yahan `5 + 0 = 5`.

> **Note:** Recurrence `more[v] = more[v + 1] + cnt[v + 1]` ko code karne se pehle shabdon me likhna, "`v` se upar matlab `v + 1` se upar, plus theek `v + 1`", uske indices sahi karne ka sabse tez tareeka hai. Zyaadatar suffix-sum bugs ek `v` hote hain jahan `v + 1` hona chahiye.

Chalo jo mila uska recap karte hain:

1. Rank sirf marks par nirbhar hai, aur sirf 101 marks hain.
2. Marks ko ek count array me gino.
3. Suffix sum har `v` ke liye ginti ko "`v` se upar kitne hain" me badal deta hai.
4. Har rank input ke kram me ek lookup hai.

Dhyaan do ki tie ke niyamon ko **koi khaas code** nahi chahiye tha. Dono 78 ek hi box `more[78]` padhte hain, isliye wo apne aap rank share karte hain. Aur `more[65]` pehle se dono 78 ginta hai, isliye tie ke baad wali rank bhi apne aap chhoot jaati hai. Jab plan statement ki definition ko theek follow karta hai, to khaas cases aksar gaayab ho jaate hain. Jab plan ko ties ke liye bahut saare `if` chahiye hon, to jaancho ki kya wo sach me statement ka niyam nikaal raha hai.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: "zyada" ki jagah "zyada ya barabar".** Agar hum **kam se kam** `v` marks wale students ginein, to hum student ko khud bhi ginte hain, aur ye sahi lagta hai: bina ties ke "kam se kam" theek `1 + more` deta hai. Isiliye ye bug kai tests paas kar leta hai. Par tie par ye toot jaata hai: `78 92 78 100 65` me har 78 ab dono 78 ginta hai, aur use 3 ki jagah rank 4 milti hai. **Seekh: jab statement "strictly" kahe, to ek tie test karo.**

**Galat raasta 2: dense ranks.** Kuch contests `100 78 78 65` ko `1 2 2 3` rank dete hain: har **alag** marks ki ek rank. Ye alag niyam hai. Hamara school tie ke baad rank chhod deta hai, aur statement ka example ye dikhata hai. **Seekh: jab statement kisi niyam ka example de, to niyam example se copy karo, aadat se nahi.**

**Galat raasta 3: suffix sum me off-by-one.** `more[v] = more[v + 1] + cnt[v]` likhne se student ke apne marks "zyada" me mil jaate hain aur, kyunki loop 99 se shuru hota hai, 100 wale toppers chhoot jaate hain. Pehle example me `more[78]` ban jaata hai `cnt[78] + ... + cnt[99] = 2 + 1 = 3`: ye dono 78 ginta hai aur 100 ko chhod deta hai, isliye dono 78 ko rank 4 milti hai. Hamara haath wala run ise turant pakad leta hai.

**Galat raasta 4: marks sort karna.** Ranks ke liye sorting pehla swabhaavik khayaal hai, par isse input ka kram kho jaata hai, aur hume yaad rakhna padta ki har student kahan se aaya. Ye agle stage ka bhi hai. Yahan chhoti range sorting ko bekaar bana deti hai.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cnt` me 0 se 100 tak har marks ka box hai? Haan, 102 boxes.
- Kya suffix loop 99 se **neeche** 0 tak jaata hai, aur `cnt[v]` nahi balki `cnt[v + 1]` use karta hai? Haan.
- Kya rank `1 + more[mark]` hai? Haan.
- Kya ranks **input ke kram** me print hoti hain? Haan, hum marks par usi kram me chalte hain jaise wo aaye.
- Kya gintiyan `int` me aati hain? Haan, zyada se zyada `2·10^5`.
- Kya output ek line hai, ek baar bana? Haan. `2·10^5` ranks ke saath C++ me `endl` ya Java me `System.out.print` se number-dar-number print karna dheema hota.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain: pehle har marks apne box me jaata hai, phir har student suffix sums se apni rank padhta hai.

[[visual:report-card-ranks-dry-run]]

### Time complexity kya hai?

Ginti `O(n)` hai, suffix sums `O(101)`, aur ranks `O(n)`. To Time complexity `O(n + 101)` hai, lagbhag `4·10^5` kadam, jabki nested loop ke `4·10^10`.

### Space complexity kya hai?

`cnt` aur `more` ke liye `O(101)`, aur marks aur print hone wali ranks ke liye `O(n)`.

### Dilchasp observations

- Items ki ginti ne nahi, **values ki range** ne tareeka tay kiya. `10^9` tak ke marks ke saath har marks ka box namumkin hota, aur hum sorting karte (agla stage).
- `cnt` jawab deta hai "theek `v` kitno ke hain?" aur `more` jawab deta hai "`v` se zyada kitno ke hain?". Count array plus chalta total "values ki ek range me kitne?" ka jawab deta hai, ek pattern jo hum aksar use karenge.
- Har student ke liye `cnt[v + 1..100]` jodne wala "behtar" idea bhi yahan tez hai, kyunki 100 chhota hai. Suffix sum wo version hai jo range `10^6` tak badhne par bhi tez rehta hai.
- Topper ki rank hamesha 1 hai, aur sabse badi rank `1 + (n - sabse kam marks wale students ki ginti)` hai.

> **Note:** Dobara padhne se behtar hai yaad se nikaalna. Code tabs dekhne se pehle page band karo aur teeno loops (ginti, suffix sum, ranks) yaad se likho. Agar kahin atko, to tumhe theek pata chal jaayega ki kaunsa idea dohraana hai.

### Aam galtiyan

- "Zyada ya barabar" ginna, jo sirf ties par dikhta hai.
- Tie ke baad chhodne (`1 2 2 4`) ki jagah dense ranks (`1 2 2 3`).
- Suffix sum me jahan `cnt[v + 1]` hona chahiye wahan `cnt[v]`.
- 100 boxes ka count array, jisse theek 100 marks range ke bahar chale jaate hain.
- Ranks ko input ke kram ki jagah topper se neeche print karna.
- Nested loop, jo sahi hai par `n · n` hai.

### Hum khud kaise test karein?

Brute force khud statement hai, isliye wo perfect checker hai. 1 se 8 students ke chhote random inputs banao, aur **kam alag marks** use karo taaki ties har jagah hon: jaise sirf `{40, 70, 100}` se marks. Outputs milao. Phir teen khaas inputs haath se jodo: ek student, sab barabar, aur sirf 0 aur 100.

### Hamare tests kin edge cases ko jaanchte hain

Ek student, sabke same marks, sirf 0 aur 100, har marks alag, kam values me bahut ties, gaps wale marks jaise 10 ke multiples, aakhri student ka topper hona, aur `10^5` students wale inputs.

### Interview follow-ups

- "Dense ranks use karo." Upar ke **alag** marks gino: `distinctAbove[v] = distinctAbove[v + 1] + (cnt[v + 1] > 0 ? 1 : 0)`.
- "Har student ka percentile print karo: kam marks wale students ka hissa." Neeche se ek prefix sum isi tarah use karo.
- "Marks me ek decimal ho sakta hai, jaise 78.5." 10 se guna karo: values 0 se 1000 ho jaati hain, phir bhi chhota count array.
- "Har rank kitne students share karte hain?" Wo us rank ke marks `v` ka `cnt[v]` hai, jo pehle se hamare array me hai.
- "Marks `10^9` tak jaate hain." Count array bahut bada hai. Marks ki ek copy sort karo, jo agle stage me aata hai.

**Reflection naye idea ko purane se jodta hai: frequency chapter ka count array 101 sambhav marks ko 101 boxes bana deta hai, aur upar se chalaya gaya chalta total, prefix sum jaisa hi traversal pattern, bina kuch sort kiye har rank de deta hai.**
