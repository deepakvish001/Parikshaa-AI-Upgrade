## Samasya

**Moti dori ke aakhir me lagte hain. Save points baandhe ja sakte hain, aur `B` sabse naye bache hue save point par wapas jaata hai, uske baad ka har moti utaar kar aur save point ko khatam karke. Kisi bhi command ke baad batao ki dori par kitne alag rang hain.**

```text
Input      Output
11         3
+ 3        2
S          1
+ 5
S
+ 3
+ 7
?
B
?
B
?
```

Dori badh kar `3 5 3 7` banti hai: teen rang. Pehla `B` doosre save point par wapas jaata hai, to `3 5` bachta hai: do rang. Doosra `B` pehle save point par wapas jaata hai: sirf `3`, ek rang.

## Samasya samjho

Ye revision problem hai, to code se pehle auzaaron ke naam lete hain. Kahani me do signals hain.

Pehla signal hai **"sabse naye save point par wapas jao"**. Jo save point sabse baad me bandha, wahi sabse pehle use hota hai. Ye last in, first out hai: save points ek **stack** banate hain. Aur moti hamesha dori ke **aakhir** se hi utarte hain, sabse naya pehle: dori bhi ek **stack** hai.

Doosra signal hai **"har command ke baad kitne alag rang"**, 80000 tak commands ke saath. Har sawaal par set se ginna `O(n)` leta hai. Iski jagah hum **har rang ka count** aur rangon ki ek running ginti rakhte hain, aur jab bhi ek moti lagta ya utarta hai, unhe theek karte hain. Tab sawaal `O(1)` hai.

`B` ki keemat ka kya? Ek `B` hazaaron moti utaar sakta hai. Par ek moti **sirf ek baar** utar sakta hai, kyunki utarne ke baad wo chala gaya. Ye lesson wala **amortized** tark hai: pushes aur pops gino, sabse mehenga ek step nahi.

> **Note:** Statement me "save point" aur "undo" stack ka mazboot signal hain. Jab save points ek ke andar ek ho sakte hain, to unka poora stack chahiye, ek variable nahi.

Statement ko uske **mukhya hisson** me todte hain:

- `+ c` **aakhir** me ek moti jodta hai.
- `S` dori ko **jaisi abhi hai** yaad rakhta hai. Kyunki moti sirf aakhir se utarte hain, "jaisi abhi hai" ko ek hi number poori tarah batata hai: **lambai**.
- `B` **sabse naye** bache hue save point par wapas jaata hai, aur **use khatam** karta hai. Koi save point na ho to kuch nahi hota.
- Do save points **ek hi** lambai par ho sakte hain.
- `?` **alag** rangon ki ginti poochta hai.

Kisi logic se pehle, jo bharna hai uska dhaancha likhte hain:

```cpp
void addBead(int c);   // push c, update the count of c
void savePoint();      // push the current length onto the knots stack
void goBack();         // pop a knot, pop beads down to its length, update counts
int colourCount();     // return the number of colours with count > 0
// main: read q commands, call the right function, print each answer
```

### Input ke baare me sawaal

- Kya `B` bina save point ke aa sakta hai? **Haan.** Tab kuch nahi hota.
- Kya beech me bina moti ke `S` do baar aa sakta hai? **Haan.** Tab do save points ki lambai same hoti hai.
- Kya rang repeat ho sakta hai? **Haan**, kai baar.
- Rang kitne bade hain? **1 se 100000 tak.** To counts ka ek saada array chalega.
- Kitne commands? **80000 tak.** Kam se kam ek `?` hai.

### Output ke baare me sawaal

- Kitni lines? **Har `?` ke liye ek**, kram se.
- Ek jawab kitna bada? Zyada se zyada motiyon ki ginti, yaani 80000 tak. `int` kaafi hai.

