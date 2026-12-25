## Samasya

**Ek stall food counter aur game counter dono ho aur phir bhi uska cash box ek ho, ye kaise?**

```text
Input      Output
1 3        won
10         0 0 2 1
s 1 20 2   0
g 1 5 55
c 1
```

Cash 10 hai, sale ke baad 50, fee ke saath 55. Prize 55 hai, isliye box khaali ho jaata hai aur dono counters 0 padhte hain.

## Samasya samjho

- Dono counters wahi `cash` padhte hain, isliye check ke pehle do numbers hamesha barabar hote hain.
- Prize tab milta hai jab fee milaakar cash kam se kam prize jitna ho.

> **Note:** har stall ka box apna hai; do stalls kabhi share nahi karte.

## Hal tak pahuncho

### Example 1: sale ke paise se prize

0 rupaye se ek stall kholo. 30 ki ek plate becho: box mein 30. Phir fee 5 aur prize 35 ka game: fee se 35 ho jaata hai, jo kaafi hai, isliye prize diya jaata hai aur box mein 0 bachta hai. Do box hote to game wale box mein sirf 5 hota aur prize mana ho jaata.

**Kyun ye example?** ek counter par kamaya paisa doosre par kharch hota hai.

### Brute force

Har counter ko apna box do aur har call ke baad paisa udhar le jao. Ek jagah chhootna aasaan hai, aur phir dono counters alag cash batate hain.

### Optimal

Saada inheritance ek `CashBox` `FoodCounter` ke andar aur doosra `GameCounter` ke andar rakhta hai, to `ComboStall` mein do box hote. Dono counters mein `virtual public CashBox` likhne se dono ek hi box share karte hain. Shared virtual base ka ek khaas rule hai: use sabse neeche wali class banati hai. Isliye `ComboStall` `: CashBox(start)` likhta hai; counters `CashBox` ko jo bhi dein wo ignore hota hai.

## Code likho

Ek `ComboStall` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + m) hai aur extra space O(m) hai.

Aam galti: shuru ka paisa counter ke constructor ko dena aur sochna ki wo shared box tak pahunchega. Box tab 0 se khulta hai.

**Ek shared base ke liye `virtual` chahiye, aur use aakhri class banati hai.**
