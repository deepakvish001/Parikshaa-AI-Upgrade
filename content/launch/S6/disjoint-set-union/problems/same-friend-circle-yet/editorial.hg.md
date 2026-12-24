## Samasya

**Har sawaal par batao ki do students ab tak ki dostiyon se jude hain ya nahi.**

```text
Input   Output
4 5     no
1 1 2   yes
1 3 4
2 1 3
1 2 3
2 1 3
```

Pehli do lines ke baad do circles hain. Students 1 aur 3 alag circles me hain, to jawab no hai. 2 aur 3 ki dosti circles ko jod deti hai, aur agla jawab yes hai.

## Samasya samjho

- Circle wo group hai jo doston ki chain se juda hai.
- Dostiyan sirf judti hain, kabhi tootti nahi.
- Sawaal ko sirf apne upar wali lines dikhti hain.

> **Note:** Circles sirf milte hain, alag nahi hote. Disjoint set union theek isi kaam ke liye hai.

## Hal tak pahuncho

### Example 1: ek chain jo gap bhar deti hai

5 students lo. Dostiyan 1-5 aur 2-4 do circles banati hain. 5 aur 4 ke sawaal ka jawab no hai. Ab 5 aur 2 dost bante hain. Dono circles ke leaders jud jaate hain, to 5 aur 4 ka jawab yes hai, jabki wo seedhe dost kabhi nahi bane.

**Kyun ye example?** Aakhri sawaal wale students teen kadam door hain, isliye sirf seedhi dosti check karna kaafi nahi.

### Brute force

Har student ka circle label rakho. Har dosti par saare students dekho aur ek circle ka label badlo. 100000 students aur 50000 lines par ye 5 billion steps hain.

### Optimal

Har student ek parent ko point karta hai, aur leader khud ko. Leader dhoondne ke liye upar chalo aur har node ko uske grandparent par laga do. Jodne ke liye dono leaders nikaalo aur chhote circle ko bade ke neeche latkao. Do students tabhi jude hain jab unke leaders same hon.

## Code likho

Input padho, `sameCircle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:same-friend-circle-yet-run]]

Time complexity O((n + q) · α(n)) hai aur extra space O(n) hai.

Aam galti: leaders ki jagah `a` ya `b` ko hi jod dena, jisse student apne purane circle se toot jaata hai.

**Members ko nahi, leaders ko jodo.**
