## Samasya

**Kai restaurants ek saath chalao, har ek apne diye gaye menu, kitchen aur till ke saath.**

```text
Input             Output
17                ok
menu m            ok
price m poha 30   full
price m chai 10   unknown
cashier t         4 poha
kitchen k m t 2   30
order k 4 poha    4 chai
order k 4 chai    -
order k 5 chai    40
order k 5 dosa    0
cook k            40
due t 4           0
cook k
cook k
pay t 4
due t 4
cash t
waiting k
```

Dono waiting jagah table 4 ne le li, isliye table 5 ka order `full` hai. Poha aur chai pakne par charge hote hain, 30 aur 10. Payment 40 ko cash mein le jaata hai.

## Samasya samjho

- Jo dish menu par nahi wo `unknown` hai, bhari kitchen mein bhi: menu se pehle poocha jaata hai.
- Daam order ka hissa hai, isliye wo dish ke saath queue mein rukta hai.
- Kitchen apne till ko sirf `Till` ke roop mein jaanta hai. Wo cashier, diary ya kuch naya ho sakta hai.

> **Note:** Object ko uski zaroorat ki cheez dena dependency injection kehlata hai. Iske liye framework nahi, bas constructor chahiye.

## Hal tak pahuncho

### Example 1: do kitchens aur ek cashier wala food court

Snack kitchen 10 ki chai pakata hai aur south kitchen 60 ka dosa, dono table 7 ke liye. Dono usi ek cashier par charge karte hain jo unhe diya gaya, aur wo ab 70 kehta hai. Apne cashier wala teesra kitchen usme kuch nahi jodta.

**Kyun ye example?** Kya shared hai aur kya nahi, ye isse tay hota hai ki kaun kisko diya gaya.

### Brute force

`Shared` rakho aur har key mein restaurant ka naam jodo. Jawab sahi ho sakte hain, par saara code ab bhi ek global jagah mein haath daalta hai, aur har naye field ko wahi dhyaan chahiye.

### Optimal

Poocho ki har field ka maalik kaun hai. Daam `Menu` ke, baaki paise aur cash `Cashier` ke, waiting dishes `Kitchen` ki. Kitchen ko baaki dono chahiye, isliye wo use milte hain. Jo code objects banata hai wahi unhe jodta hai, aur kisi aur ko nahi pata ki kitne restaurants hain.

```text
  before:  Menu, Kitchen, Cashier ----> Shared (static, one for all)

  after:                 Kitchen
                 order, cookNext, cancel, waiting
                  |  size, waiting dishes   |
        asks for a price                 charges a table
                  v                         v
                Menu                  «interface» Till
        setPrice, remove, price       charge(table, rupees)
                                        ^            ^
                                     Cashier       Diary
                              due, pay, cash     (the program's)
```

## Code likho

Ek `Kitchen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for most calls, O(w) for a cancel with w dishes waiting hai aur extra space O(w) hai.

Aam galti: Kitchen ko apna cashier khud banane dena ya menu ki copy karne dena. Globals chale gaye, par kitchen ab till share nahi kar sakta aur naya daam nahi dekhta.

**Jo chahiye wo do, phir kisi object ko pata nahi hona chahiye ki aur kitne hain.**
