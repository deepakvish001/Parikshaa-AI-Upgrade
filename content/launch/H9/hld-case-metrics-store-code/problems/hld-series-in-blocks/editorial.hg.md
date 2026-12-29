## Samasya

**Taaze points poore rakho aur purane chhote, aur sum aur alarm dono ko ek hi tareeke se padhne do.**

```text
Input                    Output
12                       stored
100 2                    stored
add scan.hub1 10 5       stored
add scan.hub1 90 7       2 16
add scan.hub1 130 9      2
total scan.hub1 50 131   1 9
shrink 199               2 12
total scan.hub1 50 131   refused
total scan.hub1 0 50     stored
add scan.hub1 60 4       refused
add scan.hub2 150 8      3
add scan.p8812 160 3
shrink 200
```

`shrink 199` 10 aur 90 ke points ko row (2, 12) bana deta hai. Phir 50 se 131 ka `total` sirf 130 wala point dekhta hai, kyunki row second 0 par khadi hai.

## Samasya samjho

- Range ke andar poora block apna count aur sum turant deta hai; points sirf kate hue block ke chahiye.
- Row count aur sum rakhti hai, average kabhi nahi. Alag size ke averages phir se jode nahi ja sakte.
- Series ki limit sirf naye naam par dekhi jaati hai. Jaane hue naam chalte rehte hain.

> **Note:** 5 points wali series ki entry utni hi mehngi hai jitni 5 million points wali ki. Isiliye store naam ginta hai, points nahi.

## Hal tak pahuncho

### Example 1: naye naam ka late point

Blocks 50 seconds ke, jagah 1 series ki, 100 tak sab chhota. `a` 99 ka point bhejta hai: mana, bahut der ho gayi. Agar `a` abhi series ban jaata, to `b` ke 100 wale achhe point ko jagah nahi milti.

**Kyun ye example?** Isliye `add` pehle block ke baare me poochta hai, phir jagah ke baare me, aur tab series banata hai.

### Brute force

Saare points ki ek seedhi list. Har sawaal use poora padhta hai, isliye sabse purana data har alarm ko dheema karta hai.

### Optimal

Har series ko block number se count, sum aur points ka map do. Poore store ke liye ek number rakho, pehla block jo chhota nahi hua; wo sirf badhta hai. `shrink` use aage le jaata hai aur usse pehle ke points ki lists hataata hai. Alarm har minute ke liye `total` se poochta hai aur pehle aise minute par rukta hai jo khaali ho ya limit se upar na ho.

## Code likho

Ek `Store` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(blocks) per question, plus the points of 2 cut blocks hai aur extra space O(points not shrunk + rows) hai.

Aam galti: Saare minutes ka ek average. Ek hi bahut kharaab minute use upar kheench deta hai, aur log us musibat ke liye jagaaye jaate hain jo kab ki khatam ho chuki. Aisi kuch raaton ke baad wo alarm padhna chhod dete hain.

**Size series ki ginti se badhta hai, baareeki umar se kam hoti hai, aur alarm har minute se alag poochta hai.**
