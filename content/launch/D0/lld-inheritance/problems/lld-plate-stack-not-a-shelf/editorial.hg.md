## Samasya

**List jaisi class ke upar stack banao, par koi use list ki tarah istemal na kar sake.**

```text
Input             Output
9                 yes
new mess 3        yes
push mess 7       no
many mess 2 4 9   9 4 7
push mess 5       9
show mess         4
pop mess          1
top mess          2
room mess
size mess
```

Teen plates se stack bharta hai aur chauthi refuse hoti hai. `fromTop` dher ko upar se padhta hai: 9, 4, 7.

## Samasya samjho

- `Shelf` stack se zyada kar sakti hai, aur wahi dikkat hai.
- `pushAll` aur `moveTo` ya sab karte hain ya kuch nahi, isliye pehle jagah dekhte hain.
- `pushed` har plate ko ek baar ginta hai, chahe wo kaise bhi aayi ho.

> **Note:** Class ko tab extend karo jab child sach mein wo sab kar sake jo parent karta hai. Stack nahi kar sakta: use `insertAt` mana karna hai.

## Hal tak pahuncho

### Example 1: 2 ki limit wala stack jo `Shelf` ko extend karta hai

5 push karo, phir `insertAt(0, 8)` aur `insertAt(0, 3)` call karo. Ye parent ke methods hain, isliye chal jaate hain. Ab 2 wale stack mein teen plates hain, aur `pushed` 1 batata hai.

**Kyun ye example?** Limit aur ginti `push` mein sahi thi, par kisi ko `push` se guzarna hi nahi pada.

### Brute force

`Shelf` ko extend karo aur jo kam hai wahi likho. Code sabse chhota hai, aur stack ke har niyam ka ab ek pichhla darwaza hai.

### Optimal

Ek private `Shelf` rakho aur uski aakhri jagah ko top maano. `push` hi andar aane ka darwaza hai: wo jagah dekhta hai aur ginta hai. `pushAll` aur `moveTo` dekhte hain ki saari aa sakti hain, phir `push` use karte hain, isliye limit aur ginti ek hi baar likhi hai. `moveTo` ko doosre stack ka sirf `room` aur `push` chahiye.

```text
   PlateStack ---------------------> Shelf
   push, pushAll, pop, top    has a  add, insertAt
   size, room, pushed                removeAt, get, size
   fromTop, moveTo
        |
        | moveTo(other, count)
        v
   another PlateStack (used only through push and room)

   NOT:  PlateStack extends Shelf
```

## Code likho

Ek `PlateStack` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for push and pop, O(k) to put on or move k plates hai aur extra space O(n) hai.

Aam galti: `pushAll` mein ginna aur phir `push` mein bhi, jise wo call karta hai. Ginti wahin karo jahan plate andar jaati hai, aur kahin nahi.

**Jo sach mein wahi hai use inherit karo, jiski sirf zaroorat hai use andar rakho.**
