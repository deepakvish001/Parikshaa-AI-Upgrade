## Samasya

**Do counters ek samay me ek order pack karte hain. Har aane wala customer us counter par judta hai jahan kam log hain (tie `A` ko), aur aane ke minute par khatam karne wale log ja chuke hain. Har customer ka counter aur khatam hone ka minute print karo.**

```text
Input    Output
5        A 4
0 4      B 4
1 3      A 9
2 5      B 6
4 2      B 7
6 1
```

Teesre customer ko har counter par ek insaan milta hai, to tie use `A` par bhejta hai, jahan wo minute 4 tak rukta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har simulation me sabse zaroori sawaal **ties** ke baare me hote hain: ek hi pal me do cheezein, aur do choices jo barabar dikhti hain. Ye statement dono ka jawab deta hai, aur wahi jawab output tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- **Do lines** hain, aur har line **pehle aao, pehle pao** se chalti hai. Matlab do queues.
- Customer counter par logon ko ginta hai, **jiska order pack ho raha hai use bhi**.
- **Kam log** jeet-te hain; **barabar** ho to `A`.
- Jis insaan ki packing minute `a` par khatam hoti hai, wo minute `a` par **ja chuka hai**.
- Ek hi minute ke customers **ek ke baad ek**, input ke kram me chunte hain.
- Packing `max(arrival, previous finish at that counter)` par shuru hoti hai.
- Hum counter aur **khatam hone ka minute** print karte hain, jo `2^31` se bahut aage ja sakta hai.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
queue<long long> qa, qb;   // finish times of the people at A and at B

int pickCounter(long long a);                           // 0 for A, 1 for B
long long joinCounter(int c, long long a, long long s); // returns the finish time
```

Har line abhi nahi pata. Par ye pata hai ki hamare program me counter kya hai: finish times ki ek queue. Queue ka front wo insaan hai jiska kaam chal raha hai, back wo aakhri insaan hai jo juda.

### Input ke baare me sawaal

- Kya customers aane ke kram me sorted hain? **Haan**, aane ke time kabhi kam nahi hote.
- Kya do customers ek hi minute par aa sakte hain? **Haan**, aur wo input ke kram me chunte hain.
- Kya customer khaali shop me aa sakta hai? **Haan.** Tab ye tie hai, `0` log banaam `0`, aur wo `A` par jaata hai.
- Numbers kitne bade hain? `a` aur `s` **`10^9` tak**, aur `30000` tak customers.

### Output ke baare me sawaal

- Hum kya print karte hain? **Counter ka letter aur khatam hone ka minute**, har customer ke liye ek line, input ke kram me.
- Kya khatam hone ka minute `2147483647` paar kar sakta hai? **Haan.** Ek hi counter par `s = 10^9` wale teen customers hi `3 · 10^9` tak pahunch jaate hain. `long long` / `long` lo.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0 10, 0 10, 0 10, 0 10   ->  A 10, B 10, A 20, B 20
```

**Kyun ye example?** Sab ek saath aate hain. Pehla `A` par jaata hai (0 aur 0 par tie), doosra `B` par (1 banaam 0), teesra `A` par (1 aur 1 par tie), aur aise hi aage. Ye tie ka niyam aur "ek-ek karke chuno" dikhata hai.

```text
0 2, 2 2   ->  A 2, A 4
```

**Kyun ye example?** Pehla insaan minute 2 par khatam karta hai, theek jab doosra aata hai. Niyam ke hisaab se pehla ja chuka hai, to `A` par 0 log hain aur tie doosre ko phir `A` par bhejta hai. Agar hum pehle insaan ko ab bhi wahin ginte, to doosra `B` par jaata aur 4 par hi khatam karta, par galat counter par.

```text
0 1, 0 100, 1 1   ->  A 1, B 100, A 2
```

**Kyun ye example?** Minute 1 par `A` phir khaali hai jabki `B` ab bhi busy hai. Line ki lambai samay ke saath badalti hai, to hume har aane par use update karna hai, sirf ye ginna kaafi nahi ki kitne jude.

Haath se chalane ke liye hum pehla sample lenge: usme khaali shop, ek tie, ek hi minute par jaate do log, aur theek aane ke samay jaata ek insaan hai.

Kuch observations:

- Ek line me log **usi kram me khatam karte hain jisme jude**, kyunki counter unhe ek-ek karke sambhalta hai. To sabse pehla finish time hamesha queue ke **front** par hota hai.
- Matlab "minute `a` tak kaun ja chuka?" ka jawab front se pop karke milta hai jab tak front ka finish time `a` se zyada na ho. Beech me dekhne ki kabhi zaroorat nahi.
- Naye customer ka start time sirf us counter ke **aakhri** insaan par nirbhar hai, queue ke back par.

