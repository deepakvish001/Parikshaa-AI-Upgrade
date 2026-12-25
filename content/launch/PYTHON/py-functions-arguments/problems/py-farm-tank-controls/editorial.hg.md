## Samasya

**Teen functions har tank ke liye alag ek private water level kaise share karein?**

```text
Input      Output
4          tank 1 4
new 10 4   3 10
pour 1 9   3 7
draw 1 3   7
read 1
```

Tank mein `10` mein se `4` hai. `9` daalne par wo bhar jaata hai aur `3` girta hai. `3` nikalne par `7` bachta hai, jo `read` batata hai.

## Samasya samjho

- `pour` ya `draw` ki line ka doosra number action ke turant baad padha gaya level hai.
- Copy barabar se shuru hoti hai aur phir apni alag chalti hai.

> **Note:** factory ko functions return karne hain, unke results nahi.

## Hal tak pahuncho

### Example 1: do chhote tanks

Tank A banao `capacity` `5` aur level `1` ka, aur tank B `5` aur `5` ka. A par `pour(2)` se A ka level `3` hota hai aur kuch nahi girta. B par `draw(4)` se `1` bachta hai. A ab bhi `3` batata hai, kyunki B ke functions B ka apna `level` dekhte hain.

**Kyun ye example?** capacity barabar, level alag: kuch bhi share nahi hota.

### Brute force

Saare levels main program ki ek list mein rakho aur index ghumate raho. Sahi hai, par jiske paas list hai wo koi bhi tank badal sakta hai.

### Optimal

`make_tank` ke andar `capacity` aur `level` local naam hain. `pour`, `draw` aur `read` andar define karo. Wo in naamon ko use karte hain, isliye Python unhe `make_tank` ke return ke baad bhi zinda rakhta hai. `pour` aur `draw` `level` assign karte hain, to `nonlocal level` likhte hain. Gira paani `max(0, level + x - capacity)` hai aur nikala paani `min(x, level)`.

## Code likho

Input padho, `make_tank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: level ko global ya mutable default argument mein rakhna. Phir tanks paani share karte hain.

**Factory ki ek call, naamon ka ek private set.**
