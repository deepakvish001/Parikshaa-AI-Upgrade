## Samasya

**Coaches `1..n` ka ek rake ek line me khada hai. `D x` coach `x` ko dead-end pit line me bhejta hai, aur rake band ho jaata hai. `R` us coach ko wapas laata hai jo sabse baad me andar gaya, uski purani jagah par. `Q x` `x` ke theek aage aur theek peeche ke coaches poochta hai. Har command `O(1)` honi chahiye.**

```text
Input      Output
5 11       1 5
D 2        4 0
D 4        0 4
Q 3        1 3
R          0 2
Q 5
D 1
Q 3
R
R
Q 2
Q 1
```

`D 2` aur `D 4` ke baad rake `1 3 5` hai. `R` 4 ko 3 aur 5 ke beech wapas laata hai. `D 1` ke baad rake `3 4 5` hai, to 3 ke aage koi nahi. Phir `R` 1 ko wapas laata hai (aakhri bheja gaya), aur agla `R` 2 ko 1 aur 3 ke beech laata hai. Rake phir poora hai.

## Samasya samjho

Ye revision problem hai, to code se pehle auzaaron ke naam lete hain. Kahani me teen signals hain, aur wo do auzaaron ki taraf ishaara karte hain jinhe saath kaam karna hai.

Pehla signal hai **"uske aage aur peeche ke coaches aapas me jod diye jaate hain"**. Ek coach rake ke **beech** se jaata hai, aur hume theek pata hai kaunsa coach. Ye lesson ki line "haath me pakda node hatao" hai: ek **doubly linked list**, jahan har coach apne dono padosiyon ko jaanta hai, to use `O(1)` me unlink kiya ja sakta hai.

Doosra signal hai **"dead-end track: bahar sirf wahi coach aa sakta hai jo sabse baad me andar gaya"**. Ye last in, first out hai: ek **stack**. Pit line coach numbers ka ek stack hai.

Teesra signal hai **"wo apni purani jagah wapas aata hai"**. Purani jagah kya hai? Hum use ek position ki tarah rakh sakte hain, jaise "engine se teesra". Par har baar jab koi aur coach jaata ya aata hai, positions badal jaati hain. Chaalaak hissa ye hai ki ise **padosiyon** ki tarah rakho: "coach `a` ke peeche, coach `b` ke aage". Aur yahan stack hairaani bhare tareeke se madad karta hai. Kyunki coaches ulte kram me wapas aate hain, jab tak coach `x` wapas aata hai, uske baad gaya har coach pehle hi wapas aa chuka hota hai. To rake **bilkul** waisa dikhta hai jaisa `x` ke jaane ke theek baad tha, aur `a` aur `b` phir ek doosre ke bagal me hain.

> **Note:** Doubly linked list me `x` ko unlink karna uske padosiyon ke pointers badalta hai, par **`x` ke apne andar** rakhe pointers nahi. To `x` ab bhi `a` aur `b` ko yaad rakhta hai. Agar beech me aur kuch nahi badla, to do assignments use wapas laga dete hain. Is purani trick ka puzzle solvers me ek mashhoor naam hai: "dancing links".

Statement ko uske **mukhya hisson** me todte hain:

- Rake engine se `1, 2, …, n` ki tarah shuru hota hai.
- `D x`: `x` **rake me hai**. Use unlink karo, aur pit stack par push karo.
- `R`: agar pit **khaali** hai, kuch nahi hota. Warna top coach pop karo aur use uske purane padosiyon ke beech wapas link karo.
- `Q x`: `x` **rake me hai**. Uske aage aur peeche ke padosi print karo, "koi nahi" ke liye `0`.
- Rake **khaali** ho sakta hai, agar har coach pit me bhej diya jaaye.

Kisi logic se pehle, jo bharna hai uska dhaancha likhte hain:

