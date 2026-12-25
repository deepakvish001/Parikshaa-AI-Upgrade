## Samasya

**Har over ko apne alag thread se board par kaise jodein, aur thread ke khatam hone ke baad hi board padhein?**

```text
Input            Output
2                over-1 13 1
6 1 4 0 -1 2 6   over-2 16 3
3 -1 -1 3
```

Pehle over mein 1, 4, 0, 2 aur 6 hain, total 13, aur ek wicket. Doosre over mein do wickets aur 3 runs hain, to board 16 aur 3 dikhata hai.

## Samasya samjho

- Print hone wala naam us thread ka hai jisne job sach mein chalaya.
- Tumhare method ke return hote hi board print hota hai, isliye tab tak kaam poora hona chahiye.

> **Note:** job aur thread do alag cheezein hain. `Runnable` batata hai kya karna hai, aur `Thread` batata hai kaun karega.

## Hal tak pahuncho

### Example 1: ek chhota over

Over 2, -1, 4 lo, naam `over-1`. Job aur naam se thread banate ho. `start()` use `run()` chalane deta hai, jo 2 jodta hai, ek wicket likhta hai aur 4 jodta hai. Main thread `join()` mein tab tak rukta hai jab tak ye khatam na ho, phir `over-1 6 1` print karta hai.

**Kyun ye example?** wait ke bina main thread koi ball judne se pehle hi print kar sakta tha.

### Brute force

Method mein `job.run()` call karo. Ye aam method call hai, to jodne ka kaam main thread karta hai. Totals sahi hain, par naam `main` print hota hai, to task poora nahi hua.

### Optimal

`new Thread(job, name)` banao, `start()` call karo taaki execution ka doosra raasta shuru ho, aur phir `join()` call karo, jo caller ko tab tak sulata hai jab tak wo thread khatam na ho. `join()` ye bhi pakka karta hai ki thread ne jo likha wo caller ko dikhe. Har over par ek thread lagta hai, jo 200 overs ke liye theek hai.

## Code likho

Input padho, `playOnThread` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total balls) hai aur extra space O(1) hai.

Aam galti: `start()` ki jagah `run()` call karna, ya thread start karke `join()` ke bina return kar dena.

**`start()` thread shuru karta hai, `join()` uska wait karta hai.**
