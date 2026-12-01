## Samasya

**Kaam `i` ko kam se kam `r[i]` strength chahiye aur wo `p[i]` deta hai. Student `j` ki strength `s[j]` hai. Har student zyada se zyada ek kaam karta hai aur har kaam zyada se zyada ek baar hota hai. Sabse bada kul pay print karo. `4 · 10^4` kaam aur `4 · 10^4` students tak.**

```text
Input          Output
4 3            26
1 5 3 4
10 9 4 7
2 5 4
```

Kaam `(need 1, pay 10)`, `(5, 9)`, `(3, 4)` aur `(4, 7)` hain; students ki strength 2, 5 aur 4 hai. Sabse kamzor student, 2, sirf pehla kaam kar sakta hai: 10. Strength 4 wala student need 3 aur 4 wale kaam kar sakta hai, aur behtar wala leta hai, 7. Sabse strong, 5, ab need-3 kaam (pay 4) aur need-5 kaam (pay 9) me se chunta hai: 9. Total `10 + 7 + 9 = 26`.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Hamare paas do groups hain, kaam aur students, aur hum ek niyam ("kaafi strong") ke tahat unhe ek-ek karke milate hain taaki ek sum jitna ho sake utna bada ho. General me matching ek mushkil topic hai. Par yahan niyam ka ek khaas shape hai: zyada strong student wo **sab** kar sakta hai jo kamzor kar sakta hai. Yahi nesting ek simple **greedy** ko chalne deti hai, aur **heap** greedy ko fast banata hai.

> **Note:** Interview me har "workers ko jobs do" wale sawaal par pehle poochho: "kya ek worker kai jobs kar sakta hai, ya ek job share ho sakti hai?", "kya niyam ek threshold (kaafi strong) hai ya kuch aur complex?" aur "kya har worker ko job milni chahiye?". Yahan: har ek ek, threshold, aur nahi. Threshold hi chaabi hai: ye dono taraf sort karne deta hai.

Statement ko uske **key parts** me todte hain:

- Strength `s` wala student kaam `i` theek tab kar sakta hai jab `r[i] ≤ s`.
- **Ek ke badle ek**: student zyada se zyada ek kaam karta hai, aur kaam zyada se zyada ek baar hota hai.
- Kisi ko kaam karna zaroori nahi: students aur kaam bina use ke reh sakte hain.
- Har pay **positive** hai, to student ko koi aisa kaam dena jo wo kar sake, use kuch na dene se kabhi bura nahi.
- Hum sirf **sabse bada kul pay** print karte hain.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge. Teen lists alag-alag aati hain, to sort karte waqt code ko har need ko uske apne pay ke saath rakhna hai:

```python
def best_pay(r, p, s):
    # r[i], p[i]: need and pay of chore i; s[j]: strength of student j
    # return the largest total pay of a one-to-one assignment with r[i] <= s[j]
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne kaam aur students? **Har ek 1 se `4 · 10^4`.**
- Needs, pays aur strengths kitne bade? **1 se `10^5`.**
- Kya ye sorted hain? **Nahi.**
- Kya do kaamon ki need ya pay same ho sakti hai? **Haan.**

### Method ke baare me sawaal

- Kya har assignment try kar sakte hain? **Nahi.** 10 students aur 10 kaam ke bhi millions assignments hain.
- Kya har student, kamzor se upar, saare kaam scan karke apna best free kaam dhoondh sakta hai? **Sahi hai, jaisa hum saabit karenge, par slow**: `n · m = 1.6 · 10^9` checks.
- Kaunsa student pehle chune? **Sabse kamzor.** Jo kuch wo kar sakta hai, baaki bhi kar sakte hain, to agar wo intezaar kare to apna akela mauka kho sakta hai; strong log intezaar karein to kuch nahi khote.
- Sabse kamzor student kya leta hai? **Jo kaam wo kar sake unme sabse zyada pay wala.** Ise exchange argument se safe saabit karenge.
- "Sabse zyada pay wala kaam jo main kar sakun aur abhi free ho" jaldi kaise dhoondhein? **Kaamon ko need se sort karo aur pays ka max-heap rakho.** Jaise-jaise students strong hote hain, zyada kaam mumkin hote hain, to kaam heap me sirf **aate** hain; student top leta hai.

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? `10^5` ke `4 · 10^4` kaam: `4 · 10^9`, `2^31 − 1` se aage. **64 bits.**
- Kya ye 0 ho sakta hai? **Haan**, agar koi student kisi kaam ke liye kaafi strong nahi.

### Kaunsa tool aur kyun

Clue tha "threshold niyam ke tahat items milao, sum maximise karo". Kyunki niyam threshold hai, students **sort** ho sakte hain, aur jo kaam har student kar sakta hai wo strength badhne ke saath **badhta** set banate hain. "Badhte set ka best item, kai baar lo" **max-heap** ka classic istemaal hai. Order (kamzor pehle) aur chunaav (best pay) ek **exchange argument** se aate hain. To tool hai **sorting plus heap, exchange argument ke saath**.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
chores (1, 10), (5, 9);  students 1, 5          ->  19
```

