## Samasya

**Register object ho to uske labels kis order mein nikalte hain?**

```text
Input         Output
4             3:4 12:2 guest:2
add guest 2
add 12 1
add 3 4
add 12 1
```

`guest` pehle add hua, par 3 aur 12 whole numbers hain, isliye wo number order mein pehle aate hain. Room 12 mein do baar ek roti judi, to 2 dikhta hai.

## Samasya samjho

- Order label ke dikhne par bhi depend karta hai, sirf aane ke time par nahi.
- Hataya hua label apni purani jagah kho deta hai.

> **Note:** `007` saat likhne ka normal tareeka nahi, isliye wo shabd ki tarah chalta hai.

## Hal tak pahuncho

### Example 1: ek chhoti shaam

`{}` se shuru karo. `chef`, phir `8`, phir `02`, phir `4` add karo. Object pehle `4`, `8` deta hai, phir `chef` aur `02` aane ke order mein. Ab `chef` delete karke dobara add karo: order `4`, `8`, `02`, `chef` ho jaata hai.

**Kyun ye example?** isme dono tarah ke labels, leading zero aur jagah badalne wala label hai.

### Brute force

Labels ka array rakho. Delete par label dhoondh kar splice karo; aakhir mein normal numbers nikaal kar sort karo aur aage rakho. Chalta hai, par har baar dhoondhna O(q) hai, aur normal number ka rule galat karna aasaan hai.

### Optimal

Plain object bilkul yahi rule follow karta hai. Jodne ko `book[label]`, key ko poori tarah hatane ko `delete`, aur language ke tay order mein pairs padhne ko `Object.entries` use karo.

## Code likho

Input padho, `readRegister` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: ye sochna ki keys hamesha add hone ke order mein hi nikalti hain.

**Number jaisi keys aage kood jaati hain; `007` nahi koodta.**