### Queue kyun, sirf logon ka counter kyun nahi?

Pehla idea do numbers rakhna hai, "`A` par log" aur "`B` par log", koi jude to 1 jodo aur koi jaaye to 1 ghatao. Judna aasaan hai. Par koi **kab** jaata hai? Ye jaanne ke liye hume har insaan ka finish time pata hona chahiye, aur wo kis kram me khatam karte hain. Queue theek yahi rakhti hai: finish times, us kram me jisme log jaayenge. Queue ka size phir logon ki ginti hai, muft me.

Ek wajah ye bhi hai ki queue kaafi hai aur sort karne ki zaroorat nahi. Ek counter par finish times sirf badhte hain: har naya insaan pichhle finish par ya uske baad shuru karta hai aur kam se kam 1 minute leta hai. To ek queue me finish times front se back tak badhte kram me hain, aur "minute `a` tak khatam kar chuke sab" hamesha **front** par ek block hai. Queue ye block front se `pop` karke deti hai.

### Brute force

Sabse seedha idea: har naye customer ke liye har pehle wale customer ko dekho.

```python
people = [0, 0]
last = [0, 0]
for c, f in done:          # every earlier customer: counter and finish
    if f > a:
        people[c] += 1     # still in the shop at minute a
    last[c] = max(last[c], f)
c = 0 if people[0] <= people[1] else 1
finish = max(a, last[c]) + s
```

Ye sahi hai, aur niyam jaanchne ka achcha tareeka hai: "ab bhi shop me" theek "finish time `a` ke baad" hai. Par har customer saare pehle wale customers scan karta hai, to total `O(n^2)` hai: `30000` customers ke saath lagbhag `4.5 · 10^8` steps. Python me bahut dheema, aur kahin bhi bekaar.

### Optimal

Jo log **ab bhi shop me** hain unhe do queues, `qa` aur `qb`, me unke finish times ki tarah rakho.

- **`pickCounter(a)`**: har queue ke liye, jab tak wo khaali nahi aur uska front finish time `≤ a` hai, front pop karo. Wo log ja chuke. Phir `0` lautao agar `qa` me `qb` se **zyada nahi** log hain, warna `1`.
- **`joinCounter(c, a, s)`**: `q` chuni hui queue ho. Start `a` hai agar `q` khaali hai, warna `max(a, back of q)`. Finish `start + s` hai. Use back par push karo aur lautao.

```python
def pick_counter(a):
    for q in (qa, qb):
        while q and q[0] <= a:
            q.popleft()
    return 0 if len(qa) <= len(qb) else 1


def join_counter(c, a, s):
    q = qa if c == 0 else qb
    start = max(a, q[-1]) if q else a
    finish = start + s
    q.append(finish)
    return finish
```

`start = max(a, back)` sahi kyun hai? Back us line ke aakhri insaan ka finish time hai. Hamara customer us insaan ke khatam hone ke baad hi shuru kar sakta hai, aur aane se pehle nahi. Agar line khaali hai, to aage koi nahi, aur start bas `a` hai.

Chalo pehle sample par haath se chalate hain, index 0 se:

```text
i  a  s   leave (pop fronts <= a)   qa      qb      choose   start  finish
0  0  4   -                          []      []      A (0<=0)  0      4
1  1  3   -                          [4]     []      B (1>0)   1      4
2  2  5   -                          [4]     [4]     A (1<=1)  4      9
3  4  2   pop 4 from qa, 4 from qb   [9]     []      B (1>0)   4      6
4  6  1   pop 6 from qb              [9]     []      B (1>0)   6      7
```

Minute 4 par do log ek hi pal me khatam karte hain aur customer 3 ke dekhne se pehle chale jaate hain. Minute 6 par `B` wala insaan theek customer 4 ke aane par khatam karta hai; niyam ke hisaab se wo ja chuka, to `B` khaali hai aur customer 4 turant shuru karta hai. Output `A 4`, `B 4`, `A 9`, `B 6`, `B 7` hai, jaisa expected.

> **Note:** Ek minute ke andar ka kram yahan teen baar maayne rakhta hai: minute `a` par khatam karne wale **pehle** jaate hain, phir minute `a` ke customers **ek-ek karke** chunte hain. Aise niyam code ki us line ke paas comment me likho jo unhe karti hai. Is code me pop loop ka `<= a` pehla niyam hai, aur customers ko ek simple loop me sambhalna doosra.