> **Note:** Save point sirf ek **lambai** rakhta hai, dori ki copy nahi. Har `S` par dori copy karna har baar `O(n)` time aur memory leta.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
+ 3, S, + 5, S, + 3, + 7, ?, B, ?, B, ?   ->  3, 2, 1
```

**Kyun ye example?** Ye pehla sample hai. Save points ek ke andar ek hain: doosra pehle ke andar bandha hai. Pehle `B` ko doosra save point use karna hai aur agle `B` ko pehla. Saath hi, pehla `B` rang 3 ka ek moti utaarta hai, par rang 3 abhi bhi dori par hai, to ginti 3 se 2 jaati hai, 1 nahi.

```text
?, B, + 4, + 9, S, S, + 9, + 6, ?, B, B, B, ?   ->  0, 3, 2
```

**Kyun ye example?** Ye doosra sample hai. Khaali dori par `?` 0 deta hai, aur bina save point ka `B` kuch nahi karta. Do save points ek hi lambai, 2, par hain. Pehla `B` `9 6` utaarta hai; doosra `B` kuch nahi utaarta par phir bhi ek save point khatam karta hai; teesre `B` ko koi nahi milta.

```text
+ 1, + 1, + 1, S, + 2, B, ?   ->  1
```

**Kyun ye example?** Ek hi rang ke teen moti ek rang gine jaate hain. Jab rang 2 ka moti utarta hai, uska count 0 ho jaata hai, to rang 2 chala jaata hai. Rang 1 kabhi nahi jaata, kyunki uska count 3 rehta hai.

Kuch observations:

- Moti sirf aakhir se utarte hain, to `B` ke baad dori theek pehle wali dori ka ek **prefix** hai: pehle `mark` moti, jahan `mark` rakhi hui lambai hai.
- Sabse naya save point hamesha dori ke aakhir ke sabse **paas** hota hai. To `B` aakhir se motiyon ka ek block utaarta hai, sabse naya pehle. Ye stack se pop karna hai.
- Ek rang dori par hai agar aur sirf agar uska count 0 se zyada hai. Rangon ki ginti sirf tab badalti hai jab ek count **0 se 1** ya **1 se 0** hota hai.

### Brute force

Seedha idea: dori ko ek list me aur save points ko ek list me rakho. `B` par list ko rakhi hui lambai tak kaat do. `?` par rangon ka ek set banao aur uska size print karo.

```python
if cmd == "B" and knots:
    beads = beads[:knots.pop()]
elif cmd == "?":
    out.append(len(set(beads)))
```

Ye sahi hai, aur testing ke liye hamara judge hai. Par har `?` set banane me `O(n)` leta hai. 40000 moti aur 40000 sawaal, matlab lagbhag `1.6 · 10^9` steps. Bahut dheema.

### Optimal

Chaar cheezein rakhte hain:

- `beads`: dori, ek stack ki tarah.
- `knots`: save points, lambaiyon ke ek stack ki tarah.
- `cnt[c]`: dori par rang `c` ke kitne moti hain.
- `distinct`: kitne rangon ka `cnt[c] > 0` hai.

Ab har command:

- **`+ c`**: `c` ko `beads` par push karo. `cnt[c]` me 1 jodo. Agar `cnt[c]` 1 bana, to rang `c` naya hai, to `distinct += 1`.
- **`S`**: `len(beads)` ko `knots` par push karo.
- **`B`**: agar `knots` khaali hai, kuch mat karo. Warna `knots` se `mark` pop karo. Jab tak dori `mark` se lambi hai, ek moti `c` pop karo, `cnt[c]` se 1 ghatao, aur agar `cnt[c]` 0 bana, to `distinct -= 1`.
- **`?`**: `distinct` print karo.

```python
def go_back():
    global distinct
    if not knots:
        return
    mark = knots.pop()
    while len(beads) > mark:
        c = beads.pop()
        cnt[c] -= 1
        if cnt[c] == 0:
            distinct -= 1
