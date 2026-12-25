## Samasya

**Do threads ek shelf se ek baar mein ek chitthi kaise aage dein?**

```text
Input     Output
4         waits
T         put hello, then took hello
P hello   put ram
P ram     took ram
T
```

`take` pehle aata hai aur so jaata hai. `put` shelf bharta hai aur use jagata hai, to dono doosri line par khatam hote hain.

## Samasya samjho

- Jo thread kaam nahi kar sakta use shelf pakde bina sona hai; `wait` lock wapas de deta hai.
- Ghanti se shelf par kuch nahi badalta.

> **Note:** jagaya jaana bas dobara dekhne ka ishara hai.

## Hal tak pahuncho

### Example 1: bhare shelf par ghanti

Shelf mein `a` hai aur clerk `b` rakhna chahta hai, to wo so jaata hai. Ghanti use jagati hai. `while` ho to wo dekhta hai ki shelf ab bhi bhara hai aur phir so jaata hai. `if` ho to wo aage badhkar `a` ke upar `b` likh deta, aur `a` gum ho jaata.

**Kyun ye example?** `if` aur `while` ka farak dikhane ke liye ek jaaga hua thread kaafi hai.

### Brute force

Chhoti neend le lekar loop mein shelf dekhte raho. Jawab sahi aate hain, par time barbaad hota hai aur jawab der se milta hai.

### Optimal

Dono methods `synchronized` hain, to ek waqt par ek hi thread shelf dekhta hai. `wait()` wo lock chhodkar sota hai; jaagne par aage badhne se pehle lock dobara leta hai. Condition `while` mein check karo. Shelf bharne ya khali karne ke baad `notifyAll()` call karo, taaki doosri taraf ka thread apni condition check kare.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: sirf `put` mein signal dena; tab bhare shelf par ruka clerk hamesha sota rehta hai.

**Loop mein wait karo, aur har badlav ke baad signal do.**