```cpp
// prv[x], nxt[x]: the coaches in front of and behind x; 0 = engine, n + 1 = end marker
void detachCoach(int x);         // unlink x, push x on the pit stack
int putBack();                   // pop a coach (if any), link it between prv[x] and nxt[x]
pair<int, int> neighbours(int x);// {prv[x], nxt[x]}, with n + 1 shown as 0
// main: read n and q, set prv[i] = i - 1 and nxt[i] = i + 1, run the commands
```

### Input ke baare me sawaal

- Kya `D` aise coach ka naam le sakta hai jo pehle se pit me hai? **Nahi.** `D x` aur `Q x` hamesha rake ke coach ka naam lete hain.
- Kya `R` khaali pit ke saath aa sakta hai? **Haan.** Tab kuch nahi hota.
- Kya har coach pit me bheja ja sakta hai? **Haan.** Tab rake khaali hai, aur jab tak koi coach wapas na aaye, koi `Q` nahi aata.
- Kitne coaches aur commands? **200000 tak** coaches aur **60000 tak** commands.
- Kya kuch der baad coach numbers ke kram ka koi matlab hai? **Nahi.** Pehle `D` ke baad rake ke numbers lagaatar `1, 2, 3, …` nahi rehte.

### Output ke baare me sawaal

- Ek line me kya hai? **Do numbers**: aage wala coach, phir peeche wala.
- "Koi nahi" kya hai? **`0`**, aage engine ke liye ya peeche koi coach na hone ke liye.
- Kitni lines? **Har `Q` ki ek**, kram se.