```

Ye tez kyun hai? `B` ke alawa har command `O(1)` hai. Ek `B` kai baar loop kar sakta hai, par uske loop ka har chakkar ek moti pop karta hai, aur har moti theek ek `+` ne push kiya tha. Pop hua moti chala gaya, to wo dobara kabhi pop nahi ho sakta. To **poore run** me `while` loop utni hi baar ghoomta hai jitne `+` commands the, zyada se zyada `q`. Saare `B` commands milkar `O(q)` lete hain.

Ye sahi kyun hai? `B` ke baad dori wahi honi chahiye jo save point bandhte waqt thi. Us pal se moti sirf aakhir me jude ya aakhir se hate. Jo moti save point ke waqt dori par tha aur baad me hata, use apne **neeche** ke save point tak ek `B` chahiye hota, aur wo `B` pehle hamara save point khatam karta, kyunki hamara naya hai. To pehle `mark` moti achhoote hain, aur lambai `mark` tak pop karna theek save ki hui dori deta hai.

Ab pehla sample haath se chalate hain. Har command ke baad stacks aur kaam ke counts likhte hain:

```text
command  beads        knots    cnt (non-zero)    distinct  output
+ 3      [3]          []       3:1               1
S        [3]          [1]      3:1               1
+ 5      [3, 5]       [1]      3:1 5:1           2
S        [3, 5]       [1, 2]   3:1 5:1           2
+ 3      [3, 5, 3]    [1, 2]   3:2 5:1           2
+ 7      [3, 5, 3, 7] [1, 2]   3:2 5:1 7:1       3
?                                                3         3
B        [3, 5]       [1]      3:1 5:1           2
?                                                2         2
B        [3]          []       3:1               1
?                                                1         1
```

Pehla `B` dekho. Ye `mark = 2` pop karta hai aur do moti utaarta hai: 7 (7 ka count 0 hota hai, to `distinct` 2 par girta hai) aur 3 (3 ka count 2 se 1 hota hai, to `distinct` wahi rehta hai). Doosra `B` `mark = 1` pop karta hai aur 5 utaarta hai.

Aur doosra sample:

```text
command  beads           knots    distinct  output
?        []              []       0         0
B        []              []       0
+ 4      [4]             []       1
+ 9      [4, 9]          []       2
S        [4, 9]          [2]      2
S        [4, 9]          [2, 2]   2
+ 9      [4, 9, 9]       [2, 2]   2
+ 6      [4, 9, 9, 6]    [2, 2]   3
?                                 3         3
B        [4, 9]          [2]      2
B        [4, 9]          []       2
B        [4, 9]          []       2
?                                 2         2
```

Pehla `B` 6 utaarta hai (rang 6 chala jaata hai) aur 9 (rang 9 rehta hai, ek 9 bacha hai). Doosra `B` lambai 2 ka save point pop karta hai jab dori pehle se 2 lambi hai: koi moti nahi hilta, par save point khatam ho jaata hai. Teesre `B` ko koi save point nahi milta aur wo kuch nahi karta.

Do aur plan dimaag me aate hain. Pehla hai har `S` par dori ki, ya counts ki, ek **copy** rakhna. Tab `B` bas copy wapas laga deta hai. Ye sahi hai, par har `S` 80000 tak numbers copy karta hai, aur 40000 save points ke saath ye arabon steps aur bahut memory hai. Sirf lambai rakhna isliye chalta hai kyunki moti sirf aakhir se jaate hain.

Doosra plan hai rangon ko sirf `?` par **dobara ginna**, par chaalaaki se, jaise ek set rakhna aur `B` par rang hatana. Akela set nahi jaan sakta ki ek rang ka ek moti jaane ke baad wo rang abhi bhi dori par hai ya nahi. Count array theek yahi batata hai.

> **Note:** `goBack` ke andar ka `while` aisa lagta hai jaise program ko `O(q^2)` bana dega. Iski jagah pops gino: har moti ek baar push aur zyada se zyada ek baar pop hota hai, to total `O(q)` hai.

Ab galat mod. Har ek wo galti hai jo learners sach me karte hain.

**Galat mod 1: save point ke liye ek variable.** Koi `knot` ko ek number rakhta hai. Naya `S` purane ko mita deta hai, aur ek `B` ke baad wapas jaane ko kuch nahi bachta. Pehle sample me doosra `B` kuch nahi karta aur aakhri `?` 1 ki jagah 2 print karta hai. **Seekh: jab save points ek ke andar ek ho sakte hain, to wo stack banate hain. Ek variable sirf sabse naya yaad rakhta hai.**

**Galat mod 2: save point khatam kiye bina wapas jaana.** Koi `knots` ka top padhta hai par kabhi pop nahi karta. Tab baad ka har `B` phir usi save point par wapas jaata hai. Pehle sample me doosra `B` phir lambai 2 par jaata hai, aur aakhri `?` 2 print karta hai. **Seekh: statement ke "khatam" ko "pop" padho, "peek" nahi.**

**Galat mod 3: moti utaarna par counts theek na karna.** Koi `B` par dori kaat deta hai par `cnt` aur `distinct` ko waise hi chhod deta hai. Jo rang chale gaye wo abhi bhi gine jaate hain. Pehle sample me ye 3, 3, 3 print karta hai. **Seekh: jab stack ke bagal me extra data rakho, to har pop ko theek wahi undo karna hai jo uske push ne kiya tha.**

**Galat mod 4: har moti par `distinct` ghatana.** Koi har utre moti ke liye `distinct -= 1` likhta hai, bina check kiye ki count 0 hua ya nahi. Repeat rangon ke saath ek rang baar-baar ghataaya jaata hai jabki uske moti abhi bhi wahan hain. Pehle sample me pehla `B` `distinct` ko 3 se 2 ki jagah 1 par gira deta hai. **Seekh: rangon ki ginti sirf tab badalti hai jab ek count 0 aur 1 ke beech kisi bhi disha me paar kare.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `S` sirf lambai rakhta hai? Haan.
- Kya khaali `knots` ke saath `B` kuch nahi karta? Haan, hum pehle check karte hain.
- Kya `B` save point ko **pop** karta hai? Haan.
- Kya `while` rakhi hui lambai par rukta hai, aur har moti ke liye `cnt` update karta hai? Haan.
- Kya `distinct` sirf tab badalta hai jab count 0 se 1 ya 1 se 0 ho? Haan.
- Kya count array rang 100000 ke liye kaafi bada hai? Haan, size 100001.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Pehle sample par code ko step by step dekhte hain. Dekho kaise `knots` badhta aur ghatta hai, aur kaise `distinct` sirf tab badalta hai jab koi rang aata ya jaata hai.

[[visual:rakhi-beads-dry-run]]

### Time complexity kya hai?

`+`, `S` aur `?` `O(1)` hain. Saare `B` commands milkar utne hi moti pop karte hain jitne push hue the, to kul `O(q)` lagte hain. Time complexity `O(q)` hai. Brute force har `?` par set ki wajah se `O(q · n)` hai.

### Space complexity kya hai?

Do stacks me har ek me zyada se zyada `q` numbers, aur count array me 100001 cells. Ye `O(q + C)` hai, jahan `C = 100000` rangon ki ginti hai.

### Dilchasp observations

- Save point ko sirf lambai chahiye kyunki dori sirf apne aakhir me badalti hai. Agar moti beech se hat sakte, to hume zyada rakhna padta, ya har badlaav ka log rakh kar log undo karna padta.
- Count array adds aur removes ke saath "kitne alag" rakhne ka classic tareeka hai. Akela set ye nahi kar sakta, kyunki wo bhool jaata hai ki har rang ke kitne moti hain.
- Hamara `B` aam pops ka ek batch hai. Kai undo systems aise hi kaam karte hain: save point badlaavon ke stack par ek marker hai, aur wapas jaana marker tak badlaav pop karna hai.
- Jawab ko motiyon ka kram kabhi nahi chahiye, sirf counts. Par `B` ko kram chahiye, ye jaanne ke liye ki kaun se moti save point ke baad aaye. Isiliye hum stack aur counts dono rakhte hain: har ek alag sawaal ka jawab deta hai.
- Ek hi lambai par do save points theek hain. Doosra `B` bas kuch pop nahi karta. Jo code galti se khaali pops chhod deta hai, jaise koi moti na hilne par save point pop na karna, wo yahan fail hota hai.

### Khud kaise test karein

Brute force ko judge banao aur bahut saare chhote random cases par compare karo: 30 tak commands aur sirf kuch rang, taaki repeat aam hon. Pehla case print karo jahan dono programs alag hon, aur use upar wali table se haath se chalao; ek chhota fail hone wala case ek bade se zyada keemti hai. Bahut saare andar-andar save points ke baad bahut saare `B` wale tests, bina save point ke `B` wale tests, aur beech me bina moti ke `S S` wale tests jodo.

### Aam galtiyan

- Save points ke stack ki jagah ek variable.
- Sabse naye save point ko pop karne ki jagah peek karna.
- Counts theek kiye bina moti utaarna.
- Har moti par rangon ki ginti ghatana, sirf count 0 hone par nahi.
- Har save point par poori dori copy karna.
- Har sawaal par set se rang ginna.

### Hamare tests kaun se edge cases check karte hain

Khaali dori par `?`; bina save point ke `B`; ek hi lambai par do save points; lambai 0 par save point; ek ke andar ek bahut saare save points ek-ek karke khulte hue; ek hi rang ki doriyan; rang 1 aur 100000; aur `B` ki lambi series ke saath 80000 commands.

### Interview follow-ups

- "`-` bhi support karo: aakhri moti utaaro." Ye usi count update ke saath ek pop hai. Par ab ek save point dori se **lambi** ho sakta hai. Tab `B` ka matlab tay karo, jaise "kuch nahi utarta".
- "Wo rang print karo jiske sabse zyada moti hain." Har count value ke liye rakho ki kitne rangon ka wo count hai, aur abhi ka best. Push ek rang ka count 1 badhata hai, aur pop 1 ghatata hai, to best har baar zyada se zyada 1 badalta hai.
- "Redo: `B` ke baad moti wapas lao." Pop hue motiyon ko kram se ek teesre stack par push karo, aur redo par dobara jodo. Naya `+` us stack ko saaf kar deta hai, bilkul editors ki tarah.
- "Save points ke naam hain, aur `B name` ek naam wale par wapas jaata hai." Tab use dhoondhne ke liye stack kaafi nahi: naam se stack me uski jagah ka ek map rakho, aur uske upar ke har save point ko bhi pop karo.

**Seekh: jab kahani me ek ke andar ek save points hon, to unhe lambaiyon ke stack ki tarah rakho, aur main stack ke bagal me har rang ka count rakho. Har pop apna push undo karta hai, aur har item zyada se zyada ek baar pop hota hai, to poora run `O(q)` hai.**
