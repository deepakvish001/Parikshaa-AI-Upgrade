## Samasya

**Search ko aise theek karo ki use sirf wahi dikhe jo abhi notice board par hai.**

```text
Input       Output
1           3 2 7 1
6 2 2 2     4 3 3 2
7 1 0 5 0
7 2 0 1 1
3 1 0 2 2
9 1 0 4 1
9 2 1 0 0
4 1 0 0 3
1 0
0 1
```

Toota program pehle question ke liye score 5 aur 4 wali rows leta hai. Pehli notice 7 ka purana text hai aur doosri notice 9 hai, jo hat chuka hai. Board asal mein 3 aur 7 deta hai.

## Samasya samjho

- Sabse bada version tay karta hai, log mein jagah nahi.
- Hatane wali row tabhi ginti hai jab wo apne notice ki sabse nayi row ho.
- Board par `k` se kam notices hon to sab return hote hain.

> **Note:** Sample ka doosra question toote program mein bhi sahi aata hai. Aisi galti jaldi wali jaanch mein chhup jaati hai.

## Hal tak pahuncho

### Example 1: ek notice, teen rows

Rows is kram mein aati hain: version 3 (text, score 4), version 1 (text, score 9), version 2 (hatana). Sabse bada version 3 hai, isliye notice score 4 ke saath board par hai. Purane 9 aur hatane wali row se farq nahi padta.

**Kyun ye example?** Yahan har lubhavna shortcut fail hota hai: sabse bada score, aakhri row, aur "kabhi bhi hataya gaya".

### Brute force

Har row ke liye log mein nayi row dhoondho. 20,000 rows par ye 400 million comparisons hain.

### Optimal

Steps ka kram hi ilaaj hai. Pehle notice aur phir version se sort karo, aur har notice ki aakhri row rakho. Phir jinka `gone` 1 hai unhe hatao. Tabhi score karo, saare questions ke liye ek matrix product se, aur `k` par cut karo. Bachi rows id ke kram mein hain, isliye stable sort ties suljha deta hai.

## Code likho

Input padho, `find_notices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + q · n · d) hai aur extra space O(q · n) hai.

Aam galti: Hatane wali rows ko pehle hi nikaal dena. Tab bachi hui sabse nayi row hatane se pehle ka text hai, aur mara hua notice wapas aa jaata hai.

**Pehle tay karo ki sach kya hai, phir usme search karo.**
