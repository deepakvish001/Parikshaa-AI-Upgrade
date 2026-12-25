## Samasya

**Poll votes kaise gine, leader ka naam bataye aur kamzor dishes safely bahar kare?**

```text
Input       Output
6           1 1
vote roti   1 2
vote dal    2 2
vote roti   roti 2
top         1 1
drop 2      0 1
votes dal
```

roti 2 votes tak pahunchti hai aur aage hai. 2 par chhantai dal ko hataati hai, jiska sirf 1 vote hai, to ek dish bachti hai.

## Samasya samjho

- `drop` sirf `min` se kam wali hataata hai, theek `min` wali rehti hai.
- Hati hui dish ke `0` votes hain aur use phir vote mil sakta hai.
- Tie ka rule map ke order par nirbhar nahi hona chahiye.

> **Note:** `HashMap` entries kisi kaam ke order mein nahi deta, isliye tie ka rule khud likhna padta hai.

## Hal tak pahuncho

### Example 1: do leaders

tea, phir lassi, phir tea, phir lassi ko vote do. Dono ke 2 votes hain. Entries par chalte hue jo pehle mile wo le li jaati hai, aur doosri use tabhi hataati hai jab uske votes zyada hon, ya barabar votes aur pehle aane wala naam ho. To `top` lassi hai. `drop 3` dono hata deta hai, aur `top` `none` hai.

**Kyun ye example?** chakkar mein jo bhi entry pehle mile, jawab wahi aata hai.

### Brute force

Har vote list mein rakho aur har sawaal par dobara gino. 5000 commands par wahi ginti hazaaron baar dohrayi jaati hai.

### Optimal

`HashMap<String, Integer>` rakho aur `merge` se gino. `top` ke liye `entrySet` par chalo, jo key aur value saath deta hai, aur ab tak ka sabse achha jodaa yaad rakho. `drop` ke liye `entrySet` par `removeIf` call karo: wahan se entry hatana map se hatana hai, aur chakkar bigadta nahi. Pehle ka size minus baad ka size hataayi hui ginti hai.

## Code likho

Ek `MessPoll` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d) hai aur extra space O(d) hai.

Aam galti: `entrySet` ke for-each ke andar `count.remove` call karna; loop ka agla step `ConcurrentModificationException` phenkta hai.

**Map ko entries se padho, aur hataana ho to `removeIf` ya iterator se.**