> **Note:** Rake ko kabhi poora print nahi karna padta. Hume hamesha sirf ek coach ke do padosi chahiye. Ye ishaara hai ki rake ko positions ke array ki tarah rakhna hi nahi chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 5: D 2, D 4, Q 3, R, Q 5, D 1, Q 3, R, R, Q 2, Q 1   ->  1 5 / 4 0 / 0 4 / 1 3 / 0 2
```

**Kyun ye example?** Ye pehla sample hai. Do coaches ek saath bahar hain, aur wo ulte kram me wapas aate hain: pehle 1, phir 2. Coach 1 bilkul aage, engine ke peeche wapas aata hai; coach 2 1 aur 3 ke beech wapas aata hai. Aage ka ek `Q` aur aakhir ka ek `Q` "koi nahi" wala `0` check karte hain.

```text
n = 3: R, D 1, D 3, Q 2, D 2, R, Q 2, R, Q 2, R, Q 3, R   ->  0 0 / 0 0 / 0 3 / 2 0
```

**Kyun ye example?** Ye doosra sample hai. Pehle `R` ko khaali pit milta hai. Coach 2 rake me akela hai (`0 0`), phir har coach bahar hai aur rake khaali hai. Coach 2 khaali rake me, engine aur end ke beech, wapas aata hai. Aakhri `R` ko phir khaali pit milta hai.

```text
n = 4: D 2, D 3, R, Q 4, R, Q 2   ->  3 0 / 1 3
```

**Kyun ye example?** Coach 2 1 aur 3 ke beech se jaata hai, aur phir coach 3 1 aur 4 ke beech se jaata hai. Coach 3 pehle wapas aata hai, 1 aur 4 ke beech. Ab jaakar 1 aur 3 phir bagal me hain, aur coach 2 unke beech wapas aa sakta hai. Agar pit pehle coach 2 deta, to uske purane padosi 1 aur 3 bagal me nahi hote, kyunki 3 abhi bhi bahar hai.

Kuch observations:

- Har `D` aur `R` sirf kuch links badalta hai: coach khud aur uske do padosi.
- Jab coach pit me hai, uske apne `prv` aur `nxt` ko koi nahi chhoota. Wo ab bhi un coaches ke naam batate hain jinke beech wo tha.
- Pit ek stack hai. Jab coach `x` top par hai, to `x` ke baad bheja gaya har coach pehle hi wapas aa chuka hai.
- To jab `x` top par hai, rake waisa hi hai jaisa `x` ke jaane ke theek baad tha. Uske purane padosi phir bagal me hain, aur `x` ko unke beech link karna theek "uski purani jagah" hai.

### Brute force

Seedha idea: rake ko coach numbers ki ek saadi list rakho, engine se kram me.

- `D x`: list me `x` dhoondho, hatao, aur pit par `(x, i)` push karo, jahan `i` uska index tha.
- `R`: `(x, i)` pop karo aur `x` ko index `i` par insert karo.
- `Q x`: `x` dhoondho aur uske pehle aur baad ke cells dekho.

```python
i = rake.index(x)
rake.pop(i)
pit.append((x, i))
...
x, i = pit.pop()
rake.insert(i, x)
```

Kya `x` ke wapas aane par rakha hua index `i` abhi bhi sahi hai? Haan, upar wali wajah se hi: rake bilkul waisa hai jaisa `x` ke jaane ke baad tha. To ye sahi hai, aur testing ke liye hamara judge hai.

Par har command `O(n)` leti hai. `rake.index(x)` list scan karta hai, aur `pop(i)` aur `insert(i, x)` position `i` ke peeche ke har coach ko khiskaate hain. 200000 coaches aur 60000 commands ke saath ye lagbhag `10^10` steps tak hai. C++ me `vector` par `std::find`, `erase` aur `insert` wahi kaam karte hain, har step thoda tez, aur phir bhi hamare anti tests par kai second lete hain.

### Optimal

Rake ko **do arrays me ek doubly linked list** rakhte hain:

- `prv[x]` = `x` ke theek aage wala coach;
- `nxt[x]` = `x` ke theek peeche wala coach.

Hum do **sentinels** jodte hain: coach `0` engine hai, hamesha aage, aur coach `n + 1` ek end marker hai, hamesha peeche. Shuru me har `i` ke liye `0` se `n + 1` tak `prv[i] = i − 1` aur `nxt[i] = i + 1`. Sentinels ke saath har asli coach ke dono taraf hamesha ek coach hota hai, to pehle ya aakhri coach ke liye koi `if` nahi chahiye.

Aur pit ko coach numbers ka ek **stack** `pit` rakhte hain.

**`D x`**: `a = prv[x]` aur `b = nxt[x]` lo. `a` aur `b` ko aapas me link karo: `nxt[a] = b` aur `prv[b] = a`. `x` ko `pit` par push karo. `prv[x]` ya `nxt[x]` ko hum **nahi** badalte: wo ab bhi `a` aur `b` kehte hain.

**`R`**: agar `pit` khaali hai, kuch mat karo. Warna `x` pop karo, `a = prv[x]` aur `b = nxt[x]` lo, aur `x` ko wapas link karo: `nxt[a] = x` aur `prv[b] = x`.

**`Q x`**: jawab `prv[x]` aur `nxt[x]` hai, `n + 1` ki jagah `0` print karke. Engine pehle se `0` hai.

```python
def detach_coach(x):
    a, b = prv[x], nxt[x]
    nxt[a] = b
    prv[b] = a
    pit.append(x)

def put_back():
    if not pit:
        return 0
    x = pit.pop()
    a, b = prv[x], nxt[x]
    nxt[a] = x
    prv[b] = x
    return x
