## Samasya

**Batao ki tag x tree me hai ya nahi, aur raaste me kitne tag padhe.**

```text
Input    Output
6        1 4
50 2 3
30 4 5
80 0 0
20 0 0
40 6 0
35 0 0
35
```

Raasta 50, 30, 40, 35 hai. Chautha tag wahi hai jo chahiye, isliye jawab `1 4` hai.

## Samasya samjho

- Chhote number left me, bade number right me hote hain.
- Jis node par khade ho wo ek padha hua tag gina jaata hai.
- Raasta node 0 tak pahunch jaaye to number tree me nahi hai.

> **Note:** Ek comparison poori ek taraf ko hata deta hai, isliye zyadatar shelf chhute hi nahi.

## Hal tak pahuncho

### Example 1: ek gayab bag

Upar tag 8 hai, left me 3 aur right me 12, aur 10 maanga gaya. 8 padho: 10 bada hai, right jao. 12 padho: 10 chhota hai, left jao. Wahan shelf nahi hai. Jawab `0 2` hai.

**Kyun ye example?** Isse dikhta hai ki fail hone wali search me bhi raaste ke tags ginte hain.

### Brute force

Pehle har node ka level nikaal kar har tag dekh sakte ho. Ek sawal ke liye saare 30000 shelf padhne padte hain.

### Optimal

Current node ke liye ek variable rakho. Jab tak wo 0 nahi, count me 1 jodo aur milao. Match ho to lauto. Warna x chhota ho to left child par aur bada ho to right child par jao. Kaam tree ki height jitna hai.

## Code likho

Input padho, `findToken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cloakroom-tags-read-for-a-bag-run]]

Time complexity O(h), h is the height of the tree hai aur extra space O(1) hai.

Aam galti: nodes ki jagah moves ginna, jisse count ek kam aata hai.

**Search tree me har comparison ek taraf chunta hai.**
