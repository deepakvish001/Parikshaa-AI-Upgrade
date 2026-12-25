## Samasya

**Fail aur pass hone wale jobs kam threads par chala kar submit order mein report kaise karein?**

```text
Input        Output
1            ok 13
2 3 4 -1 0   error shot 2 is dim
             ok 1
             workers 2 peak 2
```

Do editors teen shots render karte hain. Shot 2 throw karta hai, phir bhi shot 3 render hota hai, aur lines submit order mein hain.

## Samasya samjho

- Report ki jagah submit order se tay hoti hai, khatam hone ke time se nahi.
- Worker par aayi exception thread se bahar nahi nikalni chahiye.
- Har round mein theek `w` threads hote hain.

> **Note:** future ek dabba hai jisme value ya exception hoti hai.

## Hal tak pahuncho

### Example 1: doosra shot pehle khatam

Do editors aur shots 6 aur lost lo. Dono tasks bante hain aur unke futures vector mein rakhe jaate hain, position 0 aur position 1. Har editor ek task uthata hai. Lost shot pehle khatam hota hai: uski exception future 1 mein rakhi jaati hai. Phir pehla shot khatam hota hai aur 19 future 0 mein jaata hai. Caller pehle future 0 se 19 leta hai, phir future 1 se maangta hai aur rakhi hui exception wahin `try` block mein dobara throw hoti hai.

**Kyun ye example?** khatam hone ka order ulta tha par report ka order nahi.

### Brute force

Shots ko caller mein ek ek karke `try` ke andar chalao. Text sahi hai aur cost O(m), par pool hai hi nahi. Workers ka ek shared list mein lines daalna agla idea hai, aur wo khatam hone ka order likhta hai.

### Optimal

Har shot ko `packaged_task<long long()>` mein daalo, task ko queue mein move karne se pehle `get_future()` lo, aur `w` threads start karo jo queue khaali hone tak tasks nikal kar chalayein. Task call karne par shot ki exception bahar nahi aati, wo rakh li jaati hai. Phir futures par order mein chalo, har ek ka `get()` apne `try` mein, aur `const exception&` pakdo jo har type ko leta hai. Threads join karo.

## Code likho

Input padho, `runShots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * m) hai aur extra space O(m + w) hai.

Aam galti: poore loop ke chaaron taraf ek `try`, jisse pehla failure baad ki saari reports chhupa deta hai.

**Futures ko order mein rakho, kaam ko nahi.**
