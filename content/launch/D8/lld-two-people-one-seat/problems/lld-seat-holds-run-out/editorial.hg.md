## Samasya

**Bahut threads ke beech ek seat ko ek insaan ke liye diye hue minute tak rakho.**

```text
Input           Output
8               yes
desk 5 a1 a2    no
hold a1 meera   yes
hold a1 ravi    sold
at 4            1
pay a1 meera    unknown
state a1
count
state a9
```

Minute 0 ka hold 5 minute chalta hai, isliye minute 4 abhi uske andar hai. Meera pay karti hai, `a1` sold hai, `a2` bachi hai, aur `a9` hai hi nahi.

## Samasya samjho

- Hold mein uska pehla minute shaamil hai, ant wala minute nahi.
- Payment ke liye chalta hua hold chahiye, sirf sahi naam nahi.
- Kisi bhi minute par seat free, held ya sold hai, ek saath do kabhi nahi.

> **Note:** Clock bahar se diya jaata hai, isliye program time ko haath se badha sakta hai. Isi ko dependency injection kehte hain.

## Hal tak pahuncho

### Example 1: seat `c2`, 10 minute ke hold

Anu minute 20 par `c2` hold karti hai, isliye ant 30 hai. 29 par uska payment chal jaata. 30 par Anu pay karti hai aur Dev usi pal hold karta hai. Lock pehle kisi ko bhi mile, jawab wahi hai: Anu ka hold khatam, Dev ka hold naya hai aur 40 par khatam hoga.

**Kyun ye example?** Ant wale minute par dono ke paas ye sochne ki wajah hai ki seat unki hai.

### Brute force

Har call se pehle saare purane hold hatao. Sahi hai, par ek seat ka ek sawaal poore hall mein ghoomta hai.

### Optimal

Chhota sa `Seat` apna holder, apna ant aur sold hai ya nahi jaanta hai, aur khud batata hai ki diye minute par khaali hai ya nahi. `HoldDesk` lock leta hai, clock ek baar padhta hai, seat se poochta hai aur likhta hai. Timer nahi chahiye, isliye koi doosra thread der se nahi aa sakta.

```text
  thread 1 --+
  thread 2 --+--> HoldDesk ---------------> «interface» Clock
  thread 3 --+    - mutex, minutes            now()
                  hold, pay, release            ^
                  state, freeCount              |
                      | 1..*              HandClock (the program's)
                      v
                    Seat (holder, end, sold)
```

## Code likho

Ek `HoldDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log s) for a call, O(s) for freeCount hai aur extra space O(s) hai.

Aam galti: Seat padhna, clock se poochne ke liye lock chhodna, aur likhne ke liye phir lock lena. Tab tak seat kisi aur guest ke paas hoti hai.

**Purane ko hatane ki zaroorat nahi, bas us par kabhi bharosa mat karo.**
