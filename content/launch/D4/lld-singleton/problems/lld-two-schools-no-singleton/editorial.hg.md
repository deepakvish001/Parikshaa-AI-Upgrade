## Samasya

**Global book ki jagah aisi book lao jo har school khud banaye aur apne desks ko de.**

```text
Input                  Output
8                      1
school north 100       2
admit north asha       0
admit north ravi       1
admit north asha       0
pay north 1 asha 40    asha ravi
pay north 1 ravi 500   160
owing north
total north
```

Ek school ke saath purana code bhi yahi kehta. Badla hua code yahi behaviour rakhe aur akeli book se azaad ho.

## Samasya samjho

- "School ke saare desk ki ek book" sachcha niyam hai. "Poore program mein ek" sirf suvidha thi.
- Roll, receipt aur dues school ke hain, isliye book mein hain. Liya hua paisa desk ka hai.
- Constructor ab saaf batata hai ki desk ko kya chahiye.

> **Note:** Object ko uski zaroorat ki cheez bahar se dena dependency injection kehlata hai.

## Hal tak pahuncho

### Example 1: ek warden ke do hostel

Hostel `ganga` ki fee 0 hai, `yamuna` ki 20. Tara ganga mein roll 1 par aati hai aur move karti hai: ganga khaali hai, aur yamuna mein uska roll 1 hai aur dues 20. Jab tak wo pay na kare, wapas jaana mana hai.

**Kyun ye example?** Wahi naam baari baari do books mein rehta hai, isliye koi bhi shared state dikh jaati hai.

### Brute force

`getInstance()` rakho aur har key ke aage school ka naam lagao. Phir har method ko ek aur argument chahiye, aur jo pehla bhoolega wo galat school mein likhega.

### Optimal

`getInstance()` hatao aur errors ke peeche chalo: har class apne constructor wali book istemal kare. Book banane aur uske aas paas sab jodne ki ek hi jagah `School` hai. Do school phir bas do objects hain, koi naya niyam nahi chahiye. `transfer` pehle dono books se poochta hai, tabhi student ko ek se nikaal kar doosri mein daalta hai.

```text
  School "north"                     School "south"
  makes one Book, passes it on       makes its own Book
    |                                  |
    +--> Admissions(book, fee) --+     +--> Admissions --+
    +--> FeeDesk(book)  0..* ----+     +--> FeeDesk -----+
    +--> Report(book) -----------+     +--> Report ------+
                                 |                       |
                                 v                       v
                               Book                    Book
                       dues, rolls, receipts   dues, rolls, receipts

  north.transfer(name, south): out of one Book, into the other
```

## Code likho

Ek `School` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command, O(n) for a report hai aur extra space O(n) for n students hai.

Aam galti: Book har jagah pass karna, par `School` khud use global se le. Constructors saaf dikhte hain, aur dono school ek hi book mein likhte hain.

**Shared object ek jagah bane, aur baaki sabko diya jaaye.**
