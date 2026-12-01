## Samasya

**Pehle aao, pehle pao wali dabbas ki line ko do crates se chalao jo sirf upar se khulte hain. Dabbas crate A se crate B tabhi le jaao jab B khaali ho. Har `-` ke liye diya gaya dabba print karo (ya `EMPTY`), aur ant me kul moves print karo.**

```text
Input              Output
7                  5
+ 5                8
+ 8                2
-                  EMPTY
+ 2                3
-
-
-
```

Pehla `-` 8 aur 5 ko crate B le jaata hai (2 moves) aur 5 deta hai. Doosra 8 seedha B se leta hai. Teesra 2 le jaata hai (1 move). Chauthe ko kuch nahi milta: `EMPTY`. Kul: 3 moves.

## Samasya samjho

Seedha code par mat kudo. Niyam chhote hain, par har shabd maayne rakhta hai, aur dimaag me ek galat shabd galat ginti deta hai.

> **Note:** Interview me "do stacks se queue banao" jaise design sawaal ke baad hamesha aata hai "aur ek operation ki cost kya hai?". Do jawab taiyaar rakho: **ek** operation ka worst case, aur **saare** operations ka total. Dono alag hain, aur doosra wala dilchasp hai.

Statement ko uske **key parts** me todte hain:

- **Crate** ek stack hai: hum upar rakh sakte hain aur upar se le sakte hain, aur kuch nahi.
- **Line** ek queue hai: sabse purana dabba pehle jaana chahiye.
- `+ x` dabba ko hamesha **crate A** ke upar rakhta hai.
- `-` dabbas ko A se B **tabhi le jaata hai jab B khaali ho**, aur tab A ka **sab kuch** le jaata hai.
- Le jaaya gaya har dabba **1 move** hai. B se dabba nikaalna move nahi hai.
- Agar dono crates khaali hain, jawab `EMPTY` hai aur kuch move nahi hota.
- Saare commands ke baad hum **kul moves** print karte hain.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def push_dabba(x):
    # x goes on top of crate A
    ...

def pop_dabba():
    # return the oldest dabba and remove it, or -1 if there is none
    # (count every dabba carried from A to B)
    ...
```

Andar ka kaam abhi nahi pata. Par itna pata hai ki har function kya leta hai aur kya lautata hai, aur `pop_dabba` ek counter bhi badalta hai.

### Input ke baare me sawaal

- Kya `-` kisi `+` se pehle aa sakta hai? **Haan.** Tab jawab `EMPTY` hai.
- Kya numbers dohra sakte hain? **Haan.** Hum numbers print karte hain, to barabar numbers theek hain; hum number se kabhi dhoondhte nahi.
- Kitne commands? **`5 · 10^4` tak.**
- Kya hamesha ek `-` hai? **Haan**, kam se kam ek.

### Niyam ke baare me sawaal

- Kya `-` tab bhi dabbas le jaata hai jab B khaali **nahi** hai? **Nahi.** B ka upar wala pehle se sabse purana dabba hai.
- Jab B khaali ho, kya wo sirf ek dabba le jaata hai? **Nahi.** Wo crate A ka **sab kuch** le jaata hai.
- Kya `+` kabhi crate B ko chhoota hai? **Nahi.** Naye dabbas hamesha A par jaate hain.

### Output ke baare me sawaal

- Kitni lines? **Har `-` ke liye ek, aur ek aur** moves ke liye.
- Moves kitne bade ho sakte hain? Zyada se zyada `+` commands ki ginti, yaani zyada se zyada `5 · 10^4`. Normal integer kaafi hai.

### Tareeke ke baare me sawaal

- Kya hum bana-banaya queue, jaise `deque` ya `ArrayDeque`, use kar sakte hain? **Dabba numbers ke liye haan, par wo moves nahi bata sakta.** Moves do crates se tay hote hain, to crates banane padenge.
- Kya yaad rakhna hai ki kaunsa dabba kahan hai? **Sirf do stacks ke zariye.** Unke upar wale aur unke size hi hum kabhi use karte hain.
- Kya ek slow command problem hai? **Nahi**, jab tak saare commands ka total chhota hai. Hum saabit karenge ki wo chhota hai.

Kaam ko apne shabdon me dobara kehte hain: **do stacks ko theek niyam ke hisaab se simulate karo, aur crate badalne wale har dabba ko gino.** Niyam me koi chalaak formula nahi maanga gaya; chalaaki ye dekhne me hai ki imaandaar simulation tez kyun hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain aur dono crates banaate hain. Crate ko hum neeche se upar likhte hain, to **aakhri** number upar wala hai.

```text
+ 1, + 2, + 3      A = [1, 2, 3]       B = []
-                  B empty: carry 3, then 2, then 1
                   A = []              B = [3, 2, 1]    give out 1   (3 moves)
