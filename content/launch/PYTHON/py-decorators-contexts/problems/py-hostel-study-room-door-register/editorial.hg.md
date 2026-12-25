## Samasya

**Kaunsi class `with` block mein aate aur jaate waqt line likhe, error se khatam ho tab bhi?**

```text
Input           Output
2               enter lab
ok 1 lab        inside lab
value 1 quiet   study
                exit lab clean
                enter quiet
                inside quiet
                study
                exit quiet ValueError
                caught ValueError
```

`lab` wali visit saaf khatam hoti hai. `quiet` wali `ValueError` raise karti hai, isliye exit line mein wo class hai aur program phir `caught ValueError` print karta hai.

## Samasya samjho

- `as v` ko wahi milta hai jo `__enter__` return kare, to wo object hona chahiye.
- Bahar jaane ke har tareeke par exit line chahiye.
- Error program tak aage jaana chahiye.

> **Note:** rooms aane ke ulte order mein chhutte hain.

## Hal tak pahuncho

### Example 1: do rooms aur ek drill

`red` kholo, uske andar `blue`, aur padhte waqt `KeyError` raise karo. Python `blue` ka `__exit__` `KeyError` ke saath call karta hai, jo `False` return karta hai, to error aage jaata hai. Phir `red` ke `__exit__` ko wahi class milti hai. Koi `back from` line nahi aati, kyunki wo code skip ho gaya.

**Kyun ye example?** isse dikhta hai ki error raaste ka har block chhodta hai, sabse andar wala pehle.

### Brute force

Khule rooms ki list rakho aur kind se word chun kar exit lines loop mein khud print karo. Output wahi aata hai, par room se bahar jaane ke har naye raaste ko wahi loop phir chahiye.

### Optimal

`__init__` mein `room` aur `log` rakho. `__enter__` mein line jodo aur `self` return karo. `__exit__` mein dekho ki pehla argument `None` hai ya nahi; nahi to uska `__name__` hi chahiye. `False` return karo.

## Code likho

Ek `RoomVisit` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(q * m) hai.

Aam galti: `__exit__` se `True` return karna; error gayab ho jaata hai aur block ke baad wali lines aise chalti hain jaise kuch hua hi nahi.

**`__exit__` hamesha chalta hai, aur sirf true value error chhupati hai.**
