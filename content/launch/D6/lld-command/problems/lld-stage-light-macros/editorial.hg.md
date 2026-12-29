## Samasya

**Doosri commands se ek command banao, aur wo khud ko undo bhi kare.**

```text
Input            Output
7                40 0 70 0
set m1 red 40    0 0 0 0
set m1 gold 70   -
run m1
show
undo m1
show
diary
```

Ek run red aur gold badalta hai; ek undo dono ko wapas laata hai, pehle gold aur phir red.

## Samasya samjho

- `Macro` ke paas wahi do methods hain jo har command ke paas hain, isliye macro ke andar macro aa jaata hai.
- Ulta undo karne se har command ko board waisa hi milta hai jaisa uske apne run ke theek baad tha.
- Ek object kai baar chal sakta hai, isliye uski yaad ek field nahi, ek stack hai.

> **Note:** Ye Command aur Composite saath mein hain: poora group aur uske hisse ek hi call ka jawab dete hain.

## Hal tak pahuncho

### Example 1: school ke natak ka aakhri scene

Blue 5 par hai. Ek macro blue ko 20 aur phir 80 karta hai. Run mein pehli command 5 rakhti hai aur doosri 20. Ulta undo karne par 20 aur phir 5 aata hai. Seedha undo karte to 5 aur phir 20 aata, aur lamp galat level par reh jaata.

**Kyun ye example?** Ek lamp do baar set hona sabse chhota case hai jisme kram dikhta hai.

### Brute force

Macro har command ki kism dekhe aur lamps khud wapas set kare. Tab use har kism pata honi chahiye, aur program ka `Say` kabhi undo nahi hota.

### Optimal

`SetLevel` `run` mein purana level push karta hai aur `undo` mein pop. `Macro` apni list copy karta hai, copy chalata hai aur use push karta hai. Uska `undo` ek copy pop karke aakhri se pehle tak `undo` call karta hai. Macro sirf interface jaanta hai, aur har run ka apna record hai.

```text
                «interface» Command <--------+
                 run(), undo()               |
                 ^     ^     ^               | 0..*
                 |     |     |               |
          SetLevel    Say   Macro -----------+
          old levels   |    add(command)
             |         |    commands, runs not undone
             v         +-- (the program's)
           Board
        get, set
```

## Code likho

Ek `Macro` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a run or an undo of k commands hai aur extra space O(k) for each run not undone hai.

Aam galti: `undo` mein abhi wali list par chalna. Run ke baad koi command judi ho to wo bhi undo ho jaati hai, jabki wo kabhi chali hi nahi.

**Jo group ek member ki tarah chalta hai, wo har us jagah lag sakta hai jahan ek member lagta hai.**