**Kyun ye example?** Agar **sabse strong** student pehle chune, to wo sabse zyada pay wala kaam, 10, leta hai. Phir kamzor student (strength 1) ko kuch nahi milta jo wo kar sake, kyunki need-5 kaam uske liye bahut mushkil hai: total 10. Agar kamzor pehle chune, to wo 10 leta hai, aur strong 9: total 19. Order maayne rakhta hai, aur kamzor ko pehle jaana chahiye.

```text
chores (1, 10), (2, 1);  student 2                 ->  10
```

**Kyun ye example?** Ek mashhoor idea hai "best fit": har student ko wo **sabse mushkil** kaam do jo wo kar sake, taaki aasaan kaam kamzor students ke liye bachein. Yahan akela student dono kaam kar sakta hai. Best fit use need-2 kaam deta hai, jo 1 deta hai, jabki need-1 kaam 10 deta hai. Aasaan kaam bachane ke liye koi kamzor student nahi, aur hota bhi to need ka fit pay ko nazar-andaaz karta hai. Answer `10` hai.

```text
chores (6, 100), (2, 3);  students 1, 3          ->  3
```

**Kyun ye example?** Ye doosra sample hai. Strength 1 wala student kuch nahi kar sakta, aur bas koi kaam nahi leta. Need-6 kaam bahut deta hai, par koi use nahi kar sakta. Answer `3` hai. Jo solution har student ko kaam lene par majboor kare, ya har kaam karwaye, wo yahan toot-ta hai.

```text
40000 chores paying about 10^5 each, enough strong students   ->  about 4 · 10^9
```

**Kyun ye example?** Total `2^31` se aage hai. `int` total ghoom jaata hai.

Jo dikha wo likh lete hain:

- Agar student `a` student `b` se kamzor hai, to har kaam jo `a` kar sakta hai, `b` bhi kar sakta hai.
- To sabse kamzor student sabse seemit hai. Jo wo nahi leta, koi strong ab bhi le sakta hai; jo strong student leta hai, wo sabse kamzor hamesha ke liye kho sakta hai.
- Current student jo kaam kar sakta hai wo `r ≤ s` wale saare kaam hain. Kamzor se strong students ki taraf jaate hue ye set sirf **badhta** hai, pehle liye ja chuke kaamon ko chhod kar.

### Brute force

Pehla sahi idea har assignment try karta hai, student dar student, pehle liye gaye kaamon ke bitmask ke saath:

```python
from functools import lru_cache

def best_pay(r, p, s):
    n, m = len(r), len(s)

    @lru_cache(maxsize=None)
    def best(j, used):
        if j == m:
            return 0
        res = best(j + 1, used)                      # student j does nothing
        for i in range(n):
            if not used >> i & 1 and r[i] <= s[j]:
                res = max(res, p[i] + best(j + 1, used | 1 << i))
        return res

    return best(0, 0)
```

Ye sahi hai, par bitmask ki `2^n` values hain: ye lagbhag 12 kaamon ke liye chalta hai, `4 · 10^4` ke liye nahi.

Ek doosra, kaafi tez wrong turn sahi greedy ko dheere likhna hai: students ko strength se sort karo, aur har ek ko apna best free kaam dhoondhne ke liye **saare kaam scan** karne do. Chunaav sahi hain, par har scan `O(n)` hai, to poora run `O(n · m)` hai, lagbhag `1.6 · 10^9` checks. Ye hamara **wrong turn** hai: greedy sahi hai, par "set ka best dhoondho" har baar shuru se kiya gaya. Seekh: jab candidates ka set sirf badhe, to use heap me rakho aur top lo.

