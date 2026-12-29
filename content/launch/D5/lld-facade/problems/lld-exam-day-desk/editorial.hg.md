## Samasya

**Ek desk se students ko bithao jo chaar systems se poochta hai, akele ya poore group ko.**

```text
Input          Output
8              give 7 1
hall 2         seat 1 paper 10b
student 7 10   seat 1 paper 10b
student 12 9   fees
owes 12 50     unknown
arrive a 7
arrive a 7
arrive b 12
arrive a 40
```

Roll 7 ko seat 1 ek baar milti hai aur dobara wahi jawab milta hai. Roll 12 ki fees baaki hai, aur roll 40 unknown hai.

## Samasya samjho

- Har system ek cheez jaanta hai: class, fees, seat ya paper.
- Desk jaanta hai ki ye kaise judte hain, aur kuch nahi.
- Seats is desk ke bina bhi badalti hain, isliye uski apni list jaldi galat ho jaayegi.

> **Note:** Facade systems ko taala nahi lagata. Office abhi bhi `Seating` ko seedhe chalata hai.

## Hal tak pahuncho

### Example 1: teen dost aur do khaali seats

Roll 5 pehle se baitha hai, roll 6 aur 8 nahi, aur do seats khaali hain. Group 5, 6, 8 ko sirf do seats chahiye, isliye 6 aur 8 baith jaate hain. Agar roll 8 ki fees baaki hoti to kisi ko seat nahi milti, roll 6 ko bhi nahi, jo list mein pehle hai.

**Kyun ye example?** Isse niyam ke dono hisse dikhte hain: sirf kam padti seats gino, aur pehle ko bithane se pehle sabko jaancho.

### Brute force

Desk apni seats ki list rakhe aur har dost ke liye `arrive` call kare. List mein doosra desk nahi hota. Aur teesra dost refuse ho to do pehle hi baith chuke hain.

### Optimal

Chaar objects rakho aur koi state nahi. Ek private method mein wo do jaanch hain jo akele student aur group dono ko chahiye. Group ke liye desk pehle sirf poochta hai: koi problem, kiske paas seat nahi, kya kaafi hain. Aakhri sawaal ke baad kuch fail nahi ho sakta, isliye saari seats ek saath di jaati hain.

```text
    desk a: ExamDesk        desk b: ExamDesk         office
       arrive, arriveGroup, leave      |               |
           |                           |               |
           +---------+-----------------+               |
                     v  the same four objects          |
      +-----------+-----------+-----------+            |
      v           v           v           v            |
   Students     Fees       Seating      Papers         |
   classOf      due        seatOf       paperFor       |
                           free, give  <---------------+
                           giveBack
```

## Code likho

Ek `ExamDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g) calls for a group of g hai aur extra space O(g) hai.

Aam galti: Poochna aur karna ek hi loop mein milana. Jawab `refused` sahi hai, par kuch doston ke paas ab seat hai, aur `free` ye dikha deta hai.

**Pehle sab poocho, phir kaam karo, aur state uske maalik ke paas rehne do.**