Ab doosra sample: minute `1000000000` par teen customers, har ek ko `1000000000` chahiye. Pehla `A` par jaata hai aur `2000000000` par khatam karta hai. Doosra `B` par jaata hai (1 banaam 0) aur wo bhi `2000000000` par khatam karta hai. Teesra 1 aur 1 dekhta hai, tie, `A` par jaata hai, `2000000000` par shuru karke `3000000000` par khatam karta hai. Ye value 32-bit `int` me nahi aati, jiski sabse badi value `2147483647` hai.

### Events me socho

Poore run ko time ke kram me events ki list ki tarah dekhna madad karta hai. Har customer do events laata hai: minute `a` par **aana** aur apne finish minute par **jaana**. Hamare niyam kehte hain ki ek minute par saare jaane wale events saare aane wale events se pehle aate hain, aur aane wale events input ke kram me. Hum ye list kabhi nahi banate, par hamara code theek isi ko follow karta hai:

1. Ek naya customer minute `a` par aata hai.
2. Kuch bhi aur karne se pehle hum har wo jaane wala event sambhalte hain jiska time `≤ a` hai aur jo abhi tak nahi sambhala. Wo queues ke fronts hain.
3. Phir customer chunta hai aur ek queue ke back par bhavishya ka jaane wala event ban jaata hai.

Kyunki aane ke time sorted aate hain, hume kabhi samay me peeche nahi jaana padta. Jo jaane wala event abhi tak nahi sambhala, uska time hamesha abhi ke aane se bada hai. Ye lesson ki "agle event par koodo" wali aadat hai: hum kabhi minute-minute nahi chalte, jo `10^9` tak ke time ke saath namumkin hota.

Ek galat mod jo dekhne layak hai: "insaan apne finish minute tak shop me hai, to sirf tab pop karo jab finish `a` se **pehle** ho".

```python
while q and q[0] < a:      # wrong here: someone finishing at minute a is still counted
    q.popleft()
```

Pehle sample par minute 4 par 4 par khatam karne wale dono log ab bhi gine jaate. Tab `A` par 2 log aur `B` par 1, aur customer 3 `B` par jaata, jo sanyog se ab bhi sahi counter hai. Par minute 6 par `B` ka 6 par khatam karne wala insaan ginti me reh jaata hai: `A` par 1 aur `B` par 1, tie customer 4 ko `A` par bhejta hai, aur wo 7 ki jagah 10 par khatam karta hai. **Seekh: ek character, `<` banaam `<=`, statement ka poora niyam hai. Tie ke niyam padho aur unhe aise example se jaancho jisme do events ek hi minute par aate hain.**

Doosra galat mod: counter chunte waqt `<` se compare karna, `0 if len(qa) < len(qb) else 1`. Tab har tie `B` ko jaata hai, bilkul pehle customer se shuru karke, jise dono counters khaali milte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum `<= a` se pop karte hain, taaki aane ke minute par khatam karne wala ja chuka ho? Haan.
- Kya compare karne se pehle hum **dono** queues se pop karte hain? Haan, loop `qa` aur `qb` dono par chalta hai.
- Kya tie `A` ko jaata hai? Haan, comparison me `<=`.
- Kya start `max(a, back)` hai aur queue khaali ho to sirf `a`? Haan.
- Kya time 64-bit hain? Haan: C++ aur C me `long long`, Java me `long`. JavaScript me time `2^53` se neeche rehte hain, to saade numbers exact hain.
- Kya customers input ke kram me sambhale jaate hain? Haan, ek saada loop.

C aur JavaScript me hum har queue ek array par `head` index ke saath banate hain. Har customer theek ek baar judta hai, to har counter ke liye `n` cells ka array kaafi hai, aur pop bas `head++` hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har aane par khatam ho chuke log pehle fronts se jaate hain, phir customer chhoti line me judta hai aur use finish time milta hai.

[[visual:mithai-counters-dry-run]]

### Time complexity kya hai?

Har customer **ek baar push** hota hai, ek queue me, aur **zyada se zyada ek baar pop**. Pop loops ek aane par kai logon ko pop kar sakte hain, par poore run me wo kul milakar zyada se zyada `n` log pop karte hain. To poora simulation `O(n)` hai: Time complexity linear hai, sabse bade test ke liye lagbhag `60000` queue steps, brute force ke `4.5 · 10^8` ke muqable.