### Optimal

```text
sort chores by need
sort students by strength
heap = empty max-heap of pays; total = 0; i = 0
for each student, weakest first, with strength st:
    while i < n and need[i] <= st:
        push pay[i] into heap; i += 1      # these chores are now possible
    if heap not empty:
        total += pop max from heap          # the best-paying possible chore
return total
```

Har kaam heap me ek baar aata hai aur zyada se zyada ek baar jaata hai, to do sorts ke baad poora loop `O((n + m) log n)` hai. Dhyan do ki heap ko kya **nahi** chahiye: wo kabhi aisa kaam nahi hatata jo namumkin ho gaya, kyunki is problem me koi kaam dobara namumkin nahi hota. Un problems ke mukable ye badi aasaani hai jahan candidates expire hote hain, jinhe lazy deletion chahiye.

"Kamzor pehle, best pay" sahi kyun hai? Ye raha **exchange argument**. Maan lo `w` sabse kamzor student hai, aur `c` sabse zyada pay wala kaam jo wo kar sakta hai (agar wo kuch nahi kar sakta, to wo har plan ke liye bekaar hai, aur hum use skip karte hain). Koi bhi best plan `P` lo.

- Agar `P` `c` kisi ko nahi deta: `w` ke paas jo tha (ya kuch nahi) uski jagah `c` `w` ko do. Pay `p(c) − p(old) ≥ 0` se badalta hai, kyunki `c` best hai jo `w` kar sakta hai. Plan valid rehta hai.
- Agar `P` `c` kisi doosre student `h` ko deta hai: badlo. `h` wo kaam leta hai jo `P` me `w` ke paas tha (agar tha), aur `w` `c` leta hai. `h` kam se kam `w` jitna strong hai, to wo `w` ka purana kaam kar sakta hai. Kul pay same rehta hai.

Dono tarah ek best plan hai jisme `w` `c` karta hai. Ab `w` aur `c` ko hatao aur baaki par argument dohraao: agla sabse kamzor student bache kaamon me se wo best kaam leta hai jo wo kar sake. Heap loop theek yahi karta hai, to loop ka total best total ke barabar hai.

Pehla sample haath se chalaate hain, index 0 se. Need se sorted kaam: `(1, 10)`, `(3, 4)`, `(4, 7)`, `(5, 9)`. Sorted students: `2, 4, 5`.

| student | chores pushed (need ≤ strength) | heap after pushes | taken | total |
|---|---|---|---|---|
| 2 | need 1 (pay 10) | 10 | 10 | 10 |
| 4 | need 3 (pay 4), need 4 (pay 7) | 7 4 | 7 | 17 |
| 5 | need 5 (pay 9) | 9 4 | 9 | 26 |

Need 3 aur pay 4 wala kaam akela bachta hai, aur kisi ko uski kami nahi khalti. Output `26` hai.

Student 4 dekho: wo need-3 aur need-4 dono kaam kar sakta tha, aur zyada pay wala, 7, leta hai. Need-3 kaam heap me rehta hai, aur har zyada strong student ke liye ab bhi mumkin hai. Isi liye strong students ke liye intezaar ki koi keemat nahi.

### Pehle sample par galat orders

Do lalchaane wale galat orders pehle sample par chalaate hain, taaki nuksaan numbers me dikhe.

- **Sabse strong pehle.** Strength 5 wala student har kaam kar sakta hai aur sabse zyada pay, 10 (need 1), leta hai. Strength 4 wala needs 1, 3 aur 4 kar sakta hai; need-1 kaam ja chuka, to wo 7 leta hai. Strength 2 wala sirf need-1 kaam kar sakta hai, jo ja chuka: kuch nahi. Total `10 + 7 = 17`, sahi `26` ke mukable.
- **Need se best fit.** Strength 2 wala sabse mushkil kaam jo wo kar sake leta hai, need 1 (pay 10). Strength 4 need 4 (pay 7) leta hai. Strength 5 need 5 (pay 9) leta hai. Total 26, yahan sahi, kyunki needs aur pays sanyog se mel kha jaate hain. "Trap" tests, jahan aasaan kaam sabse zyada dete hain, ise tod dete hain.

