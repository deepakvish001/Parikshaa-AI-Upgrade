## Samasya

**Runner `i` `v[i]` km daudta hai aur baton runner `next[i]` ko deta hai; `0` ka matlab race khatam. Runner 1 se shuru karke chain ke total km print karo. Ise ek recursive function `relayTotal(i)` se likho, aur use `10^5` runners ki chain par bhi zinda rakho.**

```text
Input          Output
5              18
4 2 7 1 5
3 0 5 0 2
```

Runner 1 baton 3 ko deta hai, runner 3 5 ko, runner 5 2 ko, aur runner 2 0 ko. To chain `1 → 3 → 5 → 2` hai, aur total `4 + 7 + 5 + 2 = 18` hai. Runner 4 ko baton kabhi nahi milta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har recursion ke liye ek sawaal hamesha poochhne layak hai: "calls kitni gehri ja sakti hain?" Yahan iska jawab wo code badal deta hai jo tumhe likhna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Runners **1 se** numbered hain. Number `0` runner nahi hai; wo **ant ka nishaan** hai.
- Race hamesha **runner 1 se shuru** hoti hai.
- Hum `next` follow karte hain jab tak 0 na aaye, aur **har us runner ke km jodte hain jisse guzarte hain, aakhri ko milakar**.
- Kuch runners chain par nahi hain. Unhe nahi jodna.
- Koi loop nahi hai, to chalna hamesha khatam hota hai.
- `relayTotal` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long relayTotal(int i) {
    // base case: i == 0, the race has ended
    // recursive case: this runner's kms, plus the total of the rest of the chain
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek runner number leta hai, km ka total lautata hai, aur agle runner par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab `next[1]` 0 hai aur jawab `v[1]` hai.
- Kya runner 1 chain par akela runner ho sakta hai, chahe `n` bada ho? **Haan**, jab `next[1] = 0`.
- Kya koi runner khud ko point kar sakta hai? **Nahi.** Kya baton loop me ghoom sakta hai? **Nahi.**
- Ek km value kitni badi hai? **10^9 tak.** Wo `int` me aa jaati hai.
- Total kitna bada hai? **`10^5 · 10^9 = 10^14` tak.** Ye `int` me **nahi** aata, jiski seema `2147483647` hai.

### Recursion ke baare me sawaal

- Ek jawab ke liye kitni calls chahiye? **Chain ke har runner ke liye ek, plus ant wale 0 ke liye ek.**
- Chain kitni lambi ho sakti hai? **Saare `10^5` runners.** To recursion **100001 calls gehri** ho sakti hai.
- Kya ye mushkil hai? **Language par nirbhar hai.** Neeche hum ise naapenge.

> **Note:** Ab tak tumhari zyaadatar recursions uthli thi: 10-digit number ka digit sum 11 calls gehra hota hai. Yahan depth input ki lambai hai. Yahi wo pal hai jab rukkar stack ke baare me sochna hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1, v = [7], next = [0]   ->  7
```

**Kyun ye example?** Ye sabse chhoti race hai. Runner 1 hi aakhri runner hai, aur uske 7 km phir bhi ginte hain. Jo bhi niyam use jodne se pehle "agla runner 0 ho to ruk jao" kehta hai, wo yahan galat hota hai.

```text
n = 5, v = [4, 2, 7, 1, 5], next = [3, 0, 5, 0, 2]   ->  18
```

**Kyun ye example?** Chain idhar-udhar koodti hai (`1 → 3 → 5 → 2`), runner 4 ko chhodti hai, aur runner 2 par khatam hoti hai. Ye pehla sample hai, aur ise hum haath se chalaayenge.

```text
n = 3, v = [10^9, 10^9, 10^9], next = [2, 3, 0]   ->  3000000000
```

**Kyun ye example?** Har value `int` me aati hai, par total nahi. Ye doosra sample hai, aur ye overflow pakadta hai.

Kuch observations:

- Runner `i` se baaki race **wahi kism ki race** hai: bas 1 ki jagah `next[i]` se shuru hoti hai. To `i` se total `v[i]` plus `next[i]` se total hai.
- Ant ka nishaan 0 ek perfect **base case** hai: "runner 0" se daudne ko kuch nahi bacha, to uska total 0 hai.
- Chain ka har runner **theek ek baar** aata hai, to kaam chain ki lambai jitna hai.

### Brute force

Sabse seedha idea ek `while` loop hai jo chain par chalta hai:

```python
total = 0
i = 1
while i != 0:
    total += v[i]
    i = nxt[i]
```

Ye sahi hai, aur ise koi stack nahi chahiye. Iski condition `i != 0` theek wahi base case hai jo hume chahiye. Iska time `O(L)` hai, jahan `L` chain ki lambai hai. To ye samasya speed ke baare me nahi hai. Ye recursion likhne **aur use `10^5` depth par zinda rakhne** ke baare me hai.

### Optimal

Chalo **leap of faith** lagaate hain. Maan lo `relayTotal(next[i])` pehle se agle runner se ant tak ka total lautata hai. To runner `i` se total uske apne km plus wo hai.

- **Base case:** `i == 0`. 0 lautao.
- **Recursive case:** `v[i] + relayTotal(next[i])` lautao.

```python
def relay_total(i):
    if i == 0:
        return 0
    return v[i] + relay_total(nxt[i])
```

Chalo ise pehle sample par haath se chalaate hain, upar wali call se shuru karke, aur stack frames ki list banaate hain:

```text
relayTotal(1)  here = 4, waits for relayTotal(3)
  relayTotal(3)  here = 7, waits for relayTotal(5)
    relayTotal(5)  here = 5, waits for relayTotal(2)
      relayTotal(2)  here = 2, waits for relayTotal(0)
        relayTotal(0)  base case, returns 0
      relayTotal(2)  returns 2 + 0 = 2
    relayTotal(5)  returns 5 + 2 = 7
  relayTotal(3)  returns 7 + 7 = 14
relayTotal(1)  returns 4 + 14 = 18
```

Chaar runners ki chain ke liye paanch frames. Us pal ko dekho jab `relayTotal(0)` chalta hai: **paanch frames ek saath zinda hain**, har ek apne neeche wale ka intezaar kar raha hai. Yahi recursion ki depth hai. `10^5` runners ki chain me sabse gehre pal par `100001` frames zinda hote hain.

Iska recursion tree shaakhaon wala tree nahi hai. Har call theek ek call karti hai, to tree ek hi **calls ki chain** hai, runners ki chain jitni lambi. Calls sasti hain; mehngi hai **depth**.

#### Stack frame me kya hota hai

Har call ko ek **stack frame** milta hai: call stack par memory ka ek chhota block. Usme argument `i`, `here` jaisi local values, aur return address hota hai, yaani caller me wo jagah jahan ye call lautne par program aage chalta hai. Frame tab tak zinda rehta hai jab tak uski call lautti nahi. To recursion ko ek saath jitni memory chahiye wo (zinda frames ki ginti) × (ek frame ka size) hai.

Stack asimit nahi hai. Ye memory ka ek tay block hai jo system har thread ko deta hai. Jab frames nahi samaate, program crash hota hai: C++ ko segmentation fault milta hai, Java `StackOverflowError` phenkta hai, Python `RecursionError` uthata hai. Chalo dekhte hain har language kitna deti hai.

#### C++: naap kar dekho

Humne apna C++ reference bina optimisation (`-O0`) ke compile kiya aur machine code dekha: `relayTotal` ka ek frame 64 bytes leta hai. To `10^5` frames ko lagbhag `6.4` MB chahiye. Phir humne ise `10^5` runners ki chain par alag-alag stack seemaon ke saath chalaya, shell command `ulimit -s` se:

```text
ulimit -s 8192   (8 MB)   ->  prints the right total
ulimit -s 7168   (7 MB)   ->  prints the right total
ulimit -s 6144   (6 MB)   ->  Segmentation fault
```

To aam 8 MB stack kaafi hai, thodi jagah bachakar. `-O2` me compiler ko is recursion ko loop banane ki chhoot bhi hai, par **is par bharosa mat karo**: bada frame (zyada local variables, andar ek array) nahi samaayega. Andaaze ka niyam: **C++ me 8 MB par lagbhag `10^5` chhote frames theek hain; isse zyada ki kabhi planning mat karo.**

#### Java: bade stack wala thread

Java har thread ko uska apna stack deta hai, aur main thread ko aksar chhota milta hai. Humne naapa: default 1 MB stack par `10000` calls gehri recursion chali, aur `20000` calls gehri ne `StackOverflowError` phenka. Hamara runner Java ko bade stack ke saath chalata hai, par zyaadatar judges nahi. To Java reference us par nirbhar nahi hai. Wo **apna thread apne bade stack ke saath** banata hai:

```java
Thread worker = new Thread(null, () -> {
    try {
        solve();
    } catch (IOException e) {
        throw new UncheckedIOException(e);
    }
}, "main", 1 << 27);
worker.start();
worker.join();
```

Chalo is line ko shabd-dar-shabd padhte hain:

- `new Thread(...)` ek naya thread banata hai, usi program ke andar kaam ki ek doosri line. Ye abhi chalta nahi.
- `null` **thread group** hai. `null` ka matlab "current thread wala group hi". Hume groups nahi chahiye.
- `() -> { ... }` **kaam** hai: ek lambda, bina naam ka chhota function. Iske andar hum `solve()` bulaate hain, jo input padhta hai, `relayTotal(1)` bulata hai aur print karta hai. `solve()` `IOException` phenk sakta hai, aur is kism ka lambda use phenk nahi sakta, to hum use ek unchecked exception me lapet dete hain.
- `"main"` bas thread ka **naam** hai. Ye error messages me dikhta hai.
- `1 << 27` bytes me **stack size** hai: `2^27 = 134217728`, yaani 128 MB. Ye `10^5` frames ki zaroorat se kahin zyada hai.
- `worker.start()` naya thread shuru karta hai, aur wo bade stack ke saath `solve()` chalata hai.
- `worker.join()` main thread ko worker ke khatam hone tak **intezaar** karwata hai. Iske bina `main` turant khatam ho jaata, aur program output print hone se pehle band ho sakta tha.

> **Note:** Stack size sirf ek guzarish hai; system use round kar sakta hai. Par har aam judge par `1 << 27` aisa stack deta hai jo `10^5` frames se kahin zyada rakhta hai. Line ko bilkul waise hi copy karo; chaaron arguments ka kram maayne rakhta hai.

#### Python: limit aur thread

Python apni calls ginta hai aur **recursion limit** par ruk jaata hai, jo default me 1000 hai. Lagbhag `1000` runners ki chain hi `RecursionError` utha deti hai, memory khatam hone se bahut pehle. To reference do kaam karta hai:

```python
sys.setrecursionlimit(300000)
threading.stack_size(1 << 26)
```

- `sys.setrecursionlimit(300000)` ginti ki limit ko `100001` se kaafi upar kar deta hai.
- `threading.stack_size(1 << 26)` kehta hai ki **is line ke baad bane threads** ko 64 MB stack mile. Phir reference `main` ko aise thread me chalata hai aur `start()` aur `join()` se uska intezaar karta hai, bilkul Java ki tarah.

Thread bhi kyun? Purane Python versions me har Python call thread ka C stack bhi use karti hai, aur sirf limit badhaane wali gehri recursion error uthane ki jagah poore interpreter ko crash kar sakti hai. Naye versions har Python call par bahut kam C stack lete hain, par thread ka koi kharch nahi aur ye code ko har jagah surakshit rakhta hai. Hamara Python reference **dono ilaajon ke saath recursive** hai. Doosra raasta brute force wala loop likhna hai; wo bhi utna hi sahi hai.

#### C aur JavaScript: loop

C ka stack C++ jaisa 8 MB hai, to recursion samaa jaati. Node.js ka default stack bahut chhota hai. Dono ke liye references loop use karte hain, aur ek comment batata hai kyun. Ye ek asli hunar hai: **jab depth input size ke barabar ho, to iterative rewrite hamesha ek raasta hai.** Yahan ye aasan hai, kyunki recursion wapas aate waqt sirf jodta hai, aur jod ko kram se fark nahi padta.

#### Galat raaste

Teen galtiyaan dekhne layak hain, kyunki har ek jaldi ke test par sahi dikhti hai.

**Galat raasta 1: total `int` me.** Har `v[i]` `int` me aata hai, to function ko `int` lautane wala banana swaabhaavik lagta hai. Doosre sample par `3 · 10^9` `2147483647` paar karta hai aur ghoom kar negative number ban jaata hai. **Seekh: jod ka type sabse bade jod se tay hota hai, sabse badi value se nahi.**

**Galat raasta 2: ek runner pehle ruk jaana.** Base case ko "agar agla runner 0 hai, to ruko" likhne ka mann karta hai:

```python
def relay_total(i):
    if nxt[i] == 0:
        return 0
    return v[i] + relay_total(nxt[i])
```

Pehle sample par ye `4 + 7 + 5 = 16` lautata hai: runner 2, jo 0 ko deta hai, apne 2 km kabhi nahi jodta. `n = 1` par ye 0 print karta hai. **Seekh: base case wo state rakho jisme kuch na bacha ho (`i == 0`), aakhri asli state nahi. Tab har asli runner recursive case se guzarta hai aur apna hissa jodta hai.**

**Galat raasta 3: 0-based arrays ko 1-based numbers ke saath milana.** C++ me hum aksar runner `r` ko index `r - 1` par rakhte hain. Ye tab chalta hai jab hum index 0 se shuru bhi karein. Jo program aisa karke phir "race runner 1 se shuru hoti hai" sochkar `relayTotal(1)` bulata hai, wo asal me runner 2 se shuru karta hai. Pehle sample par runner 2 turant 0 ko deta hai, aur ye 2 print karta hai. **Seekh: ek numbering chuno aur har jagah wahi use karo. Yahan size `n + 1` ke 1-based arrays sabse aasan hain, kyunki `next` pehle se 1-based numbers aur ant ke liye 0 use karta hai.**

Chalo dohraate hain:

1. Relay ka baaki hissa ek chhoti relay hai, to `relayTotal(i) = v[i] + relayTotal(next[i])`.
2. Base case `i == 0` hai, wo state jisme kuch nahi bacha.
3. Total ko 64 bits chahiye.
4. Depth chain ki lambai hai, `100001` tak: C++ 8 MB par theek hai, Java ko bade stack wala thread chahiye, Python ko badhi hui limit aur thread chahiye, ya loop.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i == 0` par base case **0** lautata hai, taaki aakhri runner phir bhi apne km jode? Haan.
- Kya hum runner **1** se shuru karte hain, aise arrays ke saath jahan index `i` runner `i` hai? Haan.
- Kya total **64-bit** number hai? Haan, `long long` / `long`; JavaScript me total `2^53` se neeche rehta hai, to Number exact hai.
- Kya depth sambhali gayi? C++ recursion 8 MB me aa jaati hai; Java `1 << 27` thread me chalta hai; Python limit badhata hai aur `1 << 26` thread leta hai; C aur JavaScript loop chalaate hain.
- Kya hum **do** arrays padhte hain, pehle `v` aur phir `next`? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: calls chain par 0 tak neeche jaati hain, aur wapas aate waqt har frame apne runner ke km jodta hai.

[[visual:relay-dry-run]]

### Time complexity kya hai?

Chain ke har runner ke liye ek call plus 0 ke liye ek, aur har call `O(1)` kaam karti hai. To Time complexity `O(L)` hai, jahan `L ≤ n` chain ki lambai hai, zyada se zyada `100001` calls. Input padhna `O(n)` hai.

### Space complexity kya hai?

Arrays `O(n)` lete hain. Recursion sabse gehre pal par `L + 1` frames zinda rakhti hai, to uska stack `O(L)` hai: sabse lambi chain ke liye C++ me `-O0` par lagbhag `6.4` MB. Loop wale version ko `O(1)` extra jagah chahiye.

### Dilchasp observations

- Recursion ka time aur space alag sawaal hain. Yahan time bahut chhota hai, aur **depth** hi akela khatra hai.
- Jo recursion har kadam par ek call karti hai, wo bhes badla hua loop hai. Jab bhi depth input size tak pahunch sake, poochho: "kya main ise loop bana sakta hoon?"
- "Kuch nahi bacha" wali state (`i == 0`) par base case "aakhri asli" state wale se saaf hai. Yahi idea tumne pehle ki samasyaon me khaali list ya number 0 ke saath dekha.
- Bade inputs sirf time limit ke baare me nahi hote. Wo memory aur stack ko bhi jaanchte hain.

### Aam galtiyan

- `int` total: `2147483647` ke paar overflow.
- `next[i] == 0` par base case: aakhri runner chhoot jaata hai, aur `n = 1` 0 deta hai.
- 0-based arrays ke saath index 1 se shuruaat: galat runner ki chain.
- Bade stack wale thread ke bina Java recursion: chhote default stack wale judges par `StackOverflowError`.
- `sys.setrecursionlimit` ke bina Python: lagbhag 1000 ki depth par `RecursionError`.
- Java me `join()` bhool jaana: worker ke print karne se pehle program band ho sakta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`; aisi chain jisme sirf runner 1 hai jabki `n` bada hai; aise runners jo chain me baton dete hain par khud chain par nahi; aisi chain jo saare runners ko mile-jule kram me chhooti hai; sabse bade km wala aakhri runner; theek `2147483648` ka total; aur saare `10^5` runners ki chains, kram me, ulte kram me aur random kram me, `4 · 10^13` tak ke totals ke saath.

### Interview follow-ups

- "Race ke ant se shuruaat tak har runner ke km print karo." Recursive call lautne ke **baad** `v[i]` print karo: frames ulte kram me print karte hain. Loop ke saath tumhe ek extra list chahiye hoti.
- "Sirf runner 1 nahi, har runner se total batao." Kai chains apna ant share karti hain, to har ek ko shuru se nikaalna kaam dohraata hai. Pehle mile totals yaad rakhna ise theek karta hai; ye idea tum baad me theek se seekhoge.
- "Agar baton loop me ghoom sakta to?" Tab chalna kabhi khatam nahi hota. Har runner ko visited mark karo aur jab koi doosri baar mile to ruk jao.

**Reflection se nayi seekh purane idea se judti hai: call stack tum chhoti recursions se jaante the; yahan wahi stack ek saath `100001` frames rakhta hai, aur har language me uska size jaanna recursion likhne ka hissa hai.**