```

**Kyun ye example?** Ye dikhata hai ki le jaana **kyun** kaam karta hai. A ko upar se kholna use ulat deta hai, to sabse purana dabba, 1, B ke upar pahunchta hai.

```text
A = []        B = [3, 2]       + 4  ->  A = [4]   B = [3, 2]
-             B is not empty: give out 2, A is not touched
-             B is not empty: give out 3
-             B empty: carry 4 (1 move), give out 4
```

**Kyun ye example?** Ye dikhata hai ki le jaana **kab** galat hai. Agar hum 4 ko tab le jaate jab B me 2 aur 3 the, to wo unke upar baithta aur unse pehle bahar jaata.

```text
-       A = []   B = []   ->  EMPTY, 0 moves
```

**Kyun ye example?** Ye khaali case hai: koi dabba nahi, koi move nahi, aur khaali stack par crash nahi hona chahiye.

Kuch observations:

- Crate B ke andar, upar se neeche, dabbas **aane ke kram** me hain. Crate A ke andar, neeche se upar, wo bhi aane ke kram me hain, aur A ka har dabba B ke har dabbe se **naya** hai.
- To sabse purana dabba B ka upar wala hai agar B khaali nahi, warna A ka sabse neeche wala.
- A ka sabse neeche wala sirf A ka **sab kuch** le jaakar hi milta hai. Yahi to niyam hai.

### Brute force

Sabse seedha sahi idea crates use hi nahi karta. Poori line ek list me rakho, sabse purana pehle, aur aage se hatao. Moves ginne ke liye yaad rakho ki abhi sabse purane kitne dabbas B me hain:

```python
line = []        # the whole line, oldest first
in_b = 0         # how many of the oldest dabbas are in crate B
# on "-":  if line is empty -> EMPTY
#          if in_b == 0: moves += len(line); in_b = len(line)
#          give out line.pop(0); in_b -= 1
```

Jab B khaali hota hai, line ka **har** dabba A me hota hai, to sab move hote hain. Ye brute force chhota hai aur bharose laayak hai, aur hum ise apne asli code ko jaanchne ke liye use karte hain. Par `line.pop(0)` har baar poori list khiskaata hai, to worst case me ye `O(q^2)` hai. Ye crates ko chhupa bhi deta hai, jabki samasya hume unhe banane ko kehti hai.

### Optimal

Ab asli crates. Stacks ki tarah use ki gayi do lists, aur ek counter:

```python
def pop_dabba():
    global moves
    if not out:                  # crate B is empty
        while inp:               # carry all of crate A, top first
            out.append(inp.pop())
            moves += 1
    if not out:
        return -1                # both crates empty
    return out.pop()             # the oldest dabba
```

`push_dabba(x)` bas ek `inp.append(x)` hai.

Pehle sample par ise haath se chalate hain, pehle command se:

```text
cmd    A           B          moves   printed
+ 5    [5]         []         0
+ 8    [5, 8]      []         0
-      []          [8, 5]     2       5      (B was empty: carried 8, 5)
       []          [8]
