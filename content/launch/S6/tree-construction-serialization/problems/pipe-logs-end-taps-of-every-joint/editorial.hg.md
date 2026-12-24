## Samasya

**Do logs se pipes dobara banao aur har joint ke part ke dono sire batao.**

```text
Input       Output
5           4 1
4 1 3 5 2   2 2
4 1 2 5 3   4 2
            4 4
            5 2
```

Repair log 3 par khatam hota hai, to 3 main joint hai. Walking log me uska part sab kuch hai, 4 se 2 tak.

## Samasya samjho

- Walking log left, joint, right hai.
- Repair log left, right, joint hai.
- Kisi joint ka part walking log ka ek lagatar tukda hai, aur uske do sire chahiye.

> **Note:** Repair log hisaab ke liye bhi safe order hai, kyunki children pehle aate hain.

## Hal tak pahuncho

### Example 1: do side wala joint

Walking 2 1 3 aur repair 2 3 1 lo. Main joint 1 hai. Joint 2 uske left me aur joint 3 right me. Joint 2 ka 2 2, joint 3 ka 3 3, aur joint 1 pehla sira 2 se aur aakhri 3 se leta hai, to 2 3.

**Kyun ye example?** Isse dikhta hai ki har sira sirf ek side se aata hai.

### Brute force

Dono logs ko main joint par kaato aur har side solve karo. Har level par dhoondhne aur copy karne me n tak steps lagte hain, to lambi line me lagbhag n squared.

### Optimal

Repair log ko peeche se padho, jo joint, right, left deta hai, aur ulte walking log ke saath stack se children jodo. Phir repair log aage padho. Joint ka pehla sira uske left child ka pehla sira hai, ya wo khud. Aakhri sira right child se isi tarah aata hai.

## Code likho

Input padho, `jointEnds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pipe-logs-end-taps-of-every-jo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: child ko hi sira maan lena. Sira us side ke sabse neeche hota hai, ek kadam neeche nahi.

**Parent ke sire seedhe uske children ke siron se aate hain.**
