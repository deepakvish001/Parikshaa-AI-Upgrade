## Samasya

**Har report ke liye un lines ko gino jinke tootne se saare dark aur lit poles ki baat sahi baithe.**

```text
Input       Output
6 2         1
1 2 3 3 2   3
2 1 4 5 6
1 0 4
```

Pehli report me poles 4 aur 5 pole 3 par milte hain. Lit pole 6 pole 3 se pole 2 par milta hai, to sirf 2 aur 3 ke beech wali line bachti hai.

## Samasya samjho

- Line `i` theek pole `i` ke subtree ko dark karti hai.
- Dark pole apne se substation tak ke raaste ki lines ko possible banata hai.
- Lit pole apne raaste ki lines ko mana karta hai.

> **Note:** Depth pole 1 se lines ki ginti hai.

## Hal tak pahuncho

### Example 1: side branch wali chain

Chain 1, 2, 3, 4 aur pole 2 se branch 5 lo. Pole 4 dark hai aur pole 5 lit. Lines 4, 3 aur 2 pole 4 ko dark karti hain. Pole 5 pole 4 ke saath sirf line 2 share karta hai, to line 2 bahar. Do lines bachti hain: 3 aur 4.

**Kyun ye example?** Lit pole path ke upar ka ek hissa hata deta hai, aur kuch nahi.

### Brute force

Har line try karo aur har reported pole se upar chalo. 40000 lines aur 20000 reports ke saath ye time limit se bahut bahar hai.

### Optimal

Line saare dark poles ko tabhi dark karti hai jab wo sabke upar ho, yaani unke common ancestor L se substation wale path par. Lit pole x un lines ko mana karta hai jo x aur L ke raaste share karte hain, yaani L aur x ke common ancestor se substation tak. Isliye sirf in points me sabse gehra matter karta hai. depth[L] me se uski depth ghatao. Jump table har common ancestor O(log n) me deta hai.

## Code likho

Input padho, `suspectLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-line-snapped-dark-and-li-run]]

Time complexity O((n + K) log n), K is the total number of reported poles hai aur extra space O(n log n) hai.

Aam galti: lit poles ko saare dark poles ke common ancestor ke bajaye kisi ek dark pole se compare karna.

**Har condition ko ek path ka tukda banao, phir tukde kaato.**