+ 2    [2]         [8]        2
-      [2]         []         2       8      (B not empty: A untouched)
-      []          [2]        3       2      (B was empty: carried 2)
       []          []
-      []          []         3       EMPTY
end                                   3
```

Print hui lines `5 8 2 EMPTY 3` hain, jaisa chahiye.

Doosra sample bhi chalate hain, kyunki usme ek dabba ko rukna padta hai:

```text
cmd    A            B            moves   printed
+ 1    [1]          []           0
+ 2    [1, 2]       []           0
+ 3    [1, 2, 3]    []           0
-      []           [3, 2, 1]    3       1      (carried 3, 2, 1)
-      []           [3]          3       2
+ 4    [4]          [3]          3
-      [4]          []           3       3      (B not empty: 4 waits)
-      []           []           4       4      (carried 4)
end                                      4
```

Dabba 4 tab aaya jab B me abhi 3 tha. Wo ek aur delivery tak A me ruka, aur tabhi safar kiya. Har dabba ne theek ek baar safar kiya, to moves dabbon ki ginti ke barabar hain, 4.

Kram hamesha sahi kyun rehta hai? Ye raha **invariant**, wo sach jo har command ke baad sahi hai:

- B, upar se neeche padho to, line ke sabse purane dabbas aane ke kram me rakhta hai;
- A, neeche se upar padho to, line ke sabse naye dabbas aane ke kram me rakhta hai;
- B ka har dabba A ke har dabbe se purana hai.

`+` sabse naya dabba A ke upar jodta hai, jo teeno baatein bachaata hai. B khaali na ho tab `-` B ka upar wala, sabse purana dabba, hatata hai, jo inhe bhi bachaata hai. B khaali ho tab `-` A ko upar se le jaata hai: sabse naya dabba pehle jaata hai aur B ke neeche pahunchta hai, sabse purana aakhri me jaata hai aur upar pahunchta hai. To ab B poori line sahi kram me rakhta hai, A khaali hai, aur teeno baatein phir sahi hain. Kyunki ye har command ke baad sahi hain, har delivery sabse purana dabba deti hai.

Ab zaroori sawaal: **ye kitna tez hai?** Ek `-` bahut kuch le ja sakta hai. Agar 25000 dabbas aayein aur phir ek `-` aaye, to wo akela command 25000 moves karta hai. Kya ye har command `O(q)` aur kul `O(q^2)` nahi hua?

Nahi. Ek command ki jagah **ek dabba** ko follow karo. Uski poori zindagi ye hai:

1. wo A par push hota hai (ek baar);
2. wo A se B le jaaya jaata hai (zyada se zyada ek baar, kyunki B se A kabhi kuch wapas nahi jaata);
3. wo B se pop hota hai (zyada se zyada ek baar).

To har dabba apni poori zindagi me zyada se zyada 3 steps karwata hai. Zyada se zyada `q` dabbas ke saath, saare commands milkar zyada se zyada `3q` steps karte hain. Ek command mehenga ho sakta hai, par mehenge commands aise dabbas **khatam** karte hain jo phir kabhi le jaaye nahi ja sakte. Ye lesson ka aggregate method hai: poore run ka total gino, phir commands ki ginti se bhaag do. Har command **amortized** `O(1)` hai.

Ek galat mod dekhne laayak hai: "dabba dene ke baad baaki ko wapas A me rakh do, taaki A me hamesha poori line rahe".

```python
def pop_dabba():
    global moves
    if not inp:
        return -1
    out = []
    while inp:
        out.append(inp.pop()); moves += 1
    x = out.pop()
    while out:
        inp.append(out.pop()); moves += 1
    return x
