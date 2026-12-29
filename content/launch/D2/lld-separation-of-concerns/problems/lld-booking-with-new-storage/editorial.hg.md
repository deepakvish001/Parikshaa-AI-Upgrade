## Samasya

**Niyam, storage aur words ko ek ek class do, taaki ek badle aur baaki waise hi rahein.**

```text
Input                Output
8                    1 g1 booked
book g1 hall 9 11    2 g2 clash
book g2 hall 10 12   3 g2 booked
book g2 hall 11 12   4 g2 moved
move g2 12 14        5 hall 9-11 g1
day hall             6 hall 12-14 g2
cancel g1            7 g1 cancelled
cancel g1            8 g1 unknown
day court            9 court free
```

Desk ek ek word mein jawab deta hai, aur screen aage id lagati hai. `day` hall ke liye do lines bhejta hai aur court ke liye `free` wali line.

## Samasya samjho

- Teer ek hi taraf jaate hain: screen desk ko jaanti hai, desk store ka interface jaanta hai, aur store kisi ko nahi jaanta.
- Desk har sawaal par store se naya poochta hai, isliye do desk hamesha ek baat kehte hain.
- `all()` kram ka koi vaada nahi karta, isliye sort karna desk ka kaam hai.

> **Note:** `phone` bina screen ke desk istemal karta hai. Ye sirf isliye ho sakta hai kyunki desk kuch nahi likhta.

## Hal tak pahuncho

### Example 1: ek badminton court

Store mein a 8 se 10 hai aur b 12 se 14. `move(a, 13, 15)` a ko dhoondta hai, chahi hui booking banata hai aur use sirf b se milata hai. Clash hai, isliye store ko chhua nahi jaata aur a ab bhi 8 se 10 hai. `move(a, 9, 11)` sirf apne purane time se takraata hai, isliye `moved` hota hai.

**Kyun ye example?** Mana hua move dikhata hai ki check badlaav se pehle kyun aata hai.

### Brute force

Purane script ki copy banao aur list wali lines badlo. Overlap ka niyam ab do scripts mein hai. Ek mein sudhaari galti doosre mein reh jaati hai.

### Optimal

Data ko chhune wala sab kuch teen methods ke peeche rakho aur saare sentences screen mein. Desk mein jo bachta hai wahi domain hai: overlap, ids, checks ka kram. Wo har us store par chalta hai jo interface ka vaada nibhaye, us par bhi jo har baar naye objects banata hai.

```text
  BookingScreen --------> BookingDesk --------> «interface»
   book, move              book, move           BookingStore
   cancel, day             cancel, day          add, remove, all
      |                    (the rules)            ^        ^
      v                                           |        |
  «interface»                              MemoryStore   RowStore
   Output                                                (the program's)
    line(text)
      ^
      |
  NumberedOutput (the program's)
```

## Code likho

Ek `BookingDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) for a day, O(n) otherwise hai aur extra space O(n) hai.

Aam galti: Time bachane ke liye constructor mein store ek hi baar padhna. Phir desk ke paas doosra sach hota hai, aur wo aisa ghanta book karta hai jo phone pehle hi de chuka hai.

**Storage badla gaya, ye niyamon ko pata bhi na chale.**
