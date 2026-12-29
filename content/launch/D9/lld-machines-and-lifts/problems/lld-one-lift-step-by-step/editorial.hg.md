## Samasya

**Ek hi direction mein requests poori karo jab tak aage kuch na bache, har call mein ek chhota step.**

```text
Input        Output
11           yes
new 9 0      yes
board hall   no
press 3      3 up
call 5 up    hall 3
press 12     open 3
go 3         5
step         hall 5
waiting      5 up
go 3         5 up
where        idle 5
step
```

Pehli lift 1 aur 2 se hokar 3 par jaati hai, khulti hai, aur 5 tak jaati hai. Wahan direction `up` hi rehti hai jab tak kisi step ko request na mile.

## Samasya samjho

- Request matlab floor aur kism. Sirf floor se lift ko pata nahi chalta ki kise khada chhodna hai.
- `ahead` har kism ki request dekhta hai, kyunki upar ki `down` call bhi aage jaane ki wajah hai.
- Pehle requests hatti hain, panels ko khabar sabse baad mein. Panel turant button daba sakta hai.

> **Note:** Lift sirf `Panel` interface ko jaanti hai; board ya robot kya karta hai, ye unka kaam hai.

## Hal tak pahuncho

### Example 1: hostel ki lift, subah ka waqt

Lift 2 par hai aur upar jaa rahi hai. Floor 4 par `down` call hai, floor 6 par press. 4 par aage kuch hai, isliye nikal jaati hai. 6 par khulti hai. Ab aage kuch nahi aur 4 peeche hai, isliye mudti hai, 5 aur 4 par aati hai, aur khulti hai.

**Kyun ye example?** Ek hi floor ko do jawab milte hain, aur farq sirf `ahead` ka hai.

### Brute force

Floors ki list rakho aur hamesha sabse paas wale par jao. Chhota hai, par direction kho jaati hai, aur door wale log hamesha wait kar sakte hain.

### Optimal

Floor se uski khuli kismon ka map rakho. `step()` niyamon ki tarah padha jaata hai: idle, open, ya move. Chhote private methods batate hain ki aage kuch hai ya nahi aur kidhar mudna hai, isliye har niyam ek hi jagah hai, aur bahar se map ko koi nahi chhoo sakta.

```text
   Lift ------------------------> «interface» Panel
   press, call, step       0..*    opened(lift, floor)
   floor, direction, waiting          ^          ^
     |                                |          |
     | floor -> open kinds          Board      Robot
     v                             (prints)  (presses a button)
   { 3: inside, up }              both are the program's own
   { 7: down }
```

## Code likho

Ek `Lift` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a step hai aur extra space O(r) hai.

Aam galti: Badlaav ke beech mein panels ko call karna. Jo panel yahi floor phir dabata hai, uski request mit jaati hai.

**Kisi ko batane se pehle apni state ka badlaav poora karo.**
