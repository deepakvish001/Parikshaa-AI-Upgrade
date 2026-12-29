## Samasya

**Aise app servers, cache aur file servers dhoondo jo har kism ki ek machine band hone par bhi peak utha lein, budget ke andar.**

```text
Input
2
{"searches": 1000, "opens": 100, "server_rps": 500, "books": 100000, "book_mb": 5, "disk_gb": 500, "link_mbps": 1000, "hits": [[0, 0], [4, 40], [16, 70]], "server_price": 10, "gb_price": 1, "file_price": 50, "budget": 310}
{"searches": 1000, "opens": 100, "server_rps": 500, "books": 100000, "book_mb": 5, "disk_gb": 500, "link_mbps": 1000, "hits": [[0, 0], [4, 40], [16, 70]], "server_price": 10, "gb_price": 1, "file_price": 50, "budget": 250}

Output
{"servers": 4, "cache_gb": 16, "file_servers": 3}
servers:ok disk:ok network:ok cost:ok
null
no design
```

Har app server me 16 GB ho to bacha hua kaam teen file servers bhej dete hain; cache ke bina saat lagte hain, aur wo mehenge hain.

## Samasya samjho

- App servers har request dekhte hain, cache ho ya na ho.
- File servers do wajah se kiraye par liye jaate hain, disk aur network. Dono me se bada number faisla karta hai.
- Cache har app server me hota hai, isliye uska daam unki ginti se guna hota hai.

> **Note:** Ek machine zyada rakhna barbaadi nahi hai. Peak aur kharab machine ek hi shaam ko aa sakte hain.

## Hal tak pahuncho

### Example 1: kaunsi wajah faisla karti hai

Maan lo disks ko 6 file servers chahiye aur network ko 9. Jo cache opens aadhe kar de wo network ko lagbhag 5 par le aata hai. Ab disks faisla karti hain, aur 6 bachte hain. Isse bada cache kuch nahi badalta, daam jo bhi ho.

**Kyun ye example?** Cache ka fayda wahin khatam hota hai jahan doosri wajah shuru hoti hai. Kharidne ka size wahi jagah batati hai, sabse achha hit rate nahi.

### Brute force

Teeno ranges ke loop ek library ke liye 50 lakh se zyada design banate hain.

### Optimal

App servers sirf requests se nikalte hain: ek server ke 75% se bhaag do, upar round karo, ek jodo. Table ke har cache size ke liye network ke file servers nikaalo, ek spare ke saath, aur disks ke file servers bhi. Bada wala lo. In thode se designs ka daam nikaalo, cache ko har app server par gin kar, aur sabse saste ko budget se milao. Do rows ke beech ka size zyada mehenga hai aur kuch zyada jawab nahi deta, isliye uski zaroorat kabhi nahi hoti.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows of hits) hai aur extra space O(1) hai.

Aam galti: File servers ko sirf traffic se tay karna. Library tab jaldi jawab deti hai, par kitaabon ki doosri copy ke liye jagah nahi hoti.

**Poochho ki har machine kis wajah se hai, kyunki jo wajah sabse zyada maangti hai wahi faisla karti hai.**
