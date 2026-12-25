## Samasya

**Wo desks batao jahan kabhi na rukne wala theek `t` minute baad ho sakta hai.**

```text
Input     Output
5 3 1 3   2
1 2       2 4
2 3
3 4
```

Teen minute odd hai, aur desk 1 se desks 2 aur 4 tak 1 aur 3 minute ke odd raaste hain.

## Samasya samjho

- Har minute ek aisle; rukna mana hai.
- `t` `10^18` tak ho sakta hai.
- Bina aisle wali desk par wo sirf minute 0 par hai.

> **Note:** Aisle par jaakar wapas aane me theek 2 minute lagte hain.

## Hal tak pahuncho

### Example 1: poonch wala triangle

Desks 1, 2, 3 ek triangle banate hain aur desk 4 desk 3 se latki hai. Desk 1 se desk 4 ka even raasta 1, 3, 4 hai, 2 minute ka, aur odd raasta 1, 2, 3, 4 hai, 3 minute ka. To minute 2 se aage har minute desk 4 mumkin hai.

**Kyun ye example?** Isse dikhta hai ki odd loop dono tarah ke raaste deta hai, aur sirf shortest distance kaafi nahi.

### Brute force

Mumkin desks ka set rakho aur use ek-ek minute aage badhao. Set lagbhag 2n minute baad hi set hota hai, aur har minute saari aisles tak lag sakta hai: billions steps.

### Optimal

Agar desk v tak k minute ka raasta hai, to k + 2, k + 4 ke raaste bhi hain, ek aisle par jaakar lautne se. To har desk ka sabse chhota even aur sabse chhota odd raasta chahiye. (Desk, parity) states par BFS dono nikaalta hai: har aisle ek parity se doosri par le jaati hai. Phir desk v mumkin hai agar t ki parity wala raasta ho aur t se bada na ho. Ek khaas case: desk s par aisle na ho aur t 0 se bada ho, to kuch mumkin nahi.

## Code likho

Input padho, `possibleDesks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-hall-invigilator-desk-at-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: desks ko sirf ek distance se colour karna. Odd loop desk ko even aur odd dono minutes par mumkin bana deta hai.

**Exact step count ho to (node, parity) par search karo.**
