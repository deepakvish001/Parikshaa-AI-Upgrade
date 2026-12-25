## Samasya

**Aise job ko kaise chalayein jo jawab ke liye rukta hai, error le sakta hai aur roka ja sakta hai?**

```text
Input                    Output
2                        ask 1
1 10                     ask 1
2 5                      ask 2
2                        receipt 5
0 3 add 1 call 2 add 2   ask 2
2 3 add 1 stop add 1     result 25
```

Job 1 ko key 1 par 10 milta hai. Job 2 wahi key maang kar stop karta hai; uska `finally` phir bhi key 2 maangta hai aur `receipt 5` log karta hai. Job 2 ka result 10 hai, aur job 1 10 + 10 + 5 = 25 par khatam hota hai.

## Samasya samjho

- Yield hua generator sub-job hai; object sawaal ya stop hai.
- `finally` block `yield` kar sakta hai, isliye rukne mein kai steps lag sakte hain.
- Jo error koi job catch nahi karta wo `run` se bahar jaata hai.

> **Note:** `return(v)` ke baad, `finally` poora hone par, job ka result `v` hai.

## Hal tak pahuncho

### Example 1: fail ke baad receipt

Receipt key wala job ek gayab key maangta hai. `lookup` throw karta hai, `run` `job.throw` call karta hai. Job mein `catch` nahi, to `finally` shuru hota hai aur sawaal yield karta hai: `throw` `done: false` lautata hai. `run` `next` se jawab deta hai; receipt log hoti hai aur tabhi error `next` se bahar aata hai.

**Kyun ye example?** cleanup khatam hone tak error intezaar karta hai.

### Brute force

Intezaar karte jobs ka apna stack rakho aur ek flag ki value bhejni hai ya error. Chalta hai aur linear hai, par jo recursion muft mein deta hai use haath se banana padta hai.

### Optimal

Sabse naya result ek variable mein rakho aur done hone tak loop chalao. Stop par usme `job.return(v)` rakho. Warna jawab `try` ke andar nikalo; error ho to `job.throw(error)`, warna `job.next(answer)`. Sub-job ka jawab `run` ko dobara call karke milta hai. `next` ko `try` ke bahar rakhne se job ke apne error seedhe bahar jaate hain.

## Code likho

Input padho, `run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total steps) hai aur extra space O(m) hai.

Aam galti: `return` ya `throw` call karke uska lautaya hua ignore karna.

**Generator ko aage badhane ke teeno tareeke agla step dete hain.**
