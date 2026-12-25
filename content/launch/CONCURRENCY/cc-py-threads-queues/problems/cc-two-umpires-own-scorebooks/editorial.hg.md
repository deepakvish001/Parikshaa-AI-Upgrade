## Samasya

**Kai threads ek object use karein aur har ek sirf apna data dekhe, ye kaise?**

```text
Input     Output
1 4       1 4
a 1 1 4   2 10
a 1 1 6   1 4
u 1 1     1 4
s 1 1
```

Ek hi umpire hai. Book mein do balls aur 10 runs ho jaate hain, `undo` 6 hata deta hai, aur dobara dikhane se kuch nahi badalta.

## Samasya samjho

- Thread kya dekhta hai ye thread aur book par depend karta hai, aur kisi cheez par nahi.
- Seat number ya thread ka naam umpire ko hamesha ke liye nahi pehchanta.
- Khaali book par `undo` kuch nahi karta.

> **Note:** do scorebooks ko do alag local objects chahiye.

## Hal tak pahuncho

### Example 1: seat 1 par badlav

Seat 1 ka umpire 4 likhta hai. Wo jaata hai aur uska thread khatam; `umpire-0` naam ka naya thread shuru hota hai. Wo book se apni list maangta hai, apni jagah mein attribute nahi paata, aur khaali list banata hai.

**Kyun ye example?** data thread ke saath khatam hua, chahe naam zinda hai.

### Brute force

Seat aur book se list wala dict rakho aur umpire badalne par entries hatao. Ye isliye chalta hai ki program badlav batata hai; class ke andar tumhe koi nahi batata.

### Optimal

`threading.local()` aisa object deta hai jiske attributes har thread ke liye alag rakhe jaate hain. Har `Scorebook` ke `__init__` mein ek rakho. Ek helper `hasattr(self.mine, "balls")` dekhta hai aur pehli baar list banata hai, to har thread ko apni milti hai. Thread khatam hone par uski values bhi jaati hain, aur baad ka thread saaf shuru karta hai.

## Code likho

Ek `Scorebook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: `self.mine.balls = []` sirf `__init__` mein set karna, jisse list sirf banane wale thread ko milti hai; umpires ko `AttributeError` milta hai.

**Thread-local data thread ka hota hai, uske naam ka nahi.**
