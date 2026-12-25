## Samasya

**Register ka har roll number ek baar, badhte order mein, kaise nikaalein?**

```text
Input             Output
6                 3
12 7 12 30 7 12   7 12 30
```

Chhe entries mein sirf teen alag rolls hain. 12 teen baar likha gaya aur 7 do baar; dono ek hi baar rehte hain. Set par chalne par 7, 12, 30 milta hai.

## Samasya samjho

- Har entry ek roll number hai, aur ek hi student kai baar aa sakta hai.
- Entries ke order se jawab nahi badalta.
- Khaali register se khaali set banta hai.

> **Note:** doosra signature kuch nahi badalta; wo student ko hataata nahi.

## Hal tak pahuncho

### Example 1: chhoti si shaam

Entries 5, 2, 5, 9 lo. Set shuru mein khaali hai. 5 insert karo: set mein 5 hai. 2 insert karo: set mein 2, 5 hai, aur 2 ko 5 se pehle set ne khud rakha. 5 phir insert karo: wo pehle se hai, to kuch nahi hota. 9 insert karo: set mein 2, 5, 9 hai. Size 3 hai.

**Kyun ye example?** ek value repeat hoti hai aur ek order ke bahar aati hai, yahi do cheezein set aapke liye sambhalta hai.

### Brute force

Ek `vector` rakho, roll jodne se pehle usmein dhoondho, aur ant mein sort karo. 100000 alag rolls par sirf dhoondhne mein lagbhag paanch hazaar million comparisons hote hain, bahut slow.

### Optimal

`set<int>` aisa container hai jo values ko sorted rakhta hai aur do barabar values kabhi nahi rakhta. Har entry ke liye `insert` chalao. Har insert ek balanced tree mein neeche utarta hai, isliye 100000 values par bhi lagbhag 17 steps lagte hain. Saari entries ke baad `size()` students ki ginti hai aur range `for` loop unhe sabse chhote se shuru karke dikhata hai.

## Code likho

Input padho, `presentList` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(d) hai.

Aam galti: roll dobara dikhe to use erase kar dena, jaise doosre signature ka matlab student chala gaya ho.

**Jab har value ek baar aur order mein chahiye, to use `set` mein daalo.**
