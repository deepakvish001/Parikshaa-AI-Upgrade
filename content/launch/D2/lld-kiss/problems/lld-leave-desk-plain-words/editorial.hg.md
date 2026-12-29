## Samasya

**Har leave request ko ek saaf word do, aur lambi requests manager ko settle karne do.**

```text
Input                 Output
7                     approved
person asha 10        notice
ask asha casual 2 3   manager
ask asha earned 1 6   approved
ask asha study 5 20   3
settle asha yes       balance
left asha
ask asha sick 4 0
```

2 din turant approve hote hain. `earned` wali request der se aayi. 5 din wait karte hain, manager haan kehta hai, aur 3 din bachte hain, jo 4 ke liye kam hain.

## Samasya samjho

- Purane code ke teen bits teen sawaal hain: balance, notice, lambai.
- Waiting request kuch nahi kaat-ti, isliye manager ke jawab se pehle bache din kam ho sakte hain.
- Niyam ka kram tay karta hai ki kaunsa kaaran bataya jaaye.

> **Note:** `0x702` notice ki table thi, har kism ke chaar bits. Nayi kism ko 20 chahiye, aur chaar bits 15 par khatam ho jaate hain.

## Hal tak pahuncho

### Example 1: 8 din bache, `sick` ki 5 aur 3 din ki requests

5 din manager ka intezaar karte hain. 3 din turant approve hote hain, aur 5 bachte hain. Manager pehli par haan kehta hai: 5 bilkul fit hai, aur 0 bachte hain. Pehle ek din aur kat gaya hota to jawab `balance` hota.

**Kyun ye example?** Isse dikhta hai ki bache din do baar kyun dekhe jaate hain.

### Brute force

Packed number ko chauda karo aur masks jodo. Wo phir bhi paheli hai: na ke dono kaaran ek hi test mein hain, aur padh kar niyam koi nahi jaanch sakta.

### Optimal

Notice ko kism ke naam wali table mein rakho, aur 3 ki limit ko naam do. Phir `ask` mein har niyam ki ek line hai, niyam ke kram mein. Queue waiting din rakhti hai. Ye shape sahi hai kyunki code ab leave ke niyam ki tarah padha jaata hai: nayi kism ek entry hai, aur naya kaaran ek line.

```text
  LeaveDesk
  -----------------------------------------
  NOTICE    casual 2, sick 0, earned 7, study 20
  LONG      3
  left      days
  waiting   queue of days, oldest first
  -----------------------------------------
  ask(kind, days, notice)
  settle(agreed)
  left()
```

## Code likho

Ek `LeaveDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a request hai aur extra space O(w) for the waiting requests hai.

Aam galti: Kai din baad manager haan kahe tab `ask` wali purani check par bharosa karna. Tab tak bache din kam ho sakte hain aur 0 se neeche chale jaayenge.

**Aisa code likho jo thaka hua saathi pehli baar mein samajh jaaye.**