Is tarah ka tark, "loop ke andar loop, par har item kul milakar ek baar chhua jaata hai", **amortized** ginti hai. Tumne ise lesson ki two-stack queue me dekha, aur ise aage kai baar dekhoge.

### Space complexity kya hai?

Dono queues milkar zyada se zyada `n` finish times rakhti hain: `O(n)`.

### Dilchasp observations

- Hum "`A` par kitne log hain" ko alag number ki tarah kabhi nahi rakhte. Queue ka size **hi** wo number hai, aur wo hamesha sahi hai kyunki dekhne se pehle khatam ho chuke log pop ho jaate hain.
- Counter ki queue ka front hamesha wo insaan hai jo pehle khatam karta hai. Isiliye sirf front se pop karna kaafi hai. Agar counter logon ko kisi bhi kram me sambhal sakta, to hume alag structure chahiye hota.
- Chunne ka niyam sirf logon ki ginti dekhta hai, unke orders kitne lambe hain ye nahi. To customer ek chhoti line me ek bahut bade order ke peeche jud sakta hai aur lambi line chunne se baad me khatam kar sakta hai. Statement yahi niyam maangta hai, to hum ise follow karte hain, tab bhi jab ye customer ke liye sabse samajhdaar choice nahi.
- Tie ke niyam sajaavat nahi hain. Hamare tests me bahut se aane theek us minute par hain jab koi khatam karta hai, aur ek hi minute par customers ke kai jhund hain.
- Intezaar ka time jodna aasaan hai: wo `start - a` hai. Dukaan ka maalik din ka sabse lamba intezaar pooch sakta hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `0 2` phir `2 2`: doosra `A` par jaaye aur 4 par khatam kare.
- Minute 0 par chaar customers: counters `A`, `B`, `A`, `B` hone chahiye.
- `1000000000 1000000000` teen baar: teesra `3000000000` print kare, negative number nahi.
- Lambe gap ke baad ek customer, jab dono counters khaali hain: `A`, aur finish `a + s`.

### Brute force par doosri nazar

Tez hal milne ke baad bhi brute force kaam ka hai. Wo queues bilkul use nahi karta: wo niyam seedha statement se padhta hai, "insaan minute `a` par shop me hai jab uska finish `a` ke baad hai". Agar tez hal aur brute force kuch sau random chhote tests par same lines print karte hain, to tum apne pop loop aur tie niyam par bharosa kar sakte ho. Hamare tests bhi aise hi bane: brute force har chhote test par chalta hai aur reference se milna chahiye.

### Aam galtiyan

- `<= a` ki jagah `< a` se pop karna.
- Comparison me `<` ki wajah se tie ka `B` ko jaana.
- Sirf chune gaye counter ki queue se pop karna, jisse doosri line asal se lambi dikhti hai.
- Packing `back` par shuru karna tab bhi jab customer `back` ke baad aata hai: start `max(a, back)` hona chahiye.
- `int` finish times, jo `2147483647` ke baad ghoom jaate hain.
- Counter par ab tak jude saare customers ginna, sirf wahan maujood logon ki jagah.

### Hamare tests kaunse edge cases jaanchte hain

Ek akela customer, jhund jisme sab ek hi minute par aate hain, theek us minute par aana jab koi khatam karta hai (ek saath do log bhi), lambe gap ke baad khaali shop, ek counter khaali jabki doosra busy, `10^13` se upar ke finish times wale sabse bade time, aur `30000` customers.

### Interview follow-ups

- "Do nahi, `k` counters hain." `k` queues rakho. Chunne ke liye sabse kam logon aur sabse chhote index wala counter chahiye; chhote `k` ke saath counters par ek loop theek hai.
- "Agar intezaar `w` minute se lamba ho to customer line chhod deta hai." Push se pehle `start - a` nikaalo; agar bahut lamba hai, to push mat karo.
- "Customers wo counter chunte hain jahan wo **pehle khatam** karenge, kam logon wala nahi." Tab choice har queue ke back par nirbhar hai: dono counters ke liye `max(a, back)` compare karo. Kaun ja chuka ye jaanne ke liye queues ab bhi chahiye.
- "Din ke ant me har counter ke busy minutes print karo." Chune gaye counter ke total me `s` jodo.

**Seekh: simulation kuch queues aur ties ke exact niyam hain. Dekhne se pehle khatam ho chuke ko pop karo, wahi sign use karo jo statement maangta hai, aur har customer ek push aur ek pop ka kharch hai.**
