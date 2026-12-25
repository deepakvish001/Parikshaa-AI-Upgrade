## Samasya

**`Bus` ka order kya ho ki standard tools sahi bus chunein?**

```text
Input          Output
7              ok
add 41 10 30   ok
add 7 25 5     ok
add 19 10 50   7 19 41
list           7
go             19
first          41
last
```

Bus 7, 25 minutes late hai, to pehli. 19 aur 41 dono 10 late hain, aur 19 mein 30 ke muqable 50 riders hain. To list 7, 19, 41 hai.

## Samasya samjho

- Doosra rule tabhi lagta hai jab lateness barabar ho.
- Teesra rule tabhi jab pehle dono values barabar hon.
- `max` aur `>` usi `__lt__` se ulta karke chalte hain.

> **Note:** numbers alag hain, to koi do buses poori tarah barabar nahi.

## Hal tak pahuncho

### Example 1: poori tie

Bus 30 aur 10 dono 2 late hain aur 2 riders. Unki keys (-2, -2, 30) aur (-2, -2, 10) hain. Pehli do jagah barabar hain, to teesri faisla karti hai: 10 < 30, isliye bus 10 chhoti hai aur pehle nikalti hai.

**Kyun ye example?** isme aakhri rule akela kaam karta dikhta hai.

### Brute force

Saade records rakho aur har `go` par sabme dhoondho, worst case mein lagbhag 3000 guna 3000 steps. Rule bhi kai baar likhna padta hai.

### Optimal

Python sorting, heaps, `min` aur `max` ke liye `a < b` poochta hai, to ek `__lt__` kaafi hai. Rules ko key `(-late, -riders, no)` banao: minus se badi value pehle aati hai. Tuples jagah jagah compare hote hain aur tie par hi aage badhte hain, jo theek teen rules hain.

## Code likho

Ek `Bus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) per list hai aur extra space O(q) hai.

Aam galti: teeno comparisons ko `or` se jodna, jisse riders lateness ko hara dete hain.

**Ek sahi `__lt__` har us tool ke kaam aata hai jise order chahiye.**