```

Har function kuch hi array reads aur writes karta hai: `O(1)`.

`R` sahi kyun hai? Mukhya daava saabit karte hain: **jab coach `x` pit ke top par hai, to rake ke links bilkul wahi hain jo `x` ke detach hone ke theek baad the.** Us `D x` se ab tak ke commands dekho. Us hisse ke har `D y` ne `y` ko pit par `x` ke upar push kiya. Kyunki `x` ab top par hai, aisa har `y` usi hisse ke andar ek `R` se phir pop ho chuka hai. To wo hissa `D` aur `R` commands ka aisa kram hai jo **brackets ki tarah match** hota hai: har `D y` us `R` ke saath jo use undo karta hai, aur jode theek se ek ke andar ek. Ab, `D y` ko undo karne wala `R` theek wahi links wapas lagata hai jo `D y` ne badle the, jab tak beech me kisi ne unhe na badla ho, aur bracket nesting se, beech ka sab kuch khud undo ho chuka tha. To nesting par induction se, har match hua joda links ko waisa chhodta hai jaisa paaya, aur poora hissa unhe waisa chhodta hai jaise wo `D x` ke baad the. Us pal `nxt[a] = b` aur `prv[b] = a`, to `a` aur `b` bagal me hain, aur `x` ko unke beech link karna rake ko waisa bana deta hai jaisa wo `D x` se **pehle** tha.

`Q` commands kabhi links nahi badalte, to is tark me wo maayne nahi rakhte. Aur khaali pit par `R` bhi kuch nahi badalta.

> **Note:** Ye saboot stack chapter ke "matching brackets" jaisa hi aakaar hai. `D` kholta hai, `R` band karta hai, aur stack pakka karta hai ki wo ek ke andar ek hon. Jab band karne wale hamesha apne kholne walon ko undo karte hain, to poore bracket ke baad ki state uske pehle ki state hai.

Ab pehla sample, `n = 5`, haath se chalate hain. Sentinels `0` (engine) aur `6` (end) hain. Rake (`0` se `nxt` follow karke), pit, aur badle hue links likhte hain:

```text
command  rake (from the engine)  pit      links changed                      output
start    1 2 3 4 5               []
D 2      1 3 4 5                 [2]      nxt[1] = 3, prv[3] = 1   (2 keeps 1, 3)
D 4      1 3 5                   [2, 4]   nxt[3] = 5, prv[5] = 3   (4 keeps 3, 5)
Q 3                                       prv[3] = 1, nxt[3] = 5            1 5
R        1 3 4 5                 [2]      pop 4: nxt[3] = 4, prv[5] = 4
Q 5                                       prv[5] = 4, nxt[5] = 6 -> 0       4 0
D 1      3 4 5                   [2, 1]   nxt[0] = 3, prv[3] = 0   (1 keeps 0, 3)
Q 3                                       prv[3] = 0, nxt[3] = 4            0 4
R        1 3 4 5                 [2]      pop 1: nxt[0] = 1, prv[3] = 1
R        1 2 3 4 5               []       pop 2: nxt[1] = 2, prv[3] = 2
Q 2                                       prv[2] = 1, nxt[2] = 3            1 3
Q 1                                       prv[1] = 0, nxt[1] = 2            0 2
```

Row `D 1` dekho. Us pal coach 2 pit me hai, to 1 ke peeche coach 3 hai, aur coach 1 `prv[1] = 0` aur `nxt[1] = 3` rakhta hai. Coach 2 jaate waqt ke `prv[2] = 1` aur `nxt[2] = 3` ab bhi rakhta hai, par abhi 1 bhi bahar hai, to wo do **bagal me nahi** hain. Ye theek hai, kyunki coach 2 pit ke top par nahi hai. Pehla `R` coach 1 pop karta hai aur use 0 aur 3 ke beech link karta hai. Ab jaakar coach 2 top par hai, aur ab jaakar 1 aur 3 phir bagal me hain. Doosra `R` coach 2 ko unke beech link karta hai, aur rake poora hai. Stack ke kram ne har wapsi ko usi ek pal par karwaya jab wo surakshit hai.

Aur doosra sample, `n = 3`, sentinels `0` aur `4` ke saath:

```text
command  rake      pit         note                                      output
R        1 2 3     []          empty pit: nothing happens
D 1      2 3       [1]         1 keeps 0, 2
D 3      2         [1, 3]      3 keeps 2, 4
Q 2                            prv[2] = 0, nxt[2] = 4 -> 0               0 0
D 2      (empty)   [1, 3, 2]   2 keeps 0, 4; now nxt[0] = 4
R        2         [1, 3]      pop 2: nxt[0] = 2, prv[4] = 2
Q 2                                                                      0 0
R        2 3       [1]         pop 3: nxt[2] = 3, prv[4] = 3
Q 2                                                                      0 3
R        1 2 3     []          pop 1: nxt[0] = 1, prv[2] = 1
Q 3                                                                      2 0
R        1 2 3     []          empty pit: nothing happens
```

Jab rake khaali hai, engine `0` aur end marker `4` ek doosre ki taraf ishaara karte hain. Coach 2 unke beech wapas aata hai, bina kisi special case ke. Sentinels hume yahi dete hain.

Do aur plan dimaag me aate hain, aur dono badtar hain.

Pehla hai har coach ki purani **position** (ek index) rakhna aur array use karna, jo brute force hai. Ye sahi hai, par har command array khiskaati ya scan karti hai.

Doosra hai position se keyed ek **balanced tree** ya skip list use karna. Ye position se `O(log n)` me dhoondh aur delete kar sakta hai, par positions har `D` aur `R` ke saath badalti hain, to hume order-statistics tree chahiye hoga. Ye do arrays se kahin zyada code hai, aur dheema bhi. Stack ka kram saadi padosi wali trick ko chala deta hai, to hume inme se kuch nahi chahiye.

> **Note:** Trick ko stack ka kram chahiye. Agar yard koi bhi coach wapas la sakta, jaise "pit me sabse chhote number wala coach", to uske purane padosi ja chuke ya door ho sakte, aur do line wali wapsi rake tod deti.

Arrays kyun, pointers wale asli nodes kyun nahi? Dono chalte hain. `struct Node { int prev, next; }` objects aur pointers ke saath bhi coach ko uske number se pointers ke ek alag array se hi dhoondha jaata, to hum ek array **aur** nodes dono rakhte. Coach number se indexed do saade `int` arrays wahi kaam kam code me karte hain, bina free karne wali memory ke, aur bina null pointers ke: sentinels `0` aur `n + 1` wahan khade hain jahan null hota. C++ me ye lesson ke `delete` ke baad node use karne wale jaal se bhi bachata hai, kyunki kabhi kuch delete hi nahi hota. Detach hua coach bas engine se pahunch se bahar ho jaata hai, jabki uske cells arrays me rehte hain, uski wapsi ke liye taiyaar.

Ab galat mod. Har ek wo galti hai jo learners sach me karte hain.

**Galat mod 1: pit ek queue ki tarah.** Koi us coach ko wapas laata hai jo **pehle** andar gaya, shayad isliye ki "pehle aao, pehle pao" nyaay lagta hai. Par kahani kehti hai ki pit line dead end hai. Teesre example me coach 2 tab wapas aata jab coach 3 abhi bahar hai, aur use 1 aur 3 ke beech link kiya jaata, jo ab padosi nahi hain. Links ulajh jaate hain, aur baad ke jawab galat hote hain. **Seekh: "dead end", "sirf aakhri andar gaya bahar aa sakta hai" aur "undo" sab ka matlab stack hai. Order check karo.**

**Galat mod 2: coach ko aakhir me jodna.** Koi "wo wapas aata hai" padhta hai aur coach ko bas aakhri coach ke peeche jod deta hai. Pehle sample me coach 4 5 ke baad wapas aata hai, to `Q 5` `4 0` ki jagah `3 4` print karta hai. **Seekh: "uski purani jagah" niyam ka hissa hai. Poori baat hi do padosiyon ko yaad rakhne ki hai.**

**Galat mod 3: sirf ek taraf link karna.** `R` par koi `nxt[a] = x` likhta hai par `prv[b] = x` bhool jaata hai. Engine se chalna sahi lagta hai, par coach `b` ab bhi sochta hai ki `a` uske aage hai. Pehle sample me coach 4 ke wapas aane ke baad `Q 5` `4 0` ki jagah `3 0` print karta hai. **Seekh: doubly linked list me har link ke do sire hain. Do writes se unlink karo, aur do writes se wapas link karo.**

**Galat mod 4: khaali pit par `R`.** Koi bina check kiye pop karta hai. Python me khaali list par `pit.pop()` `IndexError` deta hai; C++ me khaali vector par `pit.back()` undefined hai; Java me `ArrayDeque.pop()` `NoSuchElementException` phenkta hai. Doosra sample khaali pit par `R` se shuru hota hai. **Seekh: lesson ka doosra niyam, "dekhne se pehle khaali check karo", har stack par lagta hai.**

**Galat mod 5: ek array jise khiskaaya aur dhoondha jaata hai.** Ye brute force hai, C++ me `find`, `erase` aur `insert` se likha hua. Ye sahi hai, aur har chhota test paas karta hai. Hamare anti tests par rake me 200000 coaches hain, aage ke coaches detach aur wapas hote hain, aur peeche ke coaches ke baare me poocha jaata hai. Tab har command lagbhag poora array scan ya khiskaati hai, aur program time limit ka lagbhag dugna leta hai. **Seekh: "beech se hatao" aur "haath me pakde coach ke padosi" list ke signals hain. Array in dono ke liye `O(n)` chukaata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya sentinels `0` aur `n + 1` hain, `0` se `n + 1` tak har `i` ke liye `prv[i] = i − 1` aur `nxt[i] = i + 1` ke saath? Haan.
- Kya `D x` **do** writes se unlink karta hai aur `prv[x]`, `nxt[x]` ko waise hi chhodta hai? Haan.
- Kya pit ek **stack** hai? Haan.
- Kya `R` pehle khaali pit check karta hai? Haan.
- Kya `R` **do** writes se wapas link karta hai? Haan.
- Kya `Q` `n + 1` ki jagah `0` print karta hai? Haan. Engine pehle se `0` hai.
- Java me kya pit ek `int` array hai `top` index ke saath, `Stack<Integer>` nahi? Haan: koi boxing nahi, aur koi dheemi synchronized calls nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Pehle sample par code ko step by step dekhte hain. Pit stack aur do arrays follow karo: har `D` aur `R` `nxt` aur `prv` ke theek do cells badalta hai, aur pit wala coach apne do cells ko achhoota rakhta hai.

[[visual:rake-pit-dry-run]]

### Time complexity kya hai?

Har command array ke tay ginti ke cells padhti aur likhti hai aur pit ko zyada se zyada ek baar push ya pop karti hai. To har command `O(1)` hai, aur saari `q` commands `O(q)` leti hain, arrays banane ke `O(n)` ke saath. Time complexity `O(n + q)` hai. Array wala brute force `O(n · q)` hai.

### Space complexity kya hai?

`n + 2` cells ke do arrays aur zyada se zyada `n` coaches ka pit: `O(n)`.

### Dilchasp observations

- Do arrays ek linked list hain jisme **addresses ki jagah naam** hain. Coach `x` khud apna node hai, aur `prv[x]`, `nxt[x]` uske pointers. Contest code me linked lists likhne ka ye aam tareeka hai: na `new`, na `delete`, aur sentinels ke baad koi null check nahi.
- `x` ko unlink karna `x` ke apne pointers ko nahi chhoota. Ye bug nahi, yahi poori trick hai. Kai libraries unhe null karke "saaf" karti hain, jo aam taur par achhi aadat hai par yahan wahi jaankari mita degi jo hume chahiye.
- `R` ka saboot **nesting** ke baare me hai. Agar commands coaches ko kisi bhi kram me undo kar saktin, to trick fail ho jaati. Stack hi "purani jagah wapas lao" ko mushkil se do lines me badal deta hai.
- `D` ke turant baad `R` kuch nahi badalta, aur na hi `D`s aur `R`s ka koi theek se nested block. Rake pit me bache coaches ka function hai, itihaas ka nahi. Random test me check karne ke liye ye achhi property hai: saare coaches wapas aane ke baad rake phir `1, 2, …, n` hona chahiye.
- `Q` hi akeli command hai jo output deti hai, aur wo sirf do cells padhti hai. Aakhir me poora rake ek baar print karna bhi, `0` se `nxt` follow karke, sirf `O(n)` aur lagega.

### Khud kaise test karein

Brute force ko judge banao aur bahut saare chhote random cases par compare karo: 8 tak coaches aur 30 commands, bahut saare `D` aur `R` ke saath, taaki pit me aksar kai coaches hon aur kabhi poora rake. Pakka karo ki tumhara generator sirf rake ke coaches ke baare me poochhe. Ek run ke baad extra `R` commands se har coach wapas lao aur check karo ki rake `1, 2, …, n` hai. Speed ke liye ek aisa test banao jahan rake lamba rahe aur har `Q` aakhir ke paas ke coach ke baare me poochhe.

### Aam galtiyan

- Pit ke liye queue use karna, ya top ke alawa koi aur coach wapas dena.
- Wapas aate coach ko rake ke aakhir me jodna.
- `R` par sirf ek taraf link karna, ya `D` par sirf ek taraf unlink karna.
- `D` par `prv[x]` aur `nxt[x]` saaf kar dena, jisse `R` ko pata hi nahi rehta ki kahan jaana hai.
- Sentinels nahi, to pehle aur aakhri coach ko special code chahiye, aur khaali rake use tod deta hai.
- "Peeche koi coach nahi" ke liye `0` ki jagah `n + 1` print karna.
- Khaali pit pop karna.
- Rake ko array rakh kar khiskaana.

### Hamare tests kaun se edge cases check karte hain

Khaali pit ke saath `R`; pehla coach aur aakhri coach detach karna; rake khaali hone tak har coach detach karna, aur unhe ek-ek karke wapas laana; rake me akela coach (`0 0`); nested detaches jahan ek coach ke purane padosi khud pit me hain; `D` ki lambi series ke baad `R` ki lambi series; aur 200000 coaches ke saath 60000 commands, jahan aage ke coaches aate-jaate hain aur peeche ke coaches ke baare me poocha jaata hai.

### Interview follow-ups

- "Aakhir me poora rake print karo." `0` se `n + 1` tak `nxt` follow karo: `O(n)`.
- "Pit line ke do khule sire hain." Tab coach kisi bhi sire se bahar aa sakta hai, aur pit ek deque ban jaata hai. Par wapsi ki trick sirf sabse naye coach ke liye chalti hai. Poocho ki doosre sire se nikle coach ke liye "purani jagah" ka kya matlab hai.
- "Ye bhi batao: rake me kitne coaches hain?" Ek counter rakho: `D` 1 ghatata hai, asli `R` 1 jodta hai.
- "`Q x k`: `x` ke `k` jagah peeche wala coach." `nxt` ko `k` baar follow karna `O(k)` leta hai. Bade `k` ke liye alag structure chahiye, jaise positions par ek balanced tree.
- "Coaches aakhir me bhi jode ja sakte hain, naye numbers ke saath." Naye coach ko end marker ke aage link karna do writes hain. Par dhyaan do: joda gaya coach ek aisa badlaav hai jo kabhi undo nahi hota. Agar pit ke kisi coach ka purana padosi end marker tha, to uske purane padosi ab bagal me nahi, aur wapsi ki trick toot jaati hai. Poocho ki kya coaches bahar hone ke dauraan jodna ho sakta hai.

**Seekh: jab items beech se jaate hain aur ulte kram me wapas aate hain, to unhe doubly linked list me rakho aur bahar wale items ko stack par. Unlink karna item ke apne pointers nahi chhoota, aur stack ka kram pakka karta hai ki wapas aate waqt uske purane padosi phir bagal me hon, to har badlaav aur har wapsi do writes hai.**