Sabse-strong-pehle order 9 rupaye khota hai kyunki ek strong student ne wo akela kaam "kha liya" jo kamzor kar sakta tha. Exchange argument ka poora idea yahi hai, doosri taraf se dekha hua.

### Pehle sample par exchange argument

Ek valid par kamzor plan lo: strength 2 kuch nahi karta, strength 4 need-3 kaam (pay 4) karta hai, strength 5 need-1 kaam (pay 10) karta hai. Total 14. Ab argument sabse kamzor student, strength 2, par lagao. Wo jo best kaam kar sakta hai wo need 1, pay 10 hai, aur plan use strength 5 ko deta hai. Badlo: strength 2 need 1 leta hai, aur strength 5 wo leta hai jo strength 2 ke paas tha, yaani kuch nahi. Total ab bhi 14 hai, par ab strength 5 free hai. Agla, strength 4: baaki me uska best mumkin kaam need 4, pay 7 hai, jise plan me koi nahi karta; wo need-3 kaam chhod kar use leta hai: total 17. Aakhir me strength 5: baaki me uska best need 5, pay 9 hai, bina use ka: wo use leta hai: total 26. Har step ne plan ko valid rakha aur total kabhi nahi ghataya, aur plan theek greedy answer par khatam hua.

### Heap me kabhi aisa kaam kyun nahi jo current student na kar sake

Kaam heap me sirf tab aate hain jab unki need current strength se `≤` ho. Students badhti strength me aate hain, to har baad ka student kam se kam utna strong hai. Heap ka kaam kisi pehle ke, kamzor student ke liye mumkin tha, to har baad wale ke liye mumkin hai. Heap hamesha theek un kaamon ka set hai jo abhi mumkin hain aur abhi liye nahi gaye. Ye loop ka **invariant** hai, aur ye isliye sach hai kyunki dono lists sorted hain.

### Teesra wrong turn: kaamon ko pay se sort karke kisi ko bhi do

Ek aur greedy kaamon par sabse bade pay se neeche chalta hai aur har ek ko **kisi bhi** free student ko deta hai jo use kar sake. Ye tabhi chalta hai jab wo kaam us **sabse kamzor** free student ko de jo use kar sake; strong student ko dene se wo aise kaam par khatm ho sakta hai jo kamzor bhi kar leta. "Sabse kamzor free student jo kaafi strong ho" niyam aur students ke sorted multiset ke saath ye kaam-pehle greedy bhi sahi aur `O((n + m) log m)` hai. Ye hamare method ki aaine wali tasveer hai. Dono theek hain; student-pehle version ko sirf heap chahiye, jo har language me hai.

### Sweep, tasveer me

Loop strength axis par ek sweep hai, sorted kaamon me ek pointer ke saath. Pehle sample ke liye:

```text
strength axis:  1     2     3     4     5
chores:         c1          c3    c4    c5        (needs 1, 3, 4, 5; pays 10, 4, 7, 9)
students:             S2          S4    S5
heap at S2:     [10]                            -> S2 takes 10
heap at S4:     [4 7]                           -> S4 takes 7
heap at S5:     [4 9]                           -> S5 takes 9, the pay-4 chore is left
```

Pointer sirf aage chalta hai, to saare pushes milakar `n` steps hain, plus heap ka kaam. Har student sirf heap ka top dekhta hai. Ye bahut si "sorted order me events, heap me best candidate" problems ka wahi shape hai, jaise deadline se jobs schedule karna ya badhte budget ke saath projects chunna.

### Greedy kab fail hota

Proof ne ek baat use ki: zyada strong student wo sab kar sakta hai jo kamzor kar sakta hai. Maan lo har kaam ki allowed strengths ki ek **range** hoti, bahut kamzor ya bahut strong hona bekaar. Tab strength 5 shayad wo kaam na kar paata jo strength 2 kar sakta hai, aur exchange argument ka swap step toot jaata: hum kamzor student ka purana kaam strong ko nahi de sakte. Jaise, sirf strengths 1 se 2 ke liye allowed kaam (pay 5) aur 4 se 5 ke liye (pay 9), aur students 2 aur 5 ke saath, order ek alag tarah se maayne rakhta hai, aur laaparwah greedy galat jodiyan bana sakta hai. Seekh: exchange argument par bharosa karne se pehle check karo ki uska har swap ab bhi allowed hai.