```

Ye jo numbers deta hai wo sahi hain. Par pehle sample par ye pehle `-` ke liye `2 + 1` moves ginta hai (8 aur 5 bahar, 8 wapas), doosre ke liye `2 + 1` (2 aur 8 bahar, 2 wapas), aur teesre ke liye `1`: 7 moves, 3 nahi. Isse bura, ab har delivery par dabba safar karta hai, to 25000 dabbas ke baad 25000 deliveries lagbhag `25000^2 = 6.25 · 10^8` moves karti hain. **Seekh: do stacks ki chaal sirf isliye kaam karti hai kyunki dabba kabhi wapas nahi jaata. Agar items laut sakte hain, to "har item ek baar move hota hai" wali daleel toot jaati hai.**

> **Note:** Moves ki ginti samasya ko judge karne laayak banane ke liye joda gaya detail nahi hai. Wo data structure ki **asli** cost hai. Jo hal sahi dabbas deta hai par unhe aage-peeche le jaata hai, wo galat complexity wala sahi queue hai, aur ginti ye dikha deti hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `+` sirf A par push karta hai? Haan.
- Kya `-` tabhi le jaata hai jab B **khaali** ho, aur tab A ka **sab kuch**? Haan.
- Kya hum le jaaye gaye **har dabba** ko ginte hain, har safar ko nahi? Haan, `moves` loop ke andar badhta hai.
- Kya dono crates khaali hone ka check le jaane ke **baad** hai? Haan: agar A me dabbas the, to B ab khaali nahi.
- Kya aakhri line hamesha print hoti hai, 0 hone par bhi? Haan.
- Java aur C me hum `q` size ke arrays aur ek top index lete hain; koi dabba kabhi khota nahi ya do baar copy nahi hota, to har crate ke liye `q` cells kaafi hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki sirf B khaali hone par le jaana kram ko sahi aur total ko chhota kyun rakhta hai.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: pushes crate A bharte hain, pehla `-` sab kuch le jaata hai, aur baad ke `-` commands ya to seedha B use karte hain ya phir se le jaate hain.

[[visual:dabba-dry-run]]

### Time complexity kya hai?

Har dabba ek baar push hota hai, zyada se zyada ek baar le jaaya jaata hai aur zyada se zyada ek baar pop hota hai, to saare `q` commands milkar zyada se zyada `3q` stack steps karte hain. Time complexity kul `O(q)` hai, jo har command par amortized `O(1)` hai. Ek akela `-` phir bhi `O(q)` ka ho sakta hai; yahi "amortized" aur "har command ka worst case" ka farak hai.

### Space complexity kya hai?

`O(q)`: har dabba kisi bhi samay theek ek crate me hai.

### Worst case aur amortized, numbers me

Pehle saare pushes wala anti test lo: 25000 `+` aur phir 25000 `-`. Pehla `-` 25000 dabbas le jaata hai, yahan ka sabse mehenga akela command. Baaki 24999 deliveries kuch nahi le jaatin. Kul moves: 25000. 50000 commands par baanto to har command par aadha move. Ab seedha baari-baari wala, `+ -  + -  ...`, lo: har delivery theek ek dabba le jaati hai, aur total phir 25000 hai. Dono tests me sabse mehenga command 25000 guna alag hai, par totals barabar hain. Amortized analysis yahi vaada karta hai: **total** par seema, kram chahe jo ho.

### Bank ke coins se ek jaanch

Lesson ka bank method ek-ek command karke wahi jawab deta hai. Har `+` 3 coins de: 1 apne push ke liye, aur 2 dabbe par bachaaye. Jab dabba le jaaya jaata hai, wo 1 bacha coin kharch karta hai; jab pop hota hai, doosra. `-` khud kuch extra nahi deta. Bank kabhi 0 se neeche nahi jaata, kyunki dabba zyada se zyada ek baar le jaaya aur pop hota hai, aur dono ke coins wo khud laaya. To `q` commands zyada se zyada `3q` coins ke hain, aur har command amortized `O(1)` hai. Ye wahi "har push par 3 coins" hai jo lesson is structure ke liye deta hai.

### Dilchasp observations

- Ant me moves zyada se zyada `+` commands ki ginti hain. Jo dabba kabhi maanga nahi gaya, wo shayad kabhi move hi na ho.
- Moves sirf is par nirbhar hain ki **B kab khaali hota hai**, dabbon ke numbers par nahi.
- Sample 2 ek dabba dikhata hai jo A me rukta hai jabki B lagbhag khaali hai: jaldi le jaana koi move nahi bachaata, sirf kram todta.
- Agar har `-` apne `+` ke turant baad aaye, to har delivery theek ek dabba le jaati hai; agar saare `+` pehle aayein, to pehli delivery sab le jaati hai aur baaki kuch nahi. Dono me total barabar hai.

### Aam galtiyan

- B khaali na ho tab bhi A se B le jaana: naye dabbas purane ke upar baith jaate hain.
- B khaali hone par sirf ek dabba le jaana: sabse purana dabba A ke **neeche** hai, to poora A le jaana padta hai.
- Har delivery ke baad dabbas wapas A me rakhna: sahi numbers, galat moves, aur `O(q^2)` time.
- Dabbon ki jagah le jaane ke safar ginna.
- Dono crates khaali hone par khaali B se pop karna: `EMPTY` ki jagah crash.
- Koi move na hone par moves print karna bhool jaana.

### Apna code kaise test karo

Ek list aur `in_b` counter wala brute force likho, 1 se 30 lambai ki random command lists banao, aur dono outputs line dar line milao. Aisi lists bhi rakho jo `-` se shuru hon, jinme sirf `+` aur ant me ek `-` ho, aur jo baari-baari chalein. Upar ki saari aam galtiyan kuch sau random lists me dikh jaati hain.

### Do crates ya ek ring?

Asli program queue ko ek **ring** ki tarah bhi bana sakta hai, front index aur count wala array, jaise is module ke ring buffer problems me. Ring har operation ko worst case me bhi `O(1)` deta hai, sirf amortized nahi, aur kabhi koi item move nahi karta. To do crate wala version kyun seekhein? Kyunki kabhi-kabhi tumhare paas sirf stacks **hote** hain: apna minimum jaanne wala stack, undo states ka stack, ya do programs jo sirf push aur pop kar sakte hain. Two-stack queue kisi bhi extra taakat wale stack ko usi taakat wali queue bana deti hai, aur amortized daleel batati hai ki total me iska koi extra kharcha nahi.

### Hamare tests kaunse edge cases jaanchte hain

Kisi `+` se pehle `-`, akela dabba, beech me dono crates khaali paane wali deliveries, B me purane dabbas rehte hue naya dabba aana, barabar numbers, sabse chhote aur sabse bade numbers, saare pushes ke baad saari deliveries, seedha baari-baari, aur `5 · 10^4` commands.

### Interview follow-ups

- "`front()` jodo, jo sirf sabse purane dabbe ko dekhe." `pop` jaisa hi le jaana karo, phir B ka upar wala bina hataaye padho.
- "Kya ek command worst case me `O(1)` ho sakta hai, sirf amortized nahi?" Haan, zyada mehnat se: B khatam hone se pehle har command par thoda-thoda le jaana shuru karo. Ye bahut zyada code hai, aur kam hi chahiye hota hai.
- "Do queues se stack banao." Idea ulat jaata hai, par do me se ek operation har baar `O(n)` ho jaata hai, sirf amortized nahi.
- "Har dabbe ka wazan bhi hai; kisi bhi samay line ka sabse bhaari dabba batao." Har crate ka maximum alag rakho, min-stack ki tarah; line ka maximum dono me se bada hai.

**Reflection: niyam "sirf B khaali ho tab le jaao, aur tab sab kuch le jaao" ek saath do kaam karta hai. Ye kram sahi rakhta hai, kyunki B me hamesha sabse purane dabbas hain, aur cost chhoti rakhta hai, kyunki koi dabba do baar safar nahi karta. Jab tum daava karo ki kuch average me tez hai, to wo cheez dhoondho jo khatam hoti hai, yahan A se B ka safar, aur use poore run par gino.**
