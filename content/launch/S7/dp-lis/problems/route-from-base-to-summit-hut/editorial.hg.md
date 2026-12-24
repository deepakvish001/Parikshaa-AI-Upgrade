## Samasya

**Post 1 se post n tak ka sabse lamba badhta route print karo, barabari me chhote post numbers.**

```text
Input         Output
6             4
2 7 3 4 1 8   1 3 4 6
```

2 se route 3, 4 aur phir 8 jaata hai. Pehle 7 chunne se sirf 2, 7, 8 milta.

## Samasya samjho

- Post 1 aur post `n` har route ka hissa hain.
- Post numbers print karne hain, heights nahi.
- Har halt pichhle se strictly uncha hona chahiye.

> **Note:** `n > 1` ke liye route tabhi hota hai jab post `n` post 1 se uncha ho.

## Hal tak pahuncho

### Example 1: barabar size ke do routes

Heights 1, 5, 2, 6, 3, 9. Peeche se reach 4, 3, 3, 2, 2, 1 hain. Post 1 ke baad 3 chahiye: post 2 (height 5) ke paas hai. Phir 2 chahiye: post 4 (height 6). Phir post 6. Route 1 2 4 6 hai.

**Kyun ye example?** Heights 1, 2, 3, 9 bhi utna hi lamba hai, par post 2 post 3 se pehle aata hai, to pehla route jeetta hai.

### Brute force

Beech ke posts ka har set try karke sabse lamba badhta rakho. Har post par ye dugna hota hai.

### Optimal

Pehle har post ke liye nikaalo ki wahan se hut tak badhta route kitna lamba ho sakta hai. Peeche se scan aur binary search ye karte hain. Phir aage se jawab banao: sabse pehla post lo jo uncha ho aur jiski length theek utni ho jitni chahiye. Use jaldi lene se length kabhi nahi ghatti.

## Code likho

Input padho, `bestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:route-from-base-to-summit-hut-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kahin bhi sabse lambi badhti chain nikaal kar dono end posts jod dena, jisse heights ka kram toot sakta hai.

**Sabse chhote positions chahiye to pehle jaano ki har position se kitna aage ja sakte ho.**