## Code likho

Code me plan:

1. `n`, `m`, needs, pays aur strengths padho.
2. Kaamon ko need se sort karo (har need ko uske pay ke saath rakh kar), aur strengths ko.
3. Upar wala heap loop chalao. Har liya gaya pay 64-bit total me jodo.
4. Total print karo.

Har language me kuch details zaroori hain:

- **Sort karte waqt need aur pay saath rakho.** Python `zip(r, p)` sort karta hai; C++ pairs sort karta hai; Java aur C `need · 2^20 + pay` ko ek `long` me pack karte hain, kyunki pays `2^20` se neeche hain, to numbers ka ek sort need se order karta hai. JavaScript indices ko need se sort karta hai.
- **Max-heap**: C++ me `priority_queue<int>` pehle se ek hai; Java `Collections.reverseOrder()` use karta hai; Python `heapq` me pays negate karta hai; C aur JavaScript ek chhota heap likhte hain.
- **"Kaafi strong" ke liye `<=`**: jis student ki strength theek need ke barabar hai wo kaam kar sakta hai.
- **Khaali heap wala student bas kuch nahi karta.** Koi special case nahi chahiye.
- **64-bit total**: `long long`, `long`; Python aur JavaScript yahan exact hain.

### Har student ya to top leta hai ya kuch nahi, kyun

Kya kabhi kisi student ko apna mumkin kaam chhod kar kisi aur ke liye bachana madad karega? Nahi: heap ka har kaam har baad ke student ke liye mumkin hai, to agar baad wala student wo kaam chahta, exchange argument dikhata hai ki wo bina nuksaan ke koi doosra le sakta hai. Aur pays positive hain, to kuch lena kuch na lene se kabhi bura nahi. Isi liye loop me "skip" ka option nahi.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chores-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Ek kaam, ek kaafi strong student: kaam ka pay, baaki values jo bhi hon.
- Ek kaam, ek student jo bahut kamzor hai: `0`.
- Har student har kaam ke liye kaafi strong: `min(n, m)` best pays ka sum.
- Har kaam har student ke liye bahut mushkil: `0`.

### Doosra hand run: doosra sample

Kaam `(6, 100)` aur `(2, 3)`, students `1` aur `3`. Sorted kaam: `(2, 3)`, `(6, 100)`. Sorted students: `1, 3`.

| student | chores pushed | heap after pushes | taken | total |
|---|---|---|---|---|
| 1 | none (need 2 > 1) | empty | nothing | 0 |
| 3 | need 2 (pay 3) | 3 | 3 | 3 |

Need-6 kaam kabhi heap me nahi aata: koi kaafi strong nahi. Output `3` hai. 100 ka bada pay bhatkaata hai; jo solution kaamon ko pay se sort kare aur strength check karna bhool jaaye wo use kisi ko dene ki koshish karega.

### Code ko khud test karna

1. Dono samples chalao.
2. Bitmask brute force likho aur use apne heap code se 7 tak kaam aur 5 students, 20 tak values, wale kuch sau random tests par compare karo.
3. Ek "trap" mode use karo jahan aasaan kaam bahut dete hain aur mushkil kaam thoda: ye sabse-strong-pehle aur best-fit dono ko ek saath pakadta hai. Ek aisa mode jodo jahan zyaadatar students zyaadatar kaamon ke liye kamzor hon, taaki student aane par heap aksar khaali ho.
4. `4 · 10^4` kaam aur students aur `10^5` ke paas pays wala ek bada test banao: ye speed aur 64-bit total check karta hai.

### Kitna fast kaafi hai?

| Method | Work for `n = m = 4 · 10^4` | Time |
|---|---|---|
| har assignment | anginat | kabhi nahi |
| sahi greedy, saare kaam scan | lagbhag `1.6 · 10^9` | seconds |
| sort aur ek heap | lagbhag `4 · 10^4 · 16` heap steps | kuch ms |

### Contest me clue padhna

