## Samasya

**Teen colour wale signal ko, button aur kharabi ke saath, kitne bhi lambe time tak kaise chalao?**

```text
Input        Output
5 10 2 3 4   GREEN 8
1 7          GREEN 3
2            YELLOW 2
1 3          RED 5
1 2
```

Saat seconds ke baad `GREEN 8` hai. Button use 3 kar deta hai; teen seconds baad `YELLOW` dikhta hai, aur do aur seconds par `RED 5` aata hai.

## Samasya samjho

- Signal ka poora haal uske colour aur bache seconds se pata chalta hai.
- Button sirf `GREEN` par matter karta hai, aur sirf tab jab intezaar chhota kare.

> **Note:** button ke baad ka haal bhi wahi hai jisse signal har round mein guzarta hai.

## Hal tak pahuncho

### Example 1: kai rounds ki chhalaang

`r = 2`, `g = 6`, `y = 1`, `c = 1` lo. 3 seconds baad `GREEN 5` dikhta hai; button use `GREEN 1` kar deta hai. Ab 20 seconds beette hain. Ek round 9 seconds ka hai, to 20 se 2 bachte hain. 1 second `GREEN` khatam karta hai aur 1 aur `YELLOW`. Signal `RED 2` dikhata hai.

**Kyun ye example?** do poore rounds gayab ho jaate hain, aur do colours theek boundary par khatam hote hain.

### Brute force

Ek ek second chalo, ya ek ek colour. `t` das lakh crore tak ho aur colours chhote hon to ye kabhi khatam nahi hota.

### Optimal

Har colour ki ek class banao: uska naam, poora time, agla colour, aur button kya karta hai. Button ka bartav sirf `Green` badalta hai. `t` seconds bitane ke liye dekho ki kisi bhi colour aur bache time se ek poora round wahi colour aur time lauta deta hai, button ke baad bhi. To `t % (r + g + y)` lo aur zyada se zyada teen colours chalo, aur bacha time khatam hote hi aage badho.

## Code likho

Ek `Signal` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: tabhi aage badhna jab `t` bache time se bada ho, jisse koi colour 0 seconds dikhata reh jaata hai.

**Har state apna jawab khud de, aur poore cycles ko kood jao.**
