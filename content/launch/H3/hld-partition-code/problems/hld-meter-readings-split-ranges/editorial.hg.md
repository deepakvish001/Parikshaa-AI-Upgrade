## Samasya

**Numbers ko ek doosre se lagi ranges me rakho, zyada bhari range ko aadha kaato, aur kisi number ki range dhoondho.**

```text
Input        Output
13           70 1
3            split 1 2 40
add 40       39 1
add 10       40 2
add 70       split 2 3 70
find 70      scan 2 3
add 20       scan 1
find 39      scan 2
find 40
add 55
add 90
scan 45 75
scan 0 5
scan 40 40
```

Chaar meters ke baad partition 1 40 par kat jaata hai. 40 ka sawaal ab 2 par jaata hai aur 39 ka 1 par, jabki meter 39 hai hi nahi.

## Samasya samjho

- Ranges ke beech koi khaali jagah nahi: har number ka, rakha ho ya nahi, theek ek partition hai.
- Partition ka number batata hai ki wo kab bana, ye nahi ki wo kahan khada hai.
- Paas paas ke meters saath rehte hain, isliye scan thode se partitions se poochta hai. Hashing me sabse poochna padta.

> **Note:** Bantwaara ek partition ka lagbhag aadha hissa hilata hai aur kisi aur ko nahi chhoota. Isiliye store chalte chalte aise badh sakta hai.

## Hal tak pahuncho

### Example 1: do bantwaaron ke baad directory

`limit` 2 lo aur 30, 10, 20 add karo: partition 1 ke paas 10 rehta hai, partition 2 20 se shuru hota hai. 15 aur 12 add karo: partition 1 me 10, 12, 15 hain aur wo 12 par bantta hai. Left se right starts 0, 12, 20 hain aur numbers 1, 3, 2.

**Kyun ye example?** Sabse naya partition beech me khada hai. Number ka kram range ka kram nahi hai.

### Brute force

Har sawaal par saare starts dekho. `limit` 1 aur hazaaron meters par har baar hazaaron starts padhne padte hain.

### Optimal

Starts, numbers aur meters ko teen lists me left se right rakho. `bisect_right(starts, x) - 1` us aakhri start ki jagah hai jo `x` se bada nahi hai. Bantwaara teeno lists me purani jagah ke bagal me insert karta hai. Scan numbers ka wo tukda hai jo `low` ki jagah se `high` ki jagah tak hai.

## Code likho

Ek `Ranges` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log s) to find, O(limit + s) for a split, for s partitions hai aur extra space O(k + s) hai.

Aam galti: Scan ko span ke andar wale pehle `start` se shuru karna. `low` ko sambhalne wala partition lagbhag hamesha pehle shuru hua hota hai, aur uske meters bill se chhoot jaate.

**Ranges paas ki keys padhna sasta karti hain; keemat ye hai ki badhti hui keys sab aakhri partition par girti hain.**
