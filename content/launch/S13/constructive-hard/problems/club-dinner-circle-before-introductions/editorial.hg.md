## Samasya

**Saare members ko aaj ke doston ke gole me bithao, partners bagal me.**

```text
Input    Output
6 10 1   3 2 1 5 4 6
1 2
2 3
1 4
2 4
1 5
3 5
4 5
2 6
3 6
4 6
4 5
```

Members 2 aur 5 ke 4 + 3 = 7 dost hain, aur 7 hi n + q hai, isliye unhe milwaya ja sakta hai. Aage aur introductions hote hain. Print hua gola unme se kisi ka use nahi karta.

## Samasya samjho

- Introductions sirf input ke baare me ek vaada hain. Gola unka use nahi kar sakta.
- Introductions ke kram se ant ka result nahi badalta.

> **Note:** Kuch members ke aaj bahut kam dost ho sakte hain, isliye dost se dost tak chalna atak jaata hai.

## Hal tak pahuncho

### Example 1: ek kadam peeche

n = 5, q = 0 aur gola 1 2 3 4 5 lo, jisme 5 aur 1 ki dosti hatti hai. Ise 1 se 5 tak line ki tarah padho. Agar 3, 5 ka dost hai aur 4, 1 ka dost hai, to 1 2 3 ko ulta karo: 3 2 1 4 5. Naye padosi 1-4 aur 5-3 hain.

**Kyun ye example?** Toote pair ke alawa sirf ek pair gole se jaata hai, aur dono naye pairs purane dost hain.

### Brute force

Saare gole try karo. 200 members ke liye ye kabhi khatam nahi hota.

### Optimal

Saare introductions karo aur unhe number do. Ab sab dost hain, isliye partners ko saath rakhne wala koi bhi gola chalta hai. Introductions ko aakhri se pehle tak hatao. Maano number `t`, `u` aur `v` ke beech tha, aur wo bagal me baithe hain. Gole ko `v` se `u` tak line ki tarah padho. Isme padosiyon ke beech `n - 1` jagah hain. Jagah `x`, `y` achhi hai agar `t` se pehle `x`, `u` ko jaanta tha aur `y`, `v` ko. `u` aur `v` ke dost milkar kam se kam `n + q` the, isliye kam se kam `q + 1` jagah achhi hain. Unme se ek partner pair nahi hai. Hissa `v ... x` ulta kar do.

## Code likho

Input padho, `seatCircle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:club-dinner-circle-before-intr-run]]

Time complexity O(n^3) at most, far less in practice hai aur extra space O(n^2) hai.

Aam galti: gole ko seedhe aaj ke doston se theek karna. Ginti sirf har introduction se theek pehle ke waqt ke liye chalti hai.

**Agar koi niyam aasan case tak le jaata hai, to aasan case solve karo aur niyam ko ek ek kadam peeche hatao.**
