## Samasya

**Bina rishte wale functions ki ek class ko teen classes mein baanto, jo apne apne numbers rakhein.**

```text
Input                         Output
6                             2-1
hostel ganga 8 80 30 4 3 50   yes
room ganga 17                 2280
floor ganga 17 20             2400
mess ganga 30 4               50
mess ganga 30 3
fine ganga 20
```

Room 17 se pehle 16 rooms hain, yaani 8 ke do poore floor, isliye label `2-1` hai. Mess 4 din se rebate deta hai, isliye 4 din par 120 kam aur 3 din par kuch nahi. Fine 50 par rukta hai.

## Samasya samjho

- `label` aur `sameFloor` dono floor ke rooms ki ginti padhte hain, aur koi nahi padhta.
- Mess ka bill apne teen numbers padhta hai, fine apne do.
- Har hostel ko har class ka ek object milta hai.

> **Note:** Jo cheezein saath badalti hain aur saath istemal hoti hain, unki class ko cohesive kehte hain.

## Hal tak pahuncho

### Example 1: paas paas ki do buildings

Ek building mein floor par 6 rooms hain, doosri mein 5. Room 6 pehli mein `0-6` hai aur doosri mein `1-1`. Phir se poocho to pehli ab bhi `0-6` kehti hai.

**Kyun ye example?** Ek hi sawaal ke do sahi jawab hain, isliye number object mein hi rehna chahiye.

### Brute force

Functions waise hi rakho aur har call par saare numbers do. Jawab sahi hain, par har caller ko pata hona chahiye ki saat numbers kahan jaate hain, aur kram ulat jaaye to pata nahi chalta.

### Optimal

Har function ke saath likho ki wo kaunse numbers padhta hai. Teen group dikhte hain, aur har ek class banta hai. Constructor numbers ek baar leta hai; methods sirf wo lete hain jo har sawaal mein badalta hai. Doosra hostel matlab bas objects ka doosra set.

```text
  before:  HostelUtils   roomLabel, sameFloor, messBill, lateFine
                         and every number of one hostel

  after:   RoomPlan           MessPlan            LateFine
           perFloor           rate, rebate,       perDay, cap
                              least
           label(room)        bill(days,          fine(days)
           sameFloor(a, b)         absent)

  a hostel = one object of each; ten hostels = ten of each
```

## Code likho

Ek `RoomPlan` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a question hai aur extra space O(1) for an object hai.

Aam galti: Functions hata dena par numbers static chhod dena. Classes saaf dikhti hain, par aakhri bana hostel sabke liye tay karta hai.

**Class tab achhi hai jab uske methods ko ek hi data chahiye.**
