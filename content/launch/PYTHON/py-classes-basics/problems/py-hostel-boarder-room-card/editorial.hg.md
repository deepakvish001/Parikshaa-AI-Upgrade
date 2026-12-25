## Samasya

**Aisi class likho jiske har object ko naam, room aur room badalne ki ginti yaad rahe.**

```text
Input      Output
2 3        asha 205 1
asha 101   asha 205 1
ravi 205   ravi 205 0
M 1 205
M 2 205
P 1
```

Asha 101 se 205 jaati hai, ye ek move hai. Ravi ko 205 mein bheja jaata hai jahan wo pehle se rehta hai, isliye uske card par kuch nahi badalta. `P 1` line Asha ko print karti hai, aur ant mein dono cards print hote hain.

## Samasya samjho

- Har boarder ek alag object hai, apne `name`, `room` aur `moves` ke saath.
- Swap program khud `move` ki do calls se karta hai.
- Maujooda room mein move karna gina nahi jaata.

> **Note:** do boarders ka naam same ho sakta hai, phir bhi unke cards alag rehte hain.

## Hal tak pahuncho

### Example 1: jaana aur wapas aana

Kiran ka card room 4 mein banao. `move(6)` room ko 6 aur `moves` ko 1 karta hai. Dobara `move(6)` ko wahi room milta hai aur wo kuch nahi karta. `move(4)` room wapas badalta hai aur `moves` 2 ho jaata hai, jabki Kiran wahin hai jahan se chali thi.

**Kyun ye example?** isse dikhta hai ki count badlav ginta hai, pehle aur aakhri room ka fark nahi.

### Brute force

Class ke bina teen lists rakhni padti hain aur teeno mein same index use karna padta hai. Speed wahi hai, par ek boarder ki teen values teen jagah padi hain, aur ek list update karke doosri bhool jaana aasaan hai.

### Optimal

Class ek boarder ki values ko saath rakhti hai. Program jab bhi `Boarder(name, room)` likhta hai, Python `__init__` call karta hai, aur `self` naya object hota hai. Jo bhi `self.something` mein store karo wo sirf us object ka hai. Method `move` ko wahi object `self` ke roop mein milta hai, isliye wo us card ko compare aur update kar sakta hai. Har operation constant time leta hai.

## Code likho

Ek `Boarder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `self.room = room` ki jagah `Boarder.room = room` likhna. Tab ek value poori class mein share ho jaati hai, aur har card par aakhri boarder dikhta hai.

**Jo values har object ki alag hain, unhe `self` par store karo.**