Kahani workers aur jobs, buses aur passengers, ya chaabiyon aur taalon ki ho sakti hai. Jo sanket same rehte hain: **ek ke badle ek mile do groups**, ek **threshold niyam** (bada wo sab kar sakta hai jo chhota), aur **maximise karne ko ek sum**. Jab ye dikhein, dono groups sort karo, sabse seemit taraf se chalo, aur candidates heap me rakho. Agar niyam threshold nahi (jaise, job ko strength do values ke **beech** chahiye), to nesting chali jaati hai, aur greedy fail ho sakta hai; tab alag argument ya matching algorithm dhoondho.

### Time aur space

Time complexity **`O(n log n + m log m)`** hai: do sorts, phir har kaam zyada se zyada ek baar push aur pop. Sorted kaamon aur heap ke liye extra space **`O(n)`** hai.

Scanning greedy `O(n · m)` hai.

### Observations

- **Threshold nesting banate hain.** Jab "zyada strong" ka matlab "wo sab jo kamzor kar sakta hai, aur zyada", to sabse kamzor ke paas sabse kam options hain aur use pehle chunna chahiye.
- **Badhte set ka best ek heap hai.** Strength badhne par candidates aate hain aur kabhi dobara namumkin nahi hote.
- **Exchange arguments chunaav ko sahi thehraate hain.** Greedy ka chunaav kisi best plan me swap karo aur dikhao ki total nahi girta.
- **Positive pays matlab koi skipping nahi.** Agar pays negative ya zero ho sakte, to "kuch mat lo" ko bhi dekhna padta.
- **Exchange argument ka har swap check karo.** Proof utna hi mazboot hai jitna uska sabse kamzor swap; yahan har swap "zyada strong student kamzor wale ka kaam kar sakta hai" par tika hai.

### Aam galtiyan

- **Sabse strong student pehle.** Wo ek aasaan, achha pay wala kaam leta hai jo sirf kamzor student use kar sakta tha.
- **Need se best fit**, pay ko nazar-andaaz karke.
- "Kaafi strong" ke liye **`<=` ki jagah `<`**.
- Sort karte waqt **need aur pay ko saath rakhna bhoolna**.
- **`int` total**: lagbhag `4 · 10^9` `2^31` paar karta hai.
- **Har student ke liye saare kaam scan karna**: sahi chunaav, par `O(n · m)`.

### Test kiye gaye edge cases

- Ek kaam aur ek student, kaafi strong aur nahi.
- Har cheez ke liye kamzor students; sabke liye mushkil kaam.
- Bahut si barabar needs, pays aur strengths.
- Zyada pay wale aasaan kaam aur kam pay wale mushkil kaam (trap).
- `10^5` ke paas pays ke saath `4 · 10^4` kaam aur students.

### Interview follow-ups

- **"Ek student `c` kaam tak kar sakta hai."** Har student ko `c` copies maano; wahi loop chalta hai, har student par `c` baar tak pop karke.
- **"Har kaam ki ek maximum strength bhi hai (bahut strong cheezein tod deta hai)."** Nesting chali jaati hai; upper bound se sort karo aur students ke multiset ke saath kaam-pehle greedy use karo, ya matching algorithm par jao.
- **"Print karo kaun student kaunsa kaam karta hai."** Heap me `(pay, chore id)` push karo, aur jab student use pop kare to jodi record karo. Students ke original numbers bhi rakho, kyunki sort unhe hilata hai.
- **"Pay maximise karne ki jagah bina hue kaamon ki ginti kam karo."** Tab saare pays 1 maano, aur heap se koi bhi kaam lene wala wahi loop chalta hai; aur bhi aasaan, sorted needs aur sorted strengths ka two-pointer match ginti de deta hai.
- **"Din bhar naye kaam aur naye students aate hain, aur har aamad ke baad best total print karna hai."** Ab aamad ka order sorted nahi, aur static greedy kaafi nahi; ye online matching problem hai, aur achha jawab ye kehta hai aur pehle kadam ke roop me har aamad par `O((n + m) log n)` me dobara nikaalne ka offer deta hai.
- **"Pays negative ho sakte hain."** Tab `≤ 0` pay wala kaam kabhi push mat karo: use lena sirf total ghatata hai.

**Reflection: jab zyada strong worker wo sab kar sake jo kamzor kar sakta hai, sabse kamzor ko pehle chunne do aur wo best job lene do jo wo kar sake; mumkin ho chuki jobs ka heap har chunaav ko `O(log n)` ka banata hai.**
