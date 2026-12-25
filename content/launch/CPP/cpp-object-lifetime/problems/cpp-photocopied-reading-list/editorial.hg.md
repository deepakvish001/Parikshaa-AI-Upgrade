## Samasya

**Kaunsi class se reading list ki har copy khud ko batati hai aur yaad rakhti hai ki original se kitni door hai?**

```text
Input   Output
4       photocopy
2 100   1 2 150
1 50    0 1 100
3       photocopy
4 7     photocopy
        2 2 107
        0 1 100
```

100 pages ki ek book judti hai. Request `1` list copy karti hai, to `photocopy` aata hai aur copy generation 1 aur do books dikhati hai. Original mein ab bhi ek book hai.

## Samasya samjho

- Jo function list ko by value leta hai wo apni copy par kaam karta hai.
- Jo function reference ya const reference leta hai wo kuch copy nahi karta.

> **Note:** copy constructor khud likho to jo member tum copy nahi karte wo apne aap copy nahi hota.

## Hal tak pahuncho

### Example 1: copy ki copy

20 aur 30 pages wali books ka original lo. Request `4 5` pehle use copy karti hai: nayi list mein dono books aur generation 1, aur `photocopy` print hota hai. Wo list phir by value jaati hai, to generation 2 wali doosri copy banti hai. Usmein 5 pages judte hain aur wo `2 3 55` dikhati hai.

**Kyun ye example?** generation har copy ke source se hi aa sakti hai, kisi fixed number se nahi.

### Brute force

Ek function khaali list banakar books ek ek karke jod sakta hai. Use books tak pahunch chahiye, aur jab C++ khud object copy karta hai, jaise by value parameter mein, to wo kabhi nahi chalta.

### Optimal

Copy constructor likho. Wo `const ReadingList& other` leta hai, `books` ko `other.books` se aur `gen` ko `other.gen + 1` se initialize karta hai, aur `photocopy` print karta hai. C++ ise har by-value argument par call karta hai. References kuch call nahi karte.

## Code likho

Ek `ReadingList` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * books) hai aur extra space O(books) hai.

Aam galti: copy constructor likhkar ek member bhool jaana, to copy bina books ke shuru hoti hai.

**Copy constructor poori default copy ki jagah leta hai, isliye har member khud copy karo.**
